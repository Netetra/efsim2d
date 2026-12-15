import { Card, HStack, InputGroup, Text } from "@chakra-ui/react";
import { produce, type Draft } from "immer";
import type { Param } from "@lib/simulator";
import { DeleteMaterialButton, NumberInput } from "@src/components/app";
import { useParam } from "@src/hooks/param";
import type { Electrode } from "@lib/world";

interface ElectrodeProps {
  electrode: Electrode
  disabled: boolean
}

export function ElectrodeInfo({ electrode, disabled }: ElectrodeProps) {
  const { param, setParam } = useParam();
  return (
    <Card.Root key={electrode.id} m="4">
      <Card.Body gap="2" padding="4">
        <Card.Title mt="1">
          <HStack>
            <Text>{electrode.name}</Text>
            <Text
              px="4"
              textStyle="xs"
              color="gray.400"
              flex="1"
            >{`id: ${electrode.id}`}</Text>
            <DeleteMaterialButton disabled={disabled} material_id={electrode.id}/>
          </HStack>
        </Card.Title>
        <HStack>
          <InputGroup startAddon="X" endAddon="mm">
            <NumberInput
              value={electrode.position.x}
              disabled={disabled}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    const e = draft.world.electrodes.find((e) => e.id === electrode.id);
                    e!.position.y = n;
                  })
                );
              }}
            />
          </InputGroup>
          <InputGroup startAddon="Y" endAddon="mm">
            <NumberInput
              disabled={disabled}
              value={electrode.position.y}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    const e = draft.world.electrodes.find((e) => e.id === electrode.id);
                    e!.position.y = n;
                  })
                );
              }}
            />
          </InputGroup>
        </HStack>
        <InputGroup startAddon="Potential" endAddon="V">
          <NumberInput
            disabled={disabled}
            value={electrode.potential}
            onChange={(n) => {
              setParam(
                produce(param, (draft: Draft<Param>) => {
                  const e = draft.world.electrodes.find((e) => e.id === electrode.id);
                  e!.potential = n;
                })
              );
            }}
          />
        </InputGroup>
      </Card.Body>
    </Card.Root>
  );
}
