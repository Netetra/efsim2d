import { ScrollArea, Tabs } from "@chakra-ui/react";
import type { Electrode, Insulator } from "@lib/world";
import { ElectrodeInfo, InsulatorInfo } from "@src/components/app";

export interface Props {
  electrodes: Electrode[]
  insulators: Insulator[];
  disabled: boolean;
}

export function MaterialTab({ electrodes, insulators, disabled }: Props) {
  return (
    <Tabs.Root defaultValue="electrode" flex="1" display="flex" flexDirection="column" minH="0">
      <Tabs.List>
        <Tabs.Trigger value="electrode">電極</Tabs.Trigger>
        <Tabs.Trigger value="insulator">誘電体</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="electrode" minH="0">
        <ScrollArea.Root minH="0">
          <ScrollArea.Viewport>
            <ScrollArea.Content>
              {electrodes.map((electrode) => (
                <ElectrodeInfo key={electrode.id} electrode={electrode} disabled={disabled}/>
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </Tabs.Content>
      <Tabs.Content value="insulator" minH="0">
        <ScrollArea.Root minH="0">
          <ScrollArea.Viewport>
            <ScrollArea.Content>
              {insulators.map((insulator) => (
                <InsulatorInfo key={insulator.id} insulator={insulator} disabled={disabled}/>
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar>
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </Tabs.Content>
    </Tabs.Root>
  );
}
