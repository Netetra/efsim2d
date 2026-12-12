// import { PolygonLayer } from "@deck.gl/layers";
// import type { Material, Position } from "@lib/simulator";

export type MaterialContourConfig = {};

// export function material_contour_layer(config: MaterialContourConfig): PolygonLayer {
//   const material: Material = {
//     position: { x: 0, y: 0 },
//     contour: [
//       { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }, { x: -1, y: 0 }
//     ]
//   };
//   const datas = [
//     { material: material, population: 1, area: 0 }
//   ];
//   return new PolygonLayer({
//     id: 'material-contour-layer',
//     data: datas,
//     getPolygon: d => d.material.contour.map(
//       (p: Position) => [d.material.position.x + p.x, d.material.position.y + p.y]
//     ),
//     getLineColor: [255, 0, 255],
//     getLineWidth: 3,
//     lineWidthUnits: "pixels",
//     lineWidthMinPixels: 1,
//     pickable: true,
//     filled: false,
//     coordinateSystem: "cartesian"
//   })
// }
