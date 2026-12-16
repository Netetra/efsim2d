import type { Param } from "@lib/simulator";
import type { GridLayerConfig, MaterialContourConfig } from "@src/components/app/layer";
import { createId, type RGBAColor } from "@src/util";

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

export const TEST_PARAM1: Param = {
  solver_method: "FDM",
  boundary_rule: "dirichlet",
  tolerance: 1e-6,
  max_iterations: 10000,
  omega_sor: 1.85,
  world: {
    world_size: { height: 500, width: 500 },
    step: 2,
    environment: {
      relative_permittivity: 1
    },
    electrodes: [
      {
        id: createId(),
        name: "平行平板1",
        position: { x: 0, y: -50 },
        contour: [
          { x: -100, y: -5 },
          { x: 100, y: -5 },
          { x: 100, y: 0 },
          { x: -100, y: 0 },
          { x: -100, y: -5 },
        ],
        potential: 10
      },
      {
        id: createId(),
        name: "平行平板2",
        position: { x: 0, y: 50 },
        contour: [
          { x: -100, y: 0 },
          { x: 100, y: 0 },
          { x: 100, y: 5 },
          { x: -100, y: 5 },
          { x: -100, y: 0 },
        ],
        potential: -10
      }
    ],
    insulators: [
      {
        id: createId(),
        name: "誘電体1",
        position: { x: 0, y: 0 },
        contour: [
          { x: 50, y: 20 },
          { x: 50, y: -20 },
          { x: -50, y: -20 },
          { x: -50, y: 20 },
          { x: 50, y: 20 },
        ],
        relative_permittivity: 100
      }
    ]
  }
};

export const TEST_PARAM2: Param = {
  solver_method: "FDM",
  boundary_rule: "dirichlet",
  tolerance: 1e-6,
  max_iterations: 10000,
  omega_sor: 1.85,
  world: {
    world_size: { height: 100, width: 100 },
    step: 0.5,
    environment: {
      relative_permittivity: 1
    },
    electrodes: [
      {
        id: createId(),
        name: "電極1",
        position: { x: -21.65, y: 12.5 },
        contour: [
          { x: 0, y: 6 },
          { x: 1.4695, y: 2.0225 },
          { x: 5.7063, y: 1.8541 },
          { x: 2.3776, y: -0.7725 },
          { x: 3.5267, y: -4.8541 },
          { x: 0, y: -2.5 },
          { x: -3.5267, y: -4.8541 },
          { x: -2.3776, y: -0.7725 },
          { x: -5.7063, y: 1.8541 },
          { x: -1.4695, y: 2.0225 },
          { x: 0, y: 6 },
        ],
        potential: -10,
      },
      {
        id: createId(),
        name: "電極2",
        position: { x: 21.65, y: 12.5 },
        contour: [
          { x: 0, y: 6 },
          { x: 5.1962, y: -3 },
          { x: -5.1962, y: -3 },
          { x: 0, y: 6 },
        ],
        potential: 10,
      },
      {
        id: createId(),
        name: "電極3",
        position: { x: 0, y: -25 },
        contour: [
          { x: -5.7071, y: 5 },
          { x: -5, y: 5.7071 },
          { x: 0, y: 0.7071 },
          { x: 5, y: 5.7071 },
          { x: 5.7071, y: 5 },
          { x: 0.7071, y: 0 },
          { x: 5.7071, y: -5 },
          { x: 5, y: -5.7071 },
          { x: 0, y: -0.7071 },
          { x: -5, y: -5.7071 },
          { x: -5.7071, y: -5 },
          { x: -0.7071, y: 0 },
          { x: -5.7071, y: 5 },
        ],
        potential: -20,
      },
    ],
    insulators: []
  }
};
