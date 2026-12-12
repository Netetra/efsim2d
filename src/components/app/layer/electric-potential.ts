import { type Output, type PotentialPoint } from "@lib/simulator";
import { POTENTION_COLORS } from "@src/config";
import { get_color } from "@src/util";
import { PolygonLayer } from "@deck.gl/layers";

export function electric_potential_layer(data: Output): PolygonLayer {
  const potentials = data.result.potentials.map((p) => Math.abs(p.potential));
  const max = Math.max(...potentials);
  const hl = data.param.world.step / 2;
  return new PolygonLayer({
    id: "electric-potential-layer",
    data: data.result.potentials,
    getPolygon: (p: PotentialPoint) => [
      [p.position.x - hl, p.position.y - hl],
      [p.position.x + hl, p.position.y - hl],
      [p.position.x + hl, p.position.y + hl],
      [p.position.x - hl, p.position.y + hl],
      [p.position.x - hl, p.position.y - hl],
    ],
    getFillColor: (p: PotentialPoint) => get_color(POTENTION_COLORS, max, p.potential),
    coordinateSystem: "cartesian",
    stroked: false,
    pickable: true,
  });
}
