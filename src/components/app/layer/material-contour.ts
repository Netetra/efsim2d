import { PolygonLayer } from "@deck.gl/layers";
import type { WorldParam } from "@lib/simulator";
import type { Material, Point } from "@lib/world";
import type { LineStyle } from ".";
import type { Color } from "deck.gl";

export type MaterialContourConfig = {
  line_style: LineStyle;
  fill_color: Color;
};

export function material_contour_layer(world: WorldParam, config: MaterialContourConfig): PolygonLayer {
  return new PolygonLayer({
    id: 'material-contour-layer',
    data: [...world.electrodes, ...world.insulators],
    getPolygon: (d: Material) => d.contour.map(
      (p: Point) => [d.position.x + p.x, d.position.y + p.y]
    ),
    getFillColor: config.fill_color,
    getLineColor: config.line_style.color,
    getLineWidth: config.line_style.width,
    lineJointRounded: true,
    lineWidthUnits: "pixels",
    lineWidthMinPixels: 1,
    pickable: false,
    filled: true,
    coordinateSystem: "cartesian"
  })
}
