import { OrthographicView, type ViewStateChangeParameters } from "@deck.gl/core";
import { ScatterplotLayer, type OrthographicViewState } from "deck.gl";
import DeckGL from "@deck.gl/react";
import { useCallback, useState } from "react";
import { grid_layer, type GridLayerConfig as GridConfig } from "@src/components/app/layer/grid";
import type { Param, Result, WorldSize } from "@lib/simulator";
import { Box } from "@chakra-ui/react";
import { type MaterialContourConfig as MaterialContourConfig } from "./layer/material-contour";
// import { electric_potential_layer } from "./layer/electric-potential";

type ElementSize = {
  width: number;
  height: number;
};

const GRID_CONFIG: GridConfig = {
  x_axis_style: { color: [255, 0, 0], width: 2 },
  y_axis_style: { color: [0, 255, 0], width: 2 },
  boarder_style: { color: [100, 100, 100], width: 3 },
  grid_style: {
    majar: { color: [75, 75, 75], width: 3 },
    minor: { color: [50, 50, 50], width: 1 }
  }
};

const MATERIAL_CONTOUR_CONFIG: MaterialContourConfig = {}

function zoom_to_step(zoom: number): number {
  if (zoom >= 8) return 0.1;
  if (zoom >= 5) return 1;
  if (zoom >= 2) return 10;
  if (zoom >= -2) return 100;
  return 1000;
}

// function fit_zoom(
//   world_size: WorldSize,
//   element_size: ElementSize,
//   padding_ratio: number
// ): number {
//   if (
//     world_size.width <= 0 || world_size.height <= 0 ||
//     element_size.width <= 0 || element_size.height <= 0
//   ) {
//     return 0;
//   }
//   const scale_x = (element_size.width * padding_ratio) / world_size.width;
//   const scale_y = (element_size.height * padding_ratio) / world_size.height;
//   const scale = Math.min(scale_x, scale_y);
//   return Math.log2(scale);
// }

export interface ViewProps {
  result: Result;
  padding_ratio: number;
}

export function View({ result }: ViewProps) {
  const [viewState, setViewState] = useState<OrthographicViewState>({
    target: [0, 0],
    zoom: 0,
  });
  const view = new OrthographicView({
    id: 'simulation-view',
    flipY: false
  });
  const layers = [
    // electric_potential_layer(result),
    grid_layer(result.world_size, zoom_to_step(viewState.zoom as number), GRID_CONFIG),
    // material_contour_layer(MATERIAL_CONTOUR_CONFIG),
  ];
  const onViewStateChange = useCallback(({ viewState: vs }: ViewStateChangeParameters) => {
    setViewState(vs as OrthographicViewState);
  }, []);
  return (
    <Box>
      <DeckGL
        views={view}
        viewState={viewState}
        onViewStateChange={onViewStateChange}
        controller
        layers={layers}
        style={{
          height: "100%",
          width: "100%",
          background: "black"
        }}
      >
      </DeckGL>
    </Box>
  );
}
