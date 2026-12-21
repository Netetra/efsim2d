import { Button } from "@chakra-ui/react";
import { StateContext } from "@src/contexts";
import { use } from "react";
import { LuFileBox } from "react-icons/lu";

export function AddMaterialButton() {
  const { state, setState } = use(StateContext)!;
  return (
    <Button
      disabled={state === "calculating"}
      onClick={() => {
        if (state === "idle") {
          setState("add-material");
        }
      }}
    >
      <LuFileBox />
      物体を追加
    </Button>
  );
}
