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
      {param.world.electrodes.map((electrode) => (
        <Card.Root key={electrode.id} m="4">
          <Card.Body gap="2" padding="4">
            <Card.Title mt="1">{electrode.name}</Card.Title>
            <HStack>
              <InputGroup startAddon="X" endAddon="mm">
                <NumberInput
                  value={electrode.position.x}
                  disabled={isLoading}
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
                  disabled={isLoading}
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
                disabled={isLoading}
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
      ))}
    </>
  );
}
