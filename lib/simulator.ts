import type { SimulationParam, SimulationOutput } from "./api";
import { UnsupportedSolverError, type Result } from "./error";
import * as fdm_dirichlet from "./solver/fdm-dirichlet";

export async function simulator(
  param: SimulationParam,
): Promise<Result<SimulationOutput>> {
  switch (param.solver_method) {
    case "FDM": {
      switch (param.boundary_rule) {
        case "dirichlet": {
          const output = await fdm_dirichlet.solver_call(param);
          if (output.ok) {
            return { ok: true, data: { param, result: output.data } };
          } else {
            return output;
          }
        }
      }
    }
  }
  return { ok: false, data: UnsupportedSolverError };
}
