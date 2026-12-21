import { Flex, Stack } from "@chakra-ui/react";
import {
  AddMaterialModal,
  MaterialTab,
  ParameterForm,
  Toolbar,
  ViewContainer,
} from "./components/app";
import { use, useEffect } from "react";
import { ParameterContext, StateContext } from "./contexts";
import type { SimulationResult } from "@lib/api";
import { useImmer } from "use-immer";
import { simulator } from "@lib/simulator";
import { toaster, Toaster } from "./components/ui/toaster";

export default function App() {
  const { state, setState } = use(StateContext)!;
  const { param } = use(ParameterContext)!;
  const [result, setResult] = useImmer<SimulationResult | null>(null);
  useEffect(() => {
    const simulation = async () => {
      if (state === "calculate") {
        setState("calculating");
        const output = await simulator(param);
        if (output.ok) {
          toaster.success({
            title: "計算完了",
            description: `計算回数: ${output.data.result.iterations}`,
            duration: 5000,
          });
          setResult(output.data.result);
        } else {
          toaster.error({
            title: "計算失敗",
            description: `${output.data.kind}: ${output.data.msg}`,
          });
        }
        setState("idle");
      }
    };
    simulation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);
  useEffect(() => {
    setResult(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [param]);
  return (
    <Flex direction="row" height="100dvh" width="100vw">
      <Stack minW="42rem" h="100dvh">
        <Toolbar />
        <ParameterForm />
        <MaterialTab />
      </Stack>
      <ViewContainer param={param} result={result} />
      <AddMaterialModal />
      <Toaster />
    </Flex>
  );
}
