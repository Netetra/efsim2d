import { expose, wrap } from "comlink";
import type { Point } from "../world";
import type { Result, WorldParam } from "../simulator";
import { is_inside_material } from "../util";
import FDMDirichletWorker from "./fdm-dirichlet.worker?worker";
import type { FDMDirichletWorkerApi, Parameter } from "./fdm-dirichlet.worker";

type Coord = {
  row: number;
  col: number;
};

const api = {
  async solver(world: WorldParam, tolerance: number, max_iterations: number): Promise<Result> {
    const step = world.step;
    const rows = Math.floor(world.world_size.height / step) + 1;
    const cols = Math.floor(world.world_size.width / step) + 1;
    const y_offset = step * (rows - 1) / 2;
    const x_offset = -step * (cols - 1) / 2;
    const points = rows * cols;
    const to_coord = (index: number): Coord => ({ row: Math.floor(index / cols), col: index % cols });
    const to_point = (coord: Coord): Point => ({ x: coord.col * step + x_offset, y: coord.row * -step + y_offset });

    // 各点の定数設定
    const potentials_buffer = new SharedArrayBuffer(points * Float64Array.BYTES_PER_ELEMENT)
    const rel_perms_buffer = new SharedArrayBuffer(points * Float64Array.BYTES_PER_ELEMENT)
    const mask_buffer = new SharedArrayBuffer(points * Uint8Array.BYTES_PER_ELEMENT)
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
    const inner_indexs_buffer = new SharedArrayBuffer(inner_points * Uint32Array.BYTES_PER_ELEMENT)
    const inner_indexs = new Uint32Array(inner_indexs_buffer);
    let k = 0;
    for (let row = 1; row < rows - 1; row++) {
      for (let col = 1; col < cols - 1; col++) {
        inner_indexs[k++] = cols * row + col;
      }
    }

    // 実行比誘電率の計算
    const coeffs_n_buffer = new SharedArrayBuffer(points * Float64Array.BYTES_PER_ELEMENT)
    const coeffs_s_buffer = new SharedArrayBuffer(points * Float64Array.BYTES_PER_ELEMENT)
    const coeffs_e_buffer = new SharedArrayBuffer(points * Float64Array.BYTES_PER_ELEMENT)
    const coeffs_w_buffer = new SharedArrayBuffer(points * Float64Array.BYTES_PER_ELEMENT)
    const coeffs_n = new Float64Array(coeffs_n_buffer);
    const coeffs_s = new Float64Array(coeffs_s_buffer);
    const coeffs_e = new Float64Array(coeffs_e_buffer);
    const coeffs_w = new Float64Array(coeffs_w_buffer);
    for (let i = 0; i < inner_points; i++) {
      const index = inner_indexs[i]
      const index_n = index - cols;
      const index_s = index + cols;
      const index_e = index + 1;
      const index_w = index - 1;
      const eff_rel_perm_n = mask[index_n] === 0 ? rel_perms[index] : (rel_perms[index] + rel_perms[index_n]) / 2;
      const eff_rel_perm_s = mask[index_s] === 0 ? rel_perms[index] : ((rel_perms[index] + rel_perms[index_s]) / 2);
      const eff_rel_perm_e = mask[index_e] === 0 ? rel_perms[index] : (rel_perms[index] + rel_perms[index_e]) / 2;
      const eff_rel_perm_w = mask[index_w] === 0 ? rel_perms[index]: (rel_perms[index] + rel_perms[index_w]) / 2;
      const omega = eff_rel_perm_n + eff_rel_perm_s + eff_rel_perm_e + eff_rel_perm_w;
      coeffs_n[index] = eff_rel_perm_n / omega;
      coeffs_s[index] = eff_rel_perm_s / omega;
      coeffs_e[index] = eff_rel_perm_e / omega;
      coeffs_w[index] = eff_rel_perm_w / omega;
    }

    // 計算部
    const omega_sor = 1.85;
    const worker = new FDMDirichletWorker();
    const api = wrap<FDMDirichletWorkerApi>(worker);
    const param: Parameter = {
      cols,
      inner_points,
      inner_indexs,
      potentials,
      mask,
      coeffs_n,
      coeffs_s,
      coeffs_e,
      coeffs_w,
      omega_sor,
    }
    await api.init(param);

    let iterations = 0;
    for (let i = 0; i < max_iterations; i++) {
      const max_error = await api.update();
      iterations = i;
      if (max_error <= tolerance) break;
    }

    return {
      iterations: iterations,
      potentials: Array.from(potentials).map((v, k) => ({
        position: to_point(to_coord(k)),
        potential: v,
      })),
    };
  }
}

export type FDMDirichletApi = typeof api;
expose(api);
