// import { type Param, type PotentialPoint, type Result } from "@lib/simulator";
// import { PolygonLayer } from "@deck.gl/layers";

// export function electric_field_layer(param: Param, result: Result | null): PolygonLayer {
//   const hl = param.world.step / 10;
//   return new PolygonLayer({
//     id: "electric-field-layer",
//     data: result ? result.potentials : [],
//     getPolygon: (p: PotentialPoint) => [
//       [p.position.x - hl, p.position.y - hl],
//       [p.position.x + hl, p.position.y - hl],
//       [p.position.x + hl, p.position.y + hl],
//       [p.position.x - hl, p.position.y + hl],
//       [p.position.x - hl, p.position.y - hl],
//     ],
//     getFillColor: [50, 50, 50, 50],
//     coordinateSystem: "cartesian",
//     stroked: false,
//     pickable: false,
//   });
// }
