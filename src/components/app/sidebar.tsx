import { HStack, Stack } from "@chakra-ui/react";
import { WorldConfigForm, MaterialTab, RunButton, ExportButton, AddMaterial, GithubLink, ImportButton } from "@src/components/app";

// import { useState } from "react";
// import { TEST_PARAM1, TEST_PARAM2 } from "@src/config";
// import { useResult } from "@src/hooks/result";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";

export interface Props { }

export function SideBar({ }: Props) {
  const { param } = useParam();
  const { isLoading } = useLoading();
  return (
    <Stack minW="42rem" h="100dvh">
      <HStack m="2">
        <GithubLink/>
        <ImportButton/>
        <ExportButton/>
        <AddMaterial/>
        <RunButton />
      </HStack>
      <WorldConfigForm/>
      <MaterialTab
        electrodes={param.world.electrodes}
        insulators={param.world.insulators}
        disabled={isLoading}
      />
    </Stack>
  )
}
