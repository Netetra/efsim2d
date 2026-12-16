import type { Param } from "@lib/simulator";
import type { GridLayerConfig, MaterialContourConfig } from "@src/components/app/layer";
import { type RGBAColor } from "@src/util";

export const MATERIAL_ID_LENGTH = 10;

export const POTENTIAL_COLORS: RGBAColor[] = [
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
  boarder_style: { color: [100, 100, 100], width: 3 },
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

export const INIT_PARAM: Param = {
  solver_method: "FDM",
  boundary_rule: "dirichlet",
  tolerance: 1e-3,
  max_iterations: 1000000,
  omega_sor: 1.85,
  world: {
    world_size: { height: 100, width: 100 },
    step: 0.1,
    environment: {
      relative_permittivity: 1
    },
    electrodes: [],
    insulators: []
  }
};
