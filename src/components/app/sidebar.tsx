import { Button, HStack, Stack } from "@chakra-ui/react";
import { RunButton } from "@src/components/app/run-button";
import { WorldConfigForm } from "@src/components/app/world-config-form";
import { MaterialTab } from "./material-tab";

import { useState } from "react";
import { TEST_PARAM1, TEST_PARAM2 } from "@src/config";
import { useResult } from "@src/hooks/result";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";

export interface Props { }

export function SideBar({ }: Props) {
  const [flag, setFlag] = useState(true);
  const { setParam } = useParam();
  const { setResult } = useResult();
  const { isLoading } = useLoading();
  return (
    <Stack w="30vw" h="100dvh" pt="2">
      <WorldConfigForm/>
      <MaterialTab />
      <HStack m="4">
        <Button
          onClick={() => {
            setFlag(prev => !prev);
            setParam(flag ? TEST_PARAM2 : TEST_PARAM1);
            setResult(null);
          }}
          disabled={isLoading}
        >パラメータ切り替え</Button>
        <RunButton />
      </HStack>
    </Stack>
  )
}
