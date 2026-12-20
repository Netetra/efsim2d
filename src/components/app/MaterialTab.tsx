import { For, ScrollArea, Tabs } from "@chakra-ui/react";
import type { MaterialType } from "@lib/world";
import { MaterialInfo } from "./MaterialInfo";
import { use } from "react";
import { ParameterContext } from "@src/contexts";

const MATERIAL_TYPES = [
  "electrode",
  "insulator",
] as const satisfies readonly MaterialType[];

const MATERIAL_NAMES: Map<MaterialType, string> = new Map([
  ["electrode", "電極"],
  ["insulator", "誘電体"],
]);

export function MaterialTab() {
  const { param } = use(ParameterContext)!;
  const materials = [...param.world.electrodes, ...param.world.insulators];
  return (
    <Tabs.Root
      defaultValue={MATERIAL_TYPES[0]}
      flex="1"
      display="flex"
      flexDirection="column"
      minH="0"
    >
      <Tabs.List>
        <For each={MATERIAL_TYPES}>
          {(m) => (
            <Tabs.Trigger key={m} value={m}>
              {MATERIAL_NAMES.get(m)}
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
      <ScrollArea.Root minH="0">
        <ScrollArea.Viewport>
          <ScrollArea.Content>
            <For each={MATERIAL_TYPES}>
              {(t) => (
                <Tabs.Content key={t} value={t} minH="0">
                  <For each={materials.filter((mt) => mt.type === t)}>
                    {(material) => (
                      <MaterialInfo key={material.id} material={material} />
                    )}
                  </For>
                </Tabs.Content>
              )}
            </For>
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
        <ScrollArea.Corner />
      </ScrollArea.Root>
    </Tabs.Root>
  );
}
