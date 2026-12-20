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

export type Param = FDMParam;

export type PotentialPoint = {
  position: Point;
  potential: number;
};

export type Result = {
  iterations: number;
  potentials: PotentialPoint[];
  potential_min: number;
  potential_max: number;
};

export type Output = {
  param: Param;
  result: Result | null;
};
