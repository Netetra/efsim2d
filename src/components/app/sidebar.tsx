import { HStack } from "@chakra-ui/react";
import { RunButton } from "./run-button";

export function SideBar() {
  return (
    <HStack m={2}>
      <RunButton/>
    </HStack>
  )
}
