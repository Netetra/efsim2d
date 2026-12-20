import type { Param, Output } from "./api";
import * as fdm_dirichlet from "./solver/fdm-dirichlet";

export async function simulator(param: Param): Promise<Output> {
  switch (param.solver_method) {
    case "FDM":
      switch (param.boundary_rule) {
        case "dirichlet":
          const result = await fdm_dirichlet.solver_call(param);
          return { param, result };
      }
  }
  return { param, result: null };
}
