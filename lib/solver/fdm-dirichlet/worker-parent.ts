import { expose, wrap } from "comlink";
import type { Point, World } from "../../world";
import {
  is_inside_material,
  minmax,
  split_chunk,
  type Coord,
} from "../../util";
import FDMDirichletWorker from "./worker-children?worker";
import type {
  FDMDirichletWorkerApi,
  Parameter as WorkerParameter,
} from "./worker-children";
import { DONE_IDX, Phase, PHASE_IDX, SEQ_IDX } from "./constants";

type SolverResult = {
  iterations: number;
  rows: number;
  cols: number;
  potentials: Float64Array<SharedArrayBuffer>;
};

const api = {
  // FDM ディリクレ境界条件 Red-Black SOR法
  async solver(
    step: number,
    world: World,
    tolerance: number,
    max_iterations: number,
    omega_sor: number,
  ): Promise<SolverResult> {
    try {
      const rows = Math.floor(world.height / step) + 1;
      const cols = Math.floor(world.width / step) + 1;
      const y_offset = (step * (rows - 1)) / 2;
      const x_offset = (-step * (cols - 1)) / 2;
      const points = rows * cols;
      const to_coord = (index: number): Coord => ({
        row: Math.floor(index / cols),
        col: index % cols,
      });
      const to_point = (coord: Coord): Point => ({
        x: coord.col * step + x_offset,
        y: coord.row * -step + y_offset,
      });

      // 各点の定数設定
      const potentials_buffer = new SharedArrayBuffer(
        points * Float64Array.BYTES_PER_ELEMENT,
      );
      const rel_perms_buffer = new SharedArrayBuffer(
        points * Float64Array.BYTES_PER_ELEMENT,
      );
      const mask_buffer = new SharedArrayBuffer(
        points * Uint8Array.BYTES_PER_ELEMENT,
      );
      const potentials = new Float64Array(potentials_buffer).fill(0);
      const rel_perms = new Float64Array(rel_perms_buffer).fill(1);
      const mask = new Uint8Array(mask_buffer).fill(1);
      for (let i = 0; i < points; i++) {
        const coord = to_coord(i);
        const point = to_point(coord);
        for (const electrode of world.electrodes) {
          const is_inside = is_inside_material(point, electrode);
          if (!is_inside) continue;
          potentials[i] = electrode.potential;
          mask[i] = 0;
        }
        for (const insulator of world.insulators) {
          const is_inside = is_inside_material(point, insulator);
          if (!is_inside) continue;
          rel_perms[i] = insulator.relative_permittivity;
        }
      }

      // 境界上の点を除くindex
      const inner_points = (cols - 2) * (rows - 2);
      const inner_indexs_buffer = new SharedArrayBuffer(
        inner_points * Uint32Array.BYTES_PER_ELEMENT,
      );
      const inner_indexs = new Uint32Array(inner_indexs_buffer);
      const red_indexs: number[] = [];
      const black_indexs: number[] = [];
      let k = 0;
      for (let row = 1; row < rows - 1; row++) {
        let is_red = row % 2 === 0;
        for (let col = 1; col < cols - 1; col++) {
          const index = cols * row + col;
          if (is_red) {
            red_indexs.push(index);
          } else {
            black_indexs.push(index);
          }
          inner_indexs[k++] = index;
          is_red = !is_red;
        }
      }

      // 実行比誘電率の計算
      const coeffs_n_buffer = new SharedArrayBuffer(
        points * Float64Array.BYTES_PER_ELEMENT,
      );
      const coeffs_s_buffer = new SharedArrayBuffer(
        points * Float64Array.BYTES_PER_ELEMENT,
      );
      const coeffs_e_buffer = new SharedArrayBuffer(
        points * Float64Array.BYTES_PER_ELEMENT,
      );
      const coeffs_w_buffer = new SharedArrayBuffer(
        points * Float64Array.BYTES_PER_ELEMENT,
      );
      const coeffs_n = new Float64Array(coeffs_n_buffer);
      const coeffs_s = new Float64Array(coeffs_s_buffer);
      const coeffs_e = new Float64Array(coeffs_e_buffer);
      const coeffs_w = new Float64Array(coeffs_w_buffer);
      for (let i = 0; i < inner_points; i++) {
        const index = inner_indexs[i];
        const index_n = index - cols;
        const index_s = index + cols;
        const index_e = index + 1;
        const index_w = index - 1;
        const eff_rel_perm_n =
          mask[index_n] === 0
            ? rel_perms[index]
            : (rel_perms[index] + rel_perms[index_n]) / 2;
        const eff_rel_perm_s =
          mask[index_s] === 0
            ? rel_perms[index]
            : (rel_perms[index] + rel_perms[index_s]) / 2;
        const eff_rel_perm_e =
          mask[index_e] === 0
            ? rel_perms[index]
            : (rel_perms[index] + rel_perms[index_e]) / 2;
        const eff_rel_perm_w =
          mask[index_w] === 0
            ? rel_perms[index]
            : (rel_perms[index] + rel_perms[index_w]) / 2;
        const omega =
          eff_rel_perm_n + eff_rel_perm_s + eff_rel_perm_e + eff_rel_perm_w;
        coeffs_n[index] = eff_rel_perm_n / omega;
        coeffs_s[index] = eff_rel_perm_s / omega;
        coeffs_e[index] = eff_rel_perm_e / omega;
        coeffs_w[index] = eff_rel_perm_w / omega;
      }

      // Worker初期化
      const threads = (navigator.hardwareConcurrency ?? 4) - 1;
      const red_indexs_chunks = split_chunk(red_indexs, threads).map((v) => {
        const buffer = new SharedArrayBuffer(
          v.length * Uint32Array.BYTES_PER_ELEMENT,
        );
        const chunk = new Uint32Array(buffer);
        chunk.set(v);
        return chunk;
      });
      const black_indexs_chunks = split_chunk(black_indexs, threads).map(
        (v) => {
          const buffer = new SharedArrayBuffer(
            v.length * Uint32Array.BYTES_PER_ELEMENT,
          );
          const chunk = new Uint32Array(buffer);
          chunk.set(v);
          return chunk;
        },
      );
      const errors_buffer = new SharedArrayBuffer(
        threads * Float64Array.BYTES_PER_ELEMENT,
      );
      const errors = new Float64Array(errors_buffer);
      const control_buffer = new SharedArrayBuffer(
        3 * Int32Array.BYTES_PER_ELEMENT,
      );
      const control = new Int32Array(control_buffer);
      const worker_param: WorkerParameter = {
        workers: threads,
        control,
        worker_index: 0,
        errors,
        cols,
        inner_points,
        red_indexs: new Uint32Array(new SharedArrayBuffer(0)),
        black_indexs: new Uint32Array(new SharedArrayBuffer(0)),
        potentials,
        mask,
        coeffs_n,
        coeffs_s,
        coeffs_e,
        coeffs_w,
        omega_sor,
      };
      const workers = Array.from(
        { length: threads },
        () => new FDMDirichletWorker(),
      );
      const proxies = workers.map((w) => wrap<FDMDirichletWorkerApi>(w));
      await Promise.all(
        proxies.map((p, k) =>
          p.init({
            ...worker_param,
            worker_index: k,
            red_indexs: red_indexs_chunks[k],
            black_indexs: black_indexs_chunks[k],
          }),
        ),
      );

      const run = (phase: number): number => {
        Atomics.store(control, DONE_IDX, 0);
        Atomics.store(control, PHASE_IDX, phase);
        Atomics.add(control, SEQ_IDX, 1);
        Atomics.notify(control, SEQ_IDX, threads);
        while (true) {
          const done = Atomics.load(control, DONE_IDX);
          if (done >= threads) break;
          Atomics.wait(control, DONE_IDX, done);
        }
        return minmax(errors).max;
      };

      // 計算
      let iterations = 0;
      const handle = Promise.all(proxies.map((w) => w.update()));
      for (let i = 0; i < max_iterations; i++) {
        const red_error = run(Phase.RED);
        const black_error = run(Phase.BLACK);
        const max_error = Math.max(red_error, black_error);
        iterations = i + 1;
        if (max_error <= tolerance) break;
      }

      // Worker終了
      Atomics.store(control, PHASE_IDX, Phase.END);
      Atomics.add(control, SEQ_IDX, 1);
      Atomics.notify(control, SEQ_IDX, threads);
      await handle;
      await Promise.all(workers.map((w) => w.terminate()));

      return {
        iterations,
        rows,
        cols,
        potentials,
      };
    } catch (err) {
      if (err instanceof Error) {
        console.error(
          "worker update error:",
          "main",
          err.message,
          "\n",
          err.stack,
        );
      } else {
        console.error("worker update error:", "main", err);
      }
      throw err;
    }
  },
};

export type FDMDirichletApi = typeof api;
expose(api);
