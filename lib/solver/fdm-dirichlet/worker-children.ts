import { expose } from "comlink";
import { DONE_IDX, Phase, PHASE_IDX, SEQ_IDX } from "./constants";

export interface Parameter {
  workers: Readonly<number>;
  worker_index: Readonly<number>;
  control: Int32Array<SharedArrayBuffer>;
  errors: Float64Array<SharedArrayBuffer>;
  cols: Readonly<number>;
  inner_points: Readonly<number>;
  red_indexs: Readonly<Uint32Array<SharedArrayBuffer>>;
  black_indexs: Readonly<Uint32Array<SharedArrayBuffer>>;
  potentials: Float64Array<SharedArrayBuffer>;
  mask: Readonly<Uint8Array<SharedArrayBuffer>>;
  coeffs_n: Readonly<Float64Array<SharedArrayBuffer>>;
  coeffs_s: Readonly<Float64Array<SharedArrayBuffer>>;
  coeffs_e: Readonly<Float64Array<SharedArrayBuffer>>;
  coeffs_w: Readonly<Float64Array<SharedArrayBuffer>>;
  omega_sor: Readonly<number>;
}

const api = {
  workers: 0,
  control: new Int32Array(new SharedArrayBuffer(0)),
  cols: 0,
  worker_index: 0,
  errors: new Float64Array(new SharedArrayBuffer(0)),
  inner_points: 0,
  red_indexs: new Uint32Array(new SharedArrayBuffer(0)),
  black_indexs: new Uint32Array(new SharedArrayBuffer(0)),
  potentials: new Float64Array(new SharedArrayBuffer(0)),
  mask: new Uint8Array(new SharedArrayBuffer(0)),
  coeffs_n: new Float64Array(new SharedArrayBuffer(0)),
  coeffs_s: new Float64Array(new SharedArrayBuffer(0)),
  coeffs_e: new Float64Array(new SharedArrayBuffer(0)),
  coeffs_w: new Float64Array(new SharedArrayBuffer(0)),
  omega_sor: 0,
  init(param: Parameter) {
    this.workers = param.workers;
    this.control = param.control;
    this.cols = param.cols;
    this.worker_index = param.worker_index;
    this.errors = param.errors;
    this.inner_points = param.inner_points;
    this.red_indexs = param.red_indexs;
    this.black_indexs = param.black_indexs;
    this.potentials = param.potentials;
    this.mask = param.mask;
    this.coeffs_n = param.coeffs_n;
    this.coeffs_s = param.coeffs_s;
    this.coeffs_e = param.coeffs_e;
    this.coeffs_w = param.coeffs_w;
    this.omega_sor = param.omega_sor;
  },
  update() {
    const {
      control,
      red_indexs,
      black_indexs,
      potentials,
      coeffs_n,
      coeffs_s,
      coeffs_e,
      coeffs_w,
      cols,
      omega_sor,
      mask,
      errors,
      worker_index,
      workers,
    } = this;
    try {
      let seq = 0;
      while (true) {
        // seqが変更されるまで待機
        while (Atomics.load(control, SEQ_IDX) === seq) {
          Atomics.wait(control, SEQ_IDX, seq);
        }
        seq = Atomics.load(control, SEQ_IDX);
        const phase = Atomics.load(control, PHASE_IDX);
        if (phase === Phase.END) break;

        // 計算
        const inner_indexs = phase === Phase.RED ? red_indexs : black_indexs;
        let max_error = 0;
        const length = inner_indexs.length;
        for (let j = 0; j < length; j++) {
          const index = inner_indexs[j];
          const potential =
            coeffs_n[index] * potentials[index - cols] +
            coeffs_s[index] * potentials[index + cols] +
            coeffs_e[index] * potentials[index + 1] +
            coeffs_w[index] * potentials[index - 1];
          const delta =
            omega_sor * mask[index] * (potential - potentials[index]);
          potentials[index] += delta;
          const abs_delta = Math.abs(delta);
          if (abs_delta > max_error) max_error = abs_delta;
        }
        errors[worker_index] = max_error;

        // 計算終了を通知
        const prev_done = Atomics.add(control, DONE_IDX, 1);
        if (prev_done + 1 === workers) {
          Atomics.notify(control, DONE_IDX, 1);
        }
      }
    } catch (err) {
      if (err instanceof Error) {
        console.error(
          "worker update error:",
          worker_index,
          err.message,
          "\n",
          err.stack,
        );
      } else {
        console.error("worker update error:", worker_index, err);
      }
      throw err;
    }
  },
};

export type FDMDirichletWorkerApi = typeof api;
expose(api);
