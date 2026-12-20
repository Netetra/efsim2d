import { wrap } from "comlink";
import FDMDirichlet from "./fdm-dirichlet/worker-parent?worker";
import type { FDMDirichletApi } from "./fdm-dirichlet/worker-parent";
import type { FDMParam, PotentialPoint, Result } from "../api";
import type { Point } from "../world";
import { minmax, type Coord } from "../util";

export async function solver_call(param: FDMParam): Promise<Result> {
  const worker = new FDMDirichlet();
  const api = wrap<FDMDirichletApi>(worker);
  const { iterations, raw_potentials } = await api.solver(
    param.step,
    param.world,
    param.tolerance,
    param.max_iterations,
    param.omega_sor,
  );
  const step = param.step;
  const rows = Math.floor(param.world.height / step) + 1;
  const cols = Math.floor(param.world.width / step) + 1;
  const y_offset = (step * (rows - 1)) / 2;
  const x_offset = (-step * (cols - 1)) / 2;
  const to_coord = (index: number): Coord => ({
    row: Math.floor(index / cols),
    col: index % cols,
  });
  const to_point = (coord: Coord): Point => ({
    x: coord.col * step + x_offset,
    y: coord.row * -step + y_offset,
  });
  const potentials: PotentialPoint[] = Array.from(raw_potentials).map(
    (v, k) => ({
      position: to_point(to_coord(k)),
      potential: v,
    }),
  );
  const { min, max } = minmax(potentials, (p: PotentialPoint) => p.potential);
  return {
    iterations,
    potentials,
    potential_min: min,
    potential_max: max,
  };
}
