import { Button, CloseButton, HStack, Popover, Portal, Text } from "@chakra-ui/react";
import type { Param } from "@lib/simulator";
import type { MaterialId } from "@lib/world";
import { useParam } from "@src/hooks/param";
import { produce, type Draft } from "immer";

export interface Props {
  material_id: MaterialId
  disabled: boolean;
}

export function DeleteMaterialButton({ material_id, disabled }: Props) {
  const { param, setParam } = useParam();
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <CloseButton disabled={disabled}/>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content w="fit-content">
            <Popover.Body>
              <HStack>
                <Text>削除しますか？</Text>
                <Button
                  disabled={disabled}
                  onClick={() => {
                    setParam(produce(param, (draft: Draft<Param>) => {
                      const electrodes = draft.world.electrodes.filter(n => n.id !== material_id);
                      draft.world.electrodes = electrodes;
                    }))
                  }}
                >OK</Button>
              </HStack>
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
}
