import { GridLayer } from "@deck.gl/aggregation-layers";
import type { Point, Result } from "@lib/simulator";
import { ScatterplotLayer } from "deck.gl";

// export function electric_potential_layer(result: Result): ScatterplotLayer {
//   return new ScatterplotLayer({
//     id: 'electric-potential-layer',
//     data: result.points,
//     getPosition: p => [p.position.x, p.position.y],
//     getRadius: p => p.potential,
//     // getColorWeight: (p: Point) => p.potential,
//     // cellSize: result.step,
//     radiusUnits: "pixels",
//     coordinateSystem: "cartesian",
//   });
// }
