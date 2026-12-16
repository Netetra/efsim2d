import { expose } from "comlink";

export interface Parameter {
  worker_index: Readonly<number>;
  errors: Float64Array<SharedArrayBuffer>,
  cols: Readonly<number>;
  inner_points: Readonly<number>;
  red_indexs: Readonly<Uint32Array<SharedArrayBuffer>>,
  black_indexs: Readonly<Uint32Array<SharedArrayBuffer>>,
  potentials: Float64Array<SharedArrayBuffer>,
  mask: Readonly<Uint8Array<SharedArrayBuffer>>,
  coeffs_n: Readonly<Float64Array<SharedArrayBuffer>>,
  coeffs_s: Readonly<Float64Array<SharedArrayBuffer>>,
  coeffs_e: Readonly<Float64Array<SharedArrayBuffer>>,
  coeffs_w: Readonly<Float64Array<SharedArrayBuffer>>,
  omega_sor: Readonly<number>;
}

const api = {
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
  update(is_red: boolean) {
    let max_error = 0;
    const inner_indexs = is_red ? this.red_indexs : this.black_indexs;
    for (let j = 0; j < inner_indexs.length; j++) {
      const index = inner_indexs[j];
      const potential =
        this.coeffs_n[index] * this.potentials[index - this.cols] +
        this.coeffs_s[index] * this.potentials[index + this.cols] +
        this.coeffs_e[index] * this.potentials[index + 1] +
        this.coeffs_w[index] * this.potentials[index - 1];
      const delta = this.omega_sor * this.mask[index] * (potential - this.potentials[index]);
      this.potentials[index] += delta;
      const abs_delta = Math.abs(delta);
      if (abs_delta > max_error) max_error = abs_delta;
    }
    this.errors[this.worker_index] = max_error;
  }
}

export type FDMDirichletWorkerApi = typeof api;
expose(api);
