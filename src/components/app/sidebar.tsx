import { Button, HStack, Stack } from "@chakra-ui/react";
import { WorldConfigForm, MaterialTab, RunButton, ExportButton } from "@src/components/app";

import { useState } from "react";
import { TEST_PARAM1, TEST_PARAM2 } from "@src/config";
import { useResult } from "@src/hooks/result";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";

export interface Props { }

export function SideBar({ }: Props) {
  const [flag, setFlag] = useState(true);
  const { param, setParam } = useParam();
  const { setResult } = useResult();
  const { isLoading } = useLoading();
  return (
    <Stack minW="42rem" h="100dvh" pt="2">
      <WorldConfigForm/>
      <MaterialTab
        electrodes={param.world.electrodes}
        insulators={param.world.insulators}
        disabled={isLoading}
      />
      <HStack m="4">
        <ExportButton/>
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
