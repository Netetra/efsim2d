import type { Color } from "deck.gl";

export type LineStyle = {
  color: Color;
  width: number;
};

export * from "@src/components/app/layer/grid";
export * from "@src/components/app/layer/material-contour";
export * from "@src/components/app/layer/electric-field";
export * from "@src/components/app/layer/electric-potential";
export * from "@src/components/app/layer/point-layer";
