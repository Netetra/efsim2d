import DeckGL from "@deck.gl/react";
import {
  Layer,
  OrthographicView,
  type OrthographicViewState,
  type PickingInfo,
  type ViewStateChangeParameters,
} from "@deck.gl/core";
import {
  FullscreenWidget,
  IconWidget,
  InfoWidget,
  LoadingWidget,
  ResetViewWidget,
  ScreenshotWidget,
  ZoomWidget
} from "@deck.gl/widgets";
import '@deck.gl/widgets/stylesheet.css';
import { useCallback, useState } from "react";
import { Box, Center, Spinner, Text, VStack } from "@chakra-ui/react";
import {
  grid_layer,
  material_contour_layer,
  electric_potential_layer,
  // electric_field_layer,
  point_layer
} from "@src/components/app/layer";
import { potential_tooltip } from "@src/components/app/potential-tooltip";
import { GRID_LAYER_CONFIG, MATERIAL_CONTOUR_LAYER_CONFIG } from "@src/config";
import { useLoading } from "@src/hooks/loading";
import { useParam } from "@src/hooks/param";
import { useResult } from "@src/hooks/result";
import grid_icon from "@src/assets/grid_icon.png"

export interface ViewProps {
  padding_ratio: number;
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

function View({}: ViewProps) {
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
    electric_potential_layer(param, result),
    // electric_field_layer(param, result),
    grid_layer(
      gridEnabled,
      param.world,
      zoom_to_step(viewState.zoom as number),
      GRID_LAYER_CONFIG,
    ),
    material_contour_layer(param.world, MATERIAL_CONTOUR_LAYER_CONFIG),
    point_layer(param, result)
  ];
  // layers.push(electric_field_layer(data));
  const widgets = [
    new ResetViewWidget({}),
    new FullscreenWidget({}),
    new ZoomWidget({}),
    new ScreenshotWidget({}),
    new LoadingWidget({}),
    new IconWidget({
      icon: grid_icon,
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

export type Props = ViewProps & {};

export function ViewContainer({ padding_ratio }: Props) {
  const { isLoading } = useLoading();
  return (
    <Box flex="1" position="relative" color="">
      <View padding_ratio={padding_ratio} />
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
    </Box>
  );
}
