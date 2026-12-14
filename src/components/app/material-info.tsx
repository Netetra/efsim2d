import { Card, HStack, InputGroup } from "@chakra-ui/react";
import { produce, type Draft } from "immer";
import type { Param } from "@lib/simulator";
import { NumberInput } from "@src/components/app";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";

interface ElectrodeProps {}

export function ElectrodeInfo({}: ElectrodeProps) {
  const { param, setParam } = useParam();
  const { isLoading } = useLoading();
  return (
    <>
      {param.world.electrodes.map((electrode, index) => (
        <Card.Root key={electrode.id ?? index} m="4">
          <Card.Body gap="2" padding="4">
            <Card.Title mt="1">{electrode.name}</Card.Title>
            <HStack>
              <InputGroup startAddon="X" endAddon="mm">
                <NumberInput
                  value={param.world.electrodes[index].position.x}
                  disabled={isLoading}
                  onChange={(n) => {
                    setParam(
                      produce(param, (draft: Draft<Param>) => {
                        draft.world.electrodes[index].position.x = n;
                      })
                    );
                  }}
                />
              </InputGroup>
              <InputGroup startAddon="Y" endAddon="mm">
                <NumberInput
                  disabled={isLoading}
                  value={param.world.electrodes[index].position.y}
                  onChange={(n) => {
                    setParam(
                      produce(param, (draft: Draft<Param>) => {
                        draft.world.electrodes[index].position.y = n;
                      })
                    );
                  }}
                />
              </InputGroup>
            </HStack>
            <InputGroup startAddon="Potential" endAddon="V">
              <NumberInput
                disabled={isLoading}
                value={param.world.electrodes[index].potential}
                onChange={(n) => {
                  setParam(
                    produce(param, (draft: Draft<Param>) => {
                      draft.world.electrodes[index].potential = n;
                    })
                  );
                }}
              />
            </InputGroup>
          </Card.Body>
        </Card.Root>
      ))}
    </>
  );
}
