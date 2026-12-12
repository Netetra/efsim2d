import type { GridLayerConfig } from "./components/app/layer/grid";
import type { RGBAColor } from "./util";


export const POTENTION_COLORS: RGBAColor[] = [
  [0, 0, 127],
  [0, 0, 240],
  [0, 99, 255],
  [0, 212, 255],
  [70, 255, 184],
  [184, 255, 70],
  [255, 212, 0],
  [255, 99, 0],
  [240, 0, 0],
  [127, 0, 0]
];

export const GRID_LAYER_CONFIG: GridLayerConfig = {
  x_axis_style: { color: [255, 0, 0, 75], width: 2 },
  y_axis_style: { color: [0, 255, 0, 75], width: 2 },
  boarder_style: { color: [100, 100, 75], width: 3 },
  grid_style: {
    majar: { color: [75, 75, 75, 75], width: 3 },
    minor: { color: [50, 50, 50, 75], width: 1 },
  },
};
