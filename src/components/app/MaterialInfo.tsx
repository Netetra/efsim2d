import { Card, Editable, HStack, Text } from "@chakra-ui/react";
import type { Electrode, Insulator, Material } from "@lib/world";
import { NumericField } from "./NumericField";
import { ParameterContext } from "@src/contexts";
import { use } from "react";
import type { SimulationParam } from "@lib/api";
import type { Draft, WritableNonArrayDraft } from "immer";
import { DeleteMaterialButton } from "./DeleteMaterialButton";

export interface Props {
  material: Material;
}

type DraftElectrode = WritableNonArrayDraft<Electrode>;
type DraftInsulator = WritableNonArrayDraft<Insulator>;
type DraftMaterial = DraftElectrode | DraftInsulator;

export function MaterialInfo({ material }: Props) {
  const { setParam } = use(ParameterContext)!;
  const setElectrode = (cb: (de: DraftElectrode) => void) => {
    setParam((p: Draft<SimulationParam>) => {
      const e = p.world.electrodes.find((e) => e.id === material.id)!;
      cb(e);
    });
  };
  const setInsulator = (cb: (di: DraftInsulator) => void) => {
    setParam((p: Draft<SimulationParam>) => {
      const e = p.world.insulators.find((e) => e.id === material.id)!;
      cb(e);
    });
  };
  const setMaterial = (cb: (d: DraftMaterial) => void) => {
    switch (material.type) {
      case "electrode":
        setElectrode(cb);
        break;
      case "insulator":
        setInsulator(cb);
        break;
    }
  };
  return (
    <Card.Root m="4">
      <Card.Body gap="2" padding="4">
        <Card.Title mt="1">
          <HStack>
            <Editable.Root
              value={material.name}
              onValueChange={(v) => {
                setMaterial((d) => (d.name = v.value));
              }}
              placeholder="物体名"
            >
              <Editable.Preview>
                <Text textStyle="xl">{material.name}</Text>
              </Editable.Preview>
              <Editable.Input />
            </Editable.Root>
            <Text
              px="4"
              textStyle="xs"
              color="gray.400"
              whiteSpace="nowrap"
            >{`id: ${material.id}`}</Text>
            <DeleteMaterialButton material_id={material.id} />
          </HStack>
        </Card.Title>
        <HStack>
          <NumericField
            value={material.position.x}
            onChange={(v) => {
              setMaterial((d) => (d.position.x = v));
            }}
            field_name="X"
            unit="mm"
          />
          <NumericField
            value={material.position.y}
            onChange={(v) => {
              setMaterial((d) => (d.position.y = v));
            }}
            field_name="Y"
            unit="mm"
          />
        </HStack>
        <HStack>
          {material.type === "electrode" && (
            <NumericField
              value={material.potential}
              onChange={(v) => {
                setElectrode((de) => (de.potential = v));
              }}
              field_name="電位"
              unit="V"
            />
          )}
          {material.type === "insulator" && (
            <NumericField
              value={material.relative_permittivity}
              onChange={(v) => {
                setInsulator(
                  (di) => (di.relative_permittivity = Math.max(1, Math.abs(v))),
                );
              }}
              field_name="比誘電率"
            />
          )}
        </HStack>
      </Card.Body>
    </Card.Root>
  );
}
