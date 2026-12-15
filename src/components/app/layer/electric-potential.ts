import { type Param, type PotentialPoint, type Result } from "@lib/simulator";
import { POTENTIAL_COLORS } from "@src/config";
import { get_color } from "@src/util";
import { PolygonLayer } from "@deck.gl/layers";

export function electric_potential_layer(
  param: Param,
  result: Result | null,
  min: number,
  max: number,
): PolygonLayer {
  const hl = param.world.step / 2;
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
    getFillColor: (p: PotentialPoint) => get_color(POTENTIAL_COLORS, min, max, p.potential),
    coordinateSystem: "cartesian",
    stroked: false,
    pickable: true,
  });
}
