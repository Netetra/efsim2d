import { PolygonLayer } from "@deck.gl/layers";
import { type SimulationParam, type SimulationResult } from "@lib/api";
import type { Coord } from "@lib/util";
import type { Point } from "@lib/world";
import { get_color } from "@src/util";

export interface Props {
  param: SimulationParam;
  result: SimulationResult;
}

export function ElectricPotentialLayer({ param, result }: Props): PolygonLayer {
  return new PolygonLayer({
    id: "electric-potential-layer",
    data: result.potentials,
    getPolygon: (_p, info) => {
      const hl = param.step / 2;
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
      const { x, y } = to_point(to_coord(info.index));
      return [
        [x - hl, y - hl],
        [x + hl, y - hl],
        [x + hl, y + hl],
        [x - hl, y + hl],
        [x - hl, y - hl],
      ];
    },
    getFillColor: (p) => {
      if (result) {
        return get_color(result.potential_min, result.potential_max, p);
      } else {
        return get_color(0, 0, 0);
      }
    },
    coordinateSystem: "cartesian",
    stroked: false,
    pickable: true,
  });
}
