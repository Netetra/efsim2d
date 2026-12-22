import type { Point, World } from "./world";

export type SolverMethod = "FDM";
export type BoundaryRule = "dirichlet";

export type BaseParam<T extends SolverMethod> = {
  solver_method: T;
  boundary_rule: BoundaryRule;
  world: World;
  tolerance: number;
  max_iterations: number;
};

export type FDMParam = BaseParam<"FDM"> & {
  omega_sor: number;
  step: number;
};

export type SimulationParam = FDMParam;

export type PotentialPoint = {
  position: Point;
  potential: number;
};

export type SimulationResult = {
  rows: number;
  cols: number;
  iterations: number;
  potentials: Float64Array<SharedArrayBuffer>;
  potential_min: number;
  potential_max: number;
};

export type SimulationOutput = {
  param: SimulationParam;
  result: SimulationResult;
};
