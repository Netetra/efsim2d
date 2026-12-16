import { wrap } from "comlink";
import FDMDirichlet from "./fdm-dirichlet/worker-parent?worker";
import type { FDMDirichletApi } from "./fdm-dirichlet/worker-parent";
import type { FDMParam, Result } from "../simulator";
import type { Point } from "../world";
import type { Coord } from "../util";

export async function solver_call(param: FDMParam): Promise<Result> {
  const worker = new FDMDirichlet();
  const api = wrap<FDMDirichletApi>(worker);
  const { iterations, potentials } = await api.solver(
    param.world,
    param.tolerance,
    param.max_iterations,
    param.omega_sor
  );
  const step = param.world.step;
  const rows = Math.floor(param.world.world_size.height / step) + 1;
  const cols = Math.floor(param.world.world_size.width / step) + 1;
  const y_offset = step * (rows - 1) / 2;
  const x_offset = -step * (cols - 1) / 2;
  const to_coord = (index: number): Coord => ({ row: Math.floor(index / cols), col: index % cols });
  const to_point = (coord: Coord): Point => ({ x: coord.col * step + x_offset, y: coord.row * -step + y_offset });
  return {
    iterations,
    potentials: Array.from(potentials).map((v, k) => ({
      position: to_point(to_coord(k)),
      potential: v,
    })),
  }
}
