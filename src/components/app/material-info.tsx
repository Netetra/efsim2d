import { Card, HStack, Input, InputGroup } from "@chakra-ui/react";
import type { Param } from "@lib/simulator";
import { useParam } from "@src/hooks/param";
import { produce, type Draft } from "immer";
import { useEffect, useState } from "react";

interface ElectrodeProps {}

function NumberInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  const [draftText, setDraftText] = useState(String(value));
  useEffect(() => {
    const parsed = Number(draftText);
    if (
      draftText !== "" &&
      draftText !== "-" &&
      draftText !== "." &&
      draftText !== "-." &&
      !Number.isNaN(parsed) &&
      parsed !== value
    ) {
      setDraftText(String(value));
    } else if (draftText === "" && value !== 0) {
      setDraftText(String(value));
    }
  }, [value]);

  return (
    <Input
      value={draftText}
      type="number"
      step="any"
      onChange={(e) => {
        const raw = e.target.value;
        setDraftText(raw);
        if (raw === "" || raw === "-" || raw === "." || raw === "-.") {
          return;
        }
        const n = Number(raw);
        if (Number.isNaN(n) || !Number.isFinite(n)) {
          return;
        }
        onChange(n);
      }}
      onBlur={() => {
        if (draftText === "" || draftText === "-" || draftText === "." || draftText === "-.") {
          setDraftText("0");
          onChange(0);
        } else {
          const n = Number(draftText);
          if (!Number.isNaN(n) && Number.isFinite(n)) {
            setDraftText(String(n));
            onChange(n);
          } else {
            setDraftText(String(value));
          }
        }
      }}
    />
  );
}

export function ElectrodeInfo({}: ElectrodeProps) {
  const { param, setParam } = useParam();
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
