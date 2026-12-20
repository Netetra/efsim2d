import { Button } from "@chakra-ui/react";
import { StateContext } from "@src/contexts";
import { use } from "react";
import { LuChartScatter } from "react-icons/lu";

export function RunButton() {
  const { state, setState } = use(StateContext)!;
  return (
    <Button
      colorPalette="teal"
      variant="solid"
      disabled={state === "calculating"}
      flex="1"
      onClick={() => {
        if (state === "idle") {
          setState("calculate");
        }
      }}
    >
      <LuChartScatter />
      計算開始
    </Button>
  );
}
