import { HStack } from "@chakra-ui/react";
import { GithubLink } from "./GithubLink";
import { ImportButton } from "./ImportButton";
import { RunButton } from "./RunButton";
import { ExportButton } from "./ExportButton";
import { AddMaterialButton } from "./AddMaterialButton";

export function Toolbar() {
  return (
    <HStack m="2">
      <GithubLink />
      <ImportButton />
      <ExportButton />
      <AddMaterialButton />
      <RunButton />
    </HStack>
  );
}
