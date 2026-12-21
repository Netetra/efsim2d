import { CloseButton, Menu, Portal } from "@chakra-ui/react";
import type { MaterialId } from "@lib/world";
import { ParameterContext } from "@src/contexts";
import { use } from "react";

export interface Props {
  disabled: boolean;
  material_id: MaterialId;
}

export function DeleteMaterialButton({ disabled, material_id }: Props) {
  const { setParam } = use(ParameterContext)!;
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <CloseButton disabled={disabled} />
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item
              value="delete"
              color="fg.error"
              _hover={{ bg: "bg.error", color: "fg.error" }}
              onClick={() => {
                setParam((d) => {
                  const electrodes = d.world.electrodes.filter(
                    (n) => n.id !== material_id,
                  );
                  const insulators = d.world.insulators.filter(
                    (n) => n.id !== material_id,
                  );
                  d.world.electrodes = electrodes;
                  d.world.insulators = insulators;
                });
              }}
            >
              削除
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
