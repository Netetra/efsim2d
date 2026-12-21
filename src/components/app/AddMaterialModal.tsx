import {
  Button,
  Field,
  For,
  HStack,
  Input,
  RadioCard,
  VStack,
} from "@chakra-ui/react";
import type {
  Contour,
  Electrode,
  Insulator,
  MaterialType,
  Point,
} from "@lib/world";
import { use, useState } from "react";
import { NumericField } from "./NumericField";
import { ParameterContext, StateContext } from "@src/contexts";
import { create_id } from "@src/util";
import { Modal } from "./Modal";
import { ImportContourButton } from "./ImportContourButton";

function create_electrode(
  name: string,
  position: Point,
  contour: Point[],
  potential: number,
): Electrode {
  return {
    type: "electrode",
    id: create_id(),
    name,
    position,
    contour,
    potential,
  };
}

function create_insulator(
  name: string,
  position: Point,
  contour: Point[],
  relative_permittivity: number,
): Insulator {
  return {
    type: "insulator",
    id: create_id(),
    name,
    position,
    contour,
    relative_permittivity,
  };
}

const MATERIAL_TYPES = [
  "electrode",
  "insulator",
] as const satisfies readonly MaterialType[];

const MATERIAL_NAMES: Map<MaterialType, string> = new Map([
  ["electrode", "電極"],
  ["insulator", "誘電体"],
]);

export function AddMaterialModal() {
  const { state, setState } = use(StateContext)!;
  const { setParam } = use(ParameterContext)!;
  const [type, setType] = useState<MaterialType>(MATERIAL_TYPES[0]);
  const [name, setName] = useState<string>("");
  const [position, setPosition] = useState<Point>({ x: 0, y: 0 });
  const [contour, setContour] = useState<Contour | null>(null);
  const [potential, setPotential] = useState(0);
  const [relPerm, setRelPerm] = useState(1);
  const is_addable = name !== "" && contour !== null;
  const reset_state = () => {
    setType(MATERIAL_TYPES[0]);
    setName("");
    setPosition({ x: 0, y: 0 });
    setContour(null);
    setPotential(0);
    setRelPerm(1);
  };
  return (
    <Modal open={state === "add-material"}>
      <VStack>
        <Field.Root required>
          <Field.Label>名前</Field.Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field.Root>
        <Field.Root required>
          <Field.Label>種類</Field.Label>
          <RadioCard.Root
            value={type}
            onValueChange={(v) => {
              if (v.value) {
                setType(v.value as MaterialType);
              }
            }}
            size="sm"
            width="100%"
          >
            <HStack align="stretch">
              <For each={MATERIAL_TYPES}>
                {(mt) => (
                  <RadioCard.Item key={mt} value={mt}>
                    <RadioCard.ItemHiddenInput />
                    <RadioCard.ItemControl>
                      <RadioCard.ItemText>
                        {MATERIAL_NAMES.get(mt)}
                      </RadioCard.ItemText>
                      <RadioCard.ItemIndicator />
                    </RadioCard.ItemControl>
                  </RadioCard.Item>
                )}
              </For>
            </HStack>
          </RadioCard.Root>
        </Field.Root>
        <VStack my="4">
          <Field.Root required>
            <Field.Label>位置</Field.Label>
            <HStack>
              <NumericField
                value={position.x}
                onChange={(v) => {
                  setPosition({ ...position, x: v });
                }}
                field_name="X"
                unit="mm"
              />
              <NumericField
                value={position.y}
                onChange={(v) => {
                  setPosition({ ...position, y: v });
                }}
                field_name="Y"
                unit="mm"
              />
            </HStack>
          </Field.Root>
          <Field.Root required>
            <Field.Label>パラメータ</Field.Label>
            {type === "electrode" && (
              <NumericField
                value={potential}
                onChange={(v) => {
                  setPotential(v);
                }}
                field_name="電位"
                unit="V"
              />
            )}
            {type === "insulator" && (
              <NumericField
                value={relPerm}
                onChange={(v) => {
                  setRelPerm(Math.max(1, Math.abs(v)));
                }}
                field_name="比誘電率"
              />
            )}
          </Field.Root>
        </VStack>
        <Field.Root required>
          <Field.Label>形状</Field.Label>
          <HStack>
            <ImportContourButton value={contour} setValue={setContour} />
          </HStack>
        </Field.Root>
        <HStack width="100%" justify="flex-end">
          <Button
            variant="solid"
            disabled={!is_addable}
            onClick={() => {
              if (contour) {
                if (type === "electrode") {
                  const electrode = create_electrode(
                    name,
                    position,
                    contour,
                    potential,
                  );
                  setParam((d) => {
                    d.world.electrodes.push(electrode);
                    return d;
                  });
                } else if (type === "insulator") {
                  const insulator = create_insulator(
                    name,
                    position,
                    contour,
                    relPerm,
                  );
                  setParam((d) => {
                    d.world.insulators.push(insulator);
                    return d;
                  });
                }
                reset_state();
                setState("idle");
              }
            }}
          >
            追加
          </Button>
          <Button
            onClick={() => {
              reset_state();
              setState("idle");
            }}
            variant="outline"
          >
            キャンセル
          </Button>
        </HStack>
      </VStack>
    </Modal>
  );
}
