import { CloseButton, Menu, Portal } from "@chakra-ui/react";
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
    <Menu.Root>
      <Menu.Trigger asChild>
        <CloseButton disabled={disabled}/>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item
              value="delete"
              color="fg.error"
              _hover={{ bg: "bg.error", color: "fg.error" }}
              onClick={() => {
                setParam(produce(param, (draft: Draft<Param>) => {
                  const electrodes = draft.world.electrodes.filter(n => n.id !== material_id);
                  const insulators = draft.world.insulators.filter(n => n.id !== material_id);
                  draft.world.electrodes = electrodes;
                  draft.world.insulators = insulators;
                }))
              }}
            >削除</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
