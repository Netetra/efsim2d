import { PolygonLayer } from "@deck.gl/layers";
import {
  type SimulationParam,
  type PotentialPoint,
  type SimulationResult,
} from "@lib/api";
import { get_color } from "@src/util";

export interface Props {
  param: SimulationParam;
  result: SimulationResult | null;
}

export function ElectricPotentialLayer({ param, result }: Props): PolygonLayer {
  const hl = param.step / 2;
  return new PolygonLayer({
    id: "electric-potential-layer",
    data: result ? result.potentials : [],
    getPolygon: (p: PotentialPoint) => [
      [p.position.x - hl, p.position.y - hl],
      [p.position.x + hl, p.position.y - hl],
      [p.position.x + hl, p.position.y + hl],
      [p.position.x - hl, p.position.y + hl],
      [p.position.x - hl, p.position.y - hl],
    ],
    getFillColor: (p: PotentialPoint) => {
      if (result) {
        return get_color(
          result.potential_min,
          result.potential_max,
          p.potential,
        );
      } else {
        return get_color(0, 0, 0);
      }
    },
    coordinateSystem: "cartesian",
    stroked: false,
    pickable: true,
  });
}
