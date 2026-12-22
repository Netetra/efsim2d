import { wrap } from "comlink";
import FDMDirichlet from "./fdm-dirichlet/worker-parent?worker";
import type { FDMDirichletApi } from "./fdm-dirichlet/worker-parent";
import type { FDMParam, SimulationResult } from "../api";
import { minmax } from "../util";
import { UnknownError, WorldSizeError, type Result } from "@lib/error";

export async function solver_call(
  param: FDMParam,
): Promise<Result<SimulationResult>> {
  try {
    if (param.world.height === 0 || param.world.width === 0) {
      return { ok: false, data: WorldSizeError };
    }
    const worker = new FDMDirichlet();
    const api = wrap<FDMDirichletApi>(worker);
    const { iterations, rows, cols, potentials } = await api.solver(
      param.step,
      param.world,
      param.tolerance,
      param.max_iterations,
      param.omega_sor,
    );
    const { min, max } = minmax(potentials);
    return {
      ok: true,
      data: {
        rows,
        cols,
        iterations,
        potentials,
        potential_min: min,
        potential_max: max,
      },
    };
  } catch (e) {
    return {
      ok: false,
      data: UnknownError(e),
    };
  }
}
