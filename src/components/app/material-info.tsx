import { Card, Editable, HStack, InputGroup, Text } from "@chakra-ui/react";
import { produce, type Draft } from "immer";
import type { Param } from "@lib/simulator";
import { DeleteMaterialButton, NumberInput } from "@src/components/app";
import { useParam } from "@src/hooks/param";
import type { Electrode, Insulator } from "@lib/world";

interface ElectrodeProps {
  electrode: Electrode
  disabled: boolean
}

export function ElectrodeInfo({ electrode, disabled }: ElectrodeProps) {
  const { param, setParam } = useParam();
  return (
    <Card.Root m="4">
      <Card.Body gap="2" padding="4">
        <Card.Title mt="1">
          <HStack>
            <Editable.Root
              value={electrode.name}
              onValueChange={(d) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    const e = draft.world.electrodes.find((e) => e.id === electrode.id);
                    e!.name = d.value;
                  })
                );
              }}
              placeholder="name"
            >
              <Editable.Preview>
                <Text textStyle="xl">{electrode.name}</Text>
              </Editable.Preview>
              <Editable.Input />
            </Editable.Root>
            <Text
              px="4"
              textStyle="xs"
              color="gray.400"
              whiteSpace="nowrap"
            >{`id: ${electrode.id}`}</Text>
            <DeleteMaterialButton disabled={disabled} material_id={electrode.id} />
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

interface InsulatorProps {
  insulator: Insulator;
  disabled: boolean;
}

export function InsulatorInfo({ insulator, disabled }: InsulatorProps) {
  const { param, setParam } = useParam();
  return (
    <Card.Root m="4">
      <Card.Body gap="2" padding="4">
        <Card.Title mt="1">
          <HStack>
            <Editable.Root
              value={insulator.name}
              onValueChange={(d) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    const e = draft.world.insulators.find((e) => e.id === insulator.id);
                    e!.name = d.value;
                  })
                );
              }}
              placeholder="name"
            >
              <Editable.Preview>
                <Text textStyle="xl">{insulator.name}</Text>
              </Editable.Preview>
              <Editable.Input />
            </Editable.Root>
            <Text
              px="4"
              textStyle="xs"
              color="gray.400"
              whiteSpace="nowrap"
            >{`id: ${insulator.id}`}</Text>
            <DeleteMaterialButton disabled={disabled} material_id={insulator.id} />
          </HStack>
        </Card.Title>
        <HStack>
          <InputGroup startAddon="X" endAddon="mm">
            <NumberInput
              value={insulator.position.x}
              disabled={disabled}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    const e = draft.world.insulators.find((e) => e.id === insulator.id);
                    e!.position.x = n;
                  })
                );
              }}
            />
          </InputGroup>
          <InputGroup startAddon="Y" endAddon="mm">
            <NumberInput
              disabled={disabled}
              value={insulator.position.y}
              onChange={(n) => {
                setParam(
                  produce(param, (draft: Draft<Param>) => {
                    const e = draft.world.insulators.find((e) => e.id === insulator.id);
                    e!.position.y = n;
                  })
                );
              }}
            />
          </InputGroup>
        </HStack>
        <InputGroup startAddon="比誘電率">
          <NumberInput
            disabled={disabled}
            value={insulator.relative_permittivity}
            onChange={(n) => {
              setParam(
                produce(param, (draft: Draft<Param>) => {
                  const e = draft.world.insulators.find((e) => e.id === insulator.id);
                  e!.relative_permittivity = Math.abs(n);
                })
              );
            }}
          />
        </InputGroup>
      </Card.Body>
    </Card.Root>
  );
}
