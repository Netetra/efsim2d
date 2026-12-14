import { ScrollArea, Tabs } from "@chakra-ui/react";
import { ElectrodeInfo } from "@src/components/app";

export interface Props {}

export function MaterialTab({}: Props) {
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
              <ElectrodeInfo/>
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
