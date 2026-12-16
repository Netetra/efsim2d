import { expose } from "comlink";

export interface Parameter {
  cols: number;
  inner_points: number;
  inner_indexs: Uint32Array<SharedArrayBuffer>,
  potentials: Float64Array<SharedArrayBuffer>,
  mask: Uint8Array<SharedArrayBuffer>,
  coeffs_n: Float64Array<SharedArrayBuffer>,
  coeffs_s: Float64Array<SharedArrayBuffer>,
  coeffs_e: Float64Array<SharedArrayBuffer>,
  coeffs_w: Float64Array<SharedArrayBuffer>,
  omega_sor: number;
}

const api = {
  cols: 0,
  inner_points: 0,
  inner_indexs: new Uint32Array(new SharedArrayBuffer(0)),
  potentials: new Float64Array(new SharedArrayBuffer(0)),
  mask: new Uint8Array(new SharedArrayBuffer(0)),
  coeffs_n: new Float64Array(new SharedArrayBuffer(0)),
  coeffs_s: new Float64Array(new SharedArrayBuffer(0)),
  coeffs_e: new Float64Array(new SharedArrayBuffer(0)),
  coeffs_w: new Float64Array(new SharedArrayBuffer(0)),
  omega_sor: 0,
  init(param: Parameter) {
    this.cols = param.cols;
    this.inner_points = param.inner_points;
    this.inner_indexs = param.inner_indexs;
    this.potentials = param.potentials;
    this.mask = param.mask;
    this.coeffs_n = param.coeffs_n;
    this.coeffs_s = param.coeffs_s;
    this.coeffs_e = param.coeffs_e;
    this.coeffs_w = param.coeffs_w;
    this.omega_sor = param.omega_sor;
  },
  update() {
    let max_error = 0;
    for (let j = 0; j < this.inner_points; j++) {
      const index = this.inner_indexs[j];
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
    return max_error;
  }
}

export type FDMDirichletWorkerApi = typeof api;
expose(api);
