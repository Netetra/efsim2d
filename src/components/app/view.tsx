import DeckGL from "@deck.gl/react";
import {
  Layer,
  OrthographicView,
  type OrthographicViewState,
  type PickingInfo,
  type ViewStateChangeParameters,
} from "@deck.gl/core";
import {
  IconWidget,
  InfoWidget,
  LoadingWidget,
  ZoomWidget
} from "@deck.gl/widgets";
import '@deck.gl/widgets/stylesheet.css';
import { useCallback, useState } from "react";
import { Box, Center, Spinner, Text, VStack } from "@chakra-ui/react";
import {
  grid_layer,
  material_contour_layer,
  electric_potential_layer,
  point_layer
} from "@src/components/app/layer";
import { potential_tooltip } from "@src/components/app/potential-tooltip";
import { GRID_LAYER_CONFIG, MATERIAL_CONTOUR_LAYER_CONFIG } from "@src/config";
import { useLoading } from "@src/hooks/loading";
import { useParam } from "@src/hooks/param";
import { useResult } from "@src/hooks/result";
import { ColorBar } from "./color-bar";

export interface ViewProps {
  potential_min: number;
  potential_max: number;
}

function get_tooltip(info: PickingInfo): any {
  if (!info.object) return null;
  return {
    html: potential_tooltip(info.object)
  };
}

function zoom_to_step(zoom: number): number {
  if (zoom >= 8) return 0.1;
  if (zoom >= 5) return 1;
  if (zoom >= 2) return 10;
  if (zoom >= -2) return 100;
  return 1000;
}

const GRID_ICON_DATA_URL = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLWdyaWQtM3gzIHByZXZpZXctaWNvbiI+PHJlY3Qgd2lkdGg9IjE4IiBoZWlnaHQ9IjE4IiB4PSIzIiB5PSIzIiByeD0iMiIvPjxwYXRoIGQ9Ik0zIDloMTgiLz48cGF0aCBkPSJNMyAxNWgxOCIvPjxwYXRoIGQ9Ik05IDN2MTgiLz48cGF0aCBkPSJNMTUgM3YxOCIvPjwvc3ZnPg==";

function View({ potential_min, potential_max }: ViewProps) {
  const { param } = useParam();
  const { result } = useResult();
  const [viewState, setViewState] = useState<OrthographicViewState>({
    target: [0, 0],
    zoom: 0,
  });
  const [gridEnabled, setGridEnabled] = useState(true);
  const view = new OrthographicView({
    id: "simulation-view",
    flipY: false,
  });
  const layers: Layer[] = [
    electric_potential_layer(
      param,
      result,
      potential_min,
      potential_max
    ),
    grid_layer(
      gridEnabled,
      param.world,
      zoom_to_step(viewState.zoom as number),
      GRID_LAYER_CONFIG,
    ),
    material_contour_layer(param.world, MATERIAL_CONTOUR_LAYER_CONFIG),
    point_layer(param, result)
  ];
  const widgets = [
    new ZoomWidget({}),
    new LoadingWidget({}),
    new IconWidget({
      icon: GRID_ICON_DATA_URL,
      label: "Switch grid",
      onClick: () => setGridEnabled((prev) => !prev),
    }),
    new InfoWidget({
      mode: 'hover',
      getTooltip: info => get_tooltip(info),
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
    <DeckGL
      views={view}
      viewState={viewState}
      onViewStateChange={onViewStateChange}
      controller={true}
      layers={layers}
      style={{
        height: "100%",
        width: "100%",
        background: "#303030",
      }}
      widgets={widgets}
    />
  );
}

export type Props = {};

export function ViewContainer({ }: Props) {
  const { result } = useResult();
  const { isLoading } = useLoading();
  let potential_min: number = +Infinity;
  let potential_max: number = -Infinity;
  if (result) {
    const potentials = result.potentials.map((p) => p.potential);
    for (let i = 0; i < potentials.length; i++) {
      const v = potentials[i];
      if (v > potential_max) potential_max = v;
      if (v < potential_min) potential_min = v;
    }
  }
  return (
    <Box flex="1" position="relative" color="">
      <View
        potential_min={potential_min}
        potential_max={potential_max}
      />
      {
        isLoading &&
        <Box pos="absolute" inset="0" bg="gray.800/50">
          <Center h="full">
            <VStack>
              <Spinner color="teal.200" size="xl" />
              <Text color="teal.200">計算中...</Text>
            </VStack>
          </Center>
        </Box>
      }
      {(!isLoading && result != null) &&
        <ColorBar
          unit="Potential (V)"
          min={potential_min}
          max={potential_max}
        />
      }
    </Box>
  );
}
