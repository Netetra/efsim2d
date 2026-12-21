import {
  Select as ChakraSelect,
  createListCollection,
  For,
  Portal,
} from "@chakra-ui/react";
import { useMemo } from "react";

export interface Props<T extends string> {
  disabled: boolean;
  label?: string;
  defaultValue: Exclude<T, "">;
  values: readonly T[];
  onChange: (v: T) => void;
}

export function Select<T extends string>({
  disabled,
  label,
  defaultValue,
  values,
  onChange,
}: Props<T>) {
  const collection = useMemo(
    () =>
      createListCollection({
        items: values.map((v) => ({ label: v, value: v })),
      }),
    [values],
  );
  return (
    <ChakraSelect.Root
      disabled={disabled}
      defaultValue={[defaultValue]}
      collection={collection}
      onValueChange={(e) => {
        const picked = e.value[0] as T | undefined;
        if (picked !== undefined) {
          onChange(picked);
        }
      }}
    >
      <ChakraSelect.HiddenSelect />
      <ChakraSelect.Label>{label}</ChakraSelect.Label>
      <ChakraSelect.Control>
        <ChakraSelect.Trigger>
          <ChakraSelect.ValueText />
        </ChakraSelect.Trigger>
        <ChakraSelect.IndicatorGroup>
          <ChakraSelect.Indicator />
        </ChakraSelect.IndicatorGroup>
      </ChakraSelect.Control>
      <Portal>
        <ChakraSelect.Positioner>
          <ChakraSelect.Content>
            <For each={values}>
              {(v) => (
                <ChakraSelect.Item item={v} key={v}>
                  {v} <ChakraSelect.ItemIndicator />
                </ChakraSelect.Item>
              )}
            </For>
          </ChakraSelect.Content>
        </ChakraSelect.Positioner>
      </Portal>
    </ChakraSelect.Root>
  );
}
