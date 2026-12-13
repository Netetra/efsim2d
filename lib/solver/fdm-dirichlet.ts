import { expose } from "comlink";
import type { Point } from "../world";
import type { Result, WorldParam } from "../simulator";
import { is_inside_material } from "../util";

type Coord = {
  row: number;
  col: number;
};

const api = {
  solver(world: WorldParam, tolerance: number, max_iterations: number,): Result {
    const step = world.step;
    const cols = Math.floor(world.world_size.width / step) + 1;
    const rows = Math.floor(world.world_size.height / step) + 1;
    const points = rows * cols;
    const potentials = new Float64Array(points).fill(0);
    const potential_masks: boolean[] = Array.from({ length: points }, () => false);
    const x_offset = -step * (cols - 1) / 2;
    const y_offset = step * (rows - 1) / 2;
    const to_coord = (index: number): Coord => ({
      row: Math.floor(index / cols),
      col: index % cols,
    });
    const to_index = (coord: Coord): number => {
      if (
        coord.col < 0 || coord.col > cols || coord.row < 0 || coord.row > rows
      ) throw "row or col out of range.";
      return cols * coord.row + coord.col;
    };
    const to_point = (coord: Coord): Point => ({
      x: coord.col * step + x_offset,
      y: coord.row * -step + y_offset,
    });

    for (const electrode of world.electrodes) {
      for (let i = 0; i < points; i++) {
        const coord = to_coord(i);
        const point = to_point(coord);
        const is_inside = is_inside_material(point, electrode);
        if (!is_inside) continue;
        const index = to_index(coord);
        potentials[index] = electrode.potential;
        potential_masks[index] = true;
      }
    }

    let iterations = 0;
    for (let i = 0; i <= max_iterations; i++) {
      let max_error = 0;
      for (let index = 0; index < points; index++) {
        if (potential_masks[index]) continue;
        const coord = to_coord(index);
        const pn = coord.row != 0
          ? potentials[to_index({ col: coord.col, row: coord.row - 1 })]
          : 0;
        const ps = coord.row != rows - 1
          ? potentials[to_index({ col: coord.col, row: coord.row + 1 })]
          : 0;
        const pe = coord.col != cols - 1
          ? potentials[to_index({ col: coord.col + 1, row: coord.row })]
          : 0;
        const pw = coord.col != 0
          ? potentials[to_index({ col: coord.col - 1, row: coord.row })]
          : 0;
        const potential = 0.25 * (pn + ps + pe + pw);
        const error = potential - potentials[index];
        potentials[index] = potentials[index] + (1.5 * error);
        const abs_error = Math.abs(error);
        if (max_error < abs_error) max_error = abs_error;
      }
      iterations = i;
      if (max_error <= tolerance) break;
    }

    return {
      iterations: iterations,
      potentials: Array.from(potentials).map((v, k) => ({
        position: to_point(to_coord(k)),
        potential: v,
      })),
    };
  }
}

export type FDMDirichletApi = typeof api;
expose(api);
