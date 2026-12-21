import { use, useCallback, useState } from "react";
import { Box, Center, Show, Spinner, Text, VStack } from "@chakra-ui/react";
import { LuGrid3X3 } from "react-icons/lu";
import DeckGL from "@deck.gl/react";
import {
  OrthographicView,
  type ViewStateChangeParameters,
  type OrthographicViewState,
} from "@deck.gl/core";
import { IconWidget, InfoWidget, ZoomWidget } from "@deck.gl/widgets";
import { ColorBar } from "./view";
import { ElectricPotentialLayer, GridLayer } from "./view/layer";
import { MaterialContourLayer } from "./view/layer";
import type { SimulationParam, SimulationResult } from "@lib/api";
import { gen_dataurl } from "@src/util";
import "@deck.gl/widgets/stylesheet.css";
import { StateContext } from "@src/contexts";

type ViewState = OrthographicViewState;

export type Props = {
  param: SimulationParam;
  result: SimulationResult | null;
};

export function ViewContainer({ param, result }: Props) {
  const [gridEnabled, setGridEnabled] = useState(true);
  const { state } = use(StateContext)!;
  const [viewState, setViewState] = useState<ViewState>({
    target: [0, 0],
    zoom: 3,
  });
  const onViewStateChange = useCallback(
    ({ viewState: vs }: ViewStateChangeParameters) =>
      setViewState(vs as ViewState),
    [],
  );
  const view = new OrthographicView({
    id: "simulation-view",
    flipY: false,
  });
  const layers = [
    ElectricPotentialLayer({ param, result }),
    MaterialContourLayer({ param }),
    gridEnabled && GridLayer({ param }),
  ];
  const widgets = [
    new ZoomWidget({}),
    new IconWidget({
      icon: gen_dataurl(<LuGrid3X3 />),
      label: "Switch grid",
      onClick: () => {
        setGridEnabled((p) => !p);
      },
    }),
    new InfoWidget({ mode: "hover" }),
  ];
  return (
    <Box flex="1" position="relative">
      <DeckGL
        views={view}
        viewState={viewState}
        onViewStateChange={onViewStateChange}
        layers={layers}
        widgets={widgets}
        controller={true}
        style={{
          height: "100%",
          width: "100%",
          background: "#303030",
        }}
      />
      <Show when={state === "calculating"}>
        <Box pos="absolute" inset="0" bg="gray.800/50">
          <Center h="full">
            <VStack>
              <Spinner color="teal.200" size="xl" />
              <Text color="teal.200">計算中...</Text>
            </VStack>
          </Center>
        </Box>
      </Show>
      <Show when={result}>
        {(r) => (
          <ColorBar
            unit="Potential (V)"
            min={r.potential_min}
            max={r.potential_max}
          />
        )}
      </Show>
    </Box>
  );
}
