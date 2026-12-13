import { type Output, type PotentialPoint } from "@lib/simulator";
import { POTENTION_COLORS } from "@src/config";
import { get_color } from "@src/util";
import { PolygonLayer } from "@deck.gl/layers";

export function electric_potential_layer(data: Output): PolygonLayer {
  let max: number = -Infinity;
  if (data.result) {
    const potentials = data.result.potentials.map((p) => Math.abs(p.potential));
    for (let i = 0; i < potentials.length; i++) {
      const v = potentials[i];
      if (v > max) max = v;
    }
  }
  const hl = data.param.world.step / 2;
  return new PolygonLayer({
    id: "electric-potential-layer",
    data: data.result ? data.result.potentials : [],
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
