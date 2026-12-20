import { Flex, Stack } from "@chakra-ui/react";
import {
  MaterialTab,
  ParameterForm,
  Toolbar,
  ViewContainer,
} from "./components/app";
import { use, useEffect } from "react";
import { ParameterContext, StateContext } from "./contexts";
import type { Result } from "@lib/api";
import { useImmer } from "use-immer";
import { simulator } from "@lib/simulator";
import { AddMaterialModal } from "./components/app/AddMaterialModal";

export default function App() {
  const { state, setState } = use(StateContext)!;
  const { param, setParam } = use(ParameterContext)!;
  const [result, setResult] = useImmer<Result | null>(null);
  useEffect(() => {
    const simulation = async () => {
      if (state === "calculate") {
        setState("calculating");
        const output = await simulator(param);
        setParam(param);
        setResult(output.result);
        setState("idle");
      }
    };
    simulation();
  }, [state]);
  useEffect(() => {
    setResult(null);
  }, [param]);
  return (
    <Flex direction="row" height="100dvh" width="100vw">
      <Stack minW="42rem" h="100dvh">
        <Toolbar />
        <ParameterForm />
        <MaterialTab />
      </Stack>
      <ViewContainer output={{ param, result }} />
      <AddMaterialModal />
    </Flex>
  );
}
