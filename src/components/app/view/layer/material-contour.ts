import type { Color } from "deck.gl";
import { PolygonLayer } from "@deck.gl/layers";
import type { Material, Point } from "@lib/world";
import type { LineStyle } from ".";
import type { SimulationParam } from "@lib/api";

export type MaterialContourConfig = {
  line_style: LineStyle;
  fill_color: Color;
};

export interface Props {
  param: SimulationParam;
}

export function MaterialContourLayer({ param }: Props): PolygonLayer {
  const fill_color: Color = [255, 255, 255, 25];
  const line_style: LineStyle = { width: 2, color: [0, 0, 0, 100] };
  return new PolygonLayer({
    id: "material-contour-layer",
    data: [...param.world.electrodes, ...param.world.insulators],
    getPolygon: (d: Material) =>
      d.contour.map((p: Point) => [d.position.x + p.x, d.position.y + p.y]),
    getFillColor: fill_color,
    getLineColor: line_style.color,
    getLineWidth: line_style.width,
    lineJointRounded: true,
    lineWidthUnits: "pixels",
    lineWidthMinPixels: 1,
    pickable: false,
    filled: true,
    coordinateSystem: "cartesian",
  });
}
