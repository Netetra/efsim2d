import type { Param } from "@lib/simulator";
import type { GridLayerConfig, MaterialContourConfig } from "@src/components/app/layer";
import type { RGBAColor } from "@src/util";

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

export const MATERIAL_CONTOUR_LAYER_CONFIG: MaterialContourConfig = {
  fill_color: [255, 255, 255, 25],
  line_style: {
    width: 2,
    color: [0, 0, 0, 100]
  }
};

export const NO_PARAM: Param = {
  solver_method: "FDM",
  boundary_rule: "dirichlet",
  tolerance: 1e-6,
  max_iterations: 10000,
  world: {
    world_size: { height: 100, width: 100 },
    step: 1,
    electrodes: [],
  }
};

export const TEST_PARAM: Param = {
  solver_method: "FDM",
  boundary_rule: "dirichlet",
  tolerance: 1e-6,
  max_iterations: 10000,
  world: {
    world_size: { height: 100, width: 100 },
    step: 0.5,
    electrodes: [
      {
        id: "electrodes0",
        name: "electrode",
        position: { x: -25, y: -25 },
        contour: [
          { x: -5, y: -5 },
          { x: 5, y: -5 },
          { x: 5, y: 5 },
          { x: -5, y: 5 },
          { x: -5, y: -5 },
        ],
        potential: 10
      },
      {
        id: "electrodes1",
        name: "electrode",
        position: { x: 25, y: 25 },
        contour: [
          { x: -5, y: -5 },
          { x: 5, y: -5 },
          { x: 5, y: 5 },
          { x: -5, y: 5 },
          { x: -5, y: -5 },
        ],
        potential: -10
      }
    ],
  }
};
