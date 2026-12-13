import { wrap } from "comlink";
import type { Electrode, Point, WorldSize } from "./world";
import FDMDirichletWorker from "./solver/fdm-dirichlet?worker";
import type { FDMDirichletApi } from "./solver/fdm-dirichlet";

type SolverMethod = "FDM";
type BoundaryRule = "dirichlet";

export type WorldParam = {
  world_size: WorldSize;
  step: number;
  electrodes: Electrode[];
};

export type BaseParam<T extends SolverMethod> = {
  solver_method: T;
  world: WorldParam;
  tolerance: number;
  max_iterations: number;
};

export type FDMParam = BaseParam<"FDM"> & {
  boundary_rule: BoundaryRule;
};

export type Param = FDMParam;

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
  let result: Result;
  switch (param.solver_method) {
    case "FDM":
      switch (param.boundary_rule) {
        case "dirichlet":
          const worker = new FDMDirichletWorker();
          const api = wrap<FDMDirichletApi>(worker);
          result = await api.solver(
            param.world,
            param.tolerance,
            param.max_iterations,
          );
      }
  }
  return { param, result };
}
