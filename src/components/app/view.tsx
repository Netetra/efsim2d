import {
  Layer,
  OrthographicView,
  type OrthographicViewState,
  type PickingInfo,
  type ViewStateChangeParameters,
} from "@deck.gl/core";
import DeckGL from "@deck.gl/react";
import { _ScaleWidget, FullscreenWidget, InfoWidget, ResetViewWidget, ZoomWidget } from "@deck.gl/widgets";
import { Box } from "@chakra-ui/react";
import { useCallback, useState } from "react";
import { grid_layer } from "./layer/grid";
import type { Output, PotentialPoint } from "@lib/simulator";
import { GRID_LAYER_CONFIG } from "@src/config";
import { electric_potential_layer } from "./layer/electric-potential";
import '@deck.gl/widgets/stylesheet.css';
import { potential_tooltip } from "./potential-tooltip";

export interface ViewProps {
  data: Output;
  grid_enabled: boolean;
  padding_ratio: number;
}

function zoom_to_step(zoom: number): number {
  if (zoom >= 8) return 0.1;
  if (zoom >= 5) return 1;
  if (zoom >= 2) return 10;
  if (zoom >= -2) return 100;
  return 1000;
}

export function View({ data, grid_enabled }: ViewProps) {
  const [viewState, setViewState] = useState<OrthographicViewState>({
    target: [0, 0],
    zoom: 0,
  });
  const view = new OrthographicView({
    id: "simulation-view",
    flipY: false,
  });
  const layers: Layer[] = [
    electric_potential_layer(data),
  ];
  if (grid_enabled) layers.push(grid_layer(
    data.param.world.world_size,
    zoom_to_step(viewState.zoom as number),
    data.param.world.step,
    GRID_LAYER_CONFIG,
  ))
  const widgets = [
    new ResetViewWidget({}),
    new FullscreenWidget({}),
    new ZoomWidget({}),
    new InfoWidget({
      mode: 'hover',
      getTooltip: (info: PickingInfo<PotentialPoint>) =>
        info.object && {
          html: potential_tooltip(info.object),
          text:"hello"
        },
      arrow: false,
      style: {
        color: "#18181b",
        fontSize: "0.875rem",
        lineHeight: "1.4",
        padding: "0.5rem 0.75rem",
        borderRadius: "0.375rem",
      }
    })
    
  ];
  const onViewStateChange = useCallback(
    ({ viewState: vs }: ViewStateChangeParameters) => {
      setViewState(vs as OrthographicViewState);
    },
    [],
  );
  return (
    <Box>
      <DeckGL
        views={view}
        viewState={viewState}
        onViewStateChange={onViewStateChange}
        controller={true}
        layers={layers}
        style={{
          height: "100%",
          width: "100%",
          background: "black",
        }}
        widgets={widgets}
      />
    </Box>
  );
}
