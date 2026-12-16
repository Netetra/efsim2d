import { wrap } from "comlink";
import type { Electrode, Environment, Insulator, Point, WorldSize } from "./world";
import FDMDirichlet from "./solver/fdm-dirichlet?worker";
import type { FDMDirichletApi } from "./solver/fdm-dirichlet";

export type SolverMethod = "FDM" | "FEM";
export type BoundaryRule = "dirichlet" | "neumann";

export type WorldParam = {
  world_size: WorldSize;
  step: number;
  environment: Environment;
  electrodes: Electrode[];
  insulators: Insulator[];
};

export type BaseParam<T extends SolverMethod> = {
  solver_method: T;
  boundary_rule: BoundaryRule;
  world: WorldParam;
  tolerance: number;
  max_iterations: number;
};

export type FDMParam = BaseParam<"FDM"> & {
  omega_sor: number;
};

export type FEMParam = BaseParam<"FEM"> & {};

export type Param = FDMParam | FEMParam;

export type PotentialPoint = {
  position: Point;
  potential: number;
};

export type Result = {
  iterations: number;
  potentials: PotentialPoint[];
};

export type Output = {
  param: Param;
  result: Result | null;
}

export async function simulator(param: Param): Promise<Output> {
  let result: Result | null;
  switch (param.solver_method) {
    case "FDM":
      switch (param.boundary_rule) {
        case "dirichlet":
          const worker = new FDMDirichlet();
          const api = wrap<FDMDirichletApi>(worker);
          result = await api.solver(
            param.world,
            param.tolerance,
            param.max_iterations,
            param.omega_sor
          );
          return { param, result };
      }
  }
  return { param, result: null };
}
