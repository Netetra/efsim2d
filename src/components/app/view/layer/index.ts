import type { Color } from "deck.gl";

export type LineStyle = {
  color: Color;
  width: number;
};

export { GridLayer } from "./grid";
export { MaterialContourLayer } from "./material-contour";
export { ElectricPotentialLayer } from "./electric-potential";
export { ElectricFieldLayer } from "./electric-field";
