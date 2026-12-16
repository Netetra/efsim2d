import { Button, Dialog, Field, HStack, Input, InputGroup, Portal, RadioCard, VStack } from "@chakra-ui/react";
import { LuFileBox } from "react-icons/lu";
import { NumberInput } from "./number-input";
import { useLoading } from "@src/hooks/loading";

export function AddMaterial() {
  const { isLoading } = useLoading();
  return (
    <Dialog.Root
      placement="center"
      motionPreset="slide-in-bottom"
      closeOnInteractOutside={false}
    >
      <Dialog.Trigger asChild>
        <Button disabled={isLoading}><LuFileBox />物体を追加</Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>物体を追加</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <VStack>
                <Field.Root required>
                  <Field.Label>
                    名前
                  </Field.Label>
                  <Input />
                </Field.Root>
                <RadioCard.Root defaultValue="electrode" size="sm" width="100%">
                  <HStack align="stretch">
                    <RadioCard.Item key="electrode" value="electrode">
                      <RadioCard.ItemHiddenInput />
                      <RadioCard.ItemControl>
                        <RadioCard.ItemText>電極</RadioCard.ItemText>
                        <RadioCard.ItemIndicator />
                      </RadioCard.ItemControl>
                    </RadioCard.Item>
                    <RadioCard.Item key="insulator" value="insulator">
                      <RadioCard.ItemHiddenInput />
                      <RadioCard.ItemControl>
                        <RadioCard.ItemText>誘電体</RadioCard.ItemText>
                        <RadioCard.ItemIndicator />
                      </RadioCard.ItemControl>
                    </RadioCard.Item>
                  </HStack>
                </RadioCard.Root>
                <VStack my="4">
                  <HStack>
                    <InputGroup startAddon="X" endAddon="mm">
                      <NumberInput
                        value={0}
                        disabled={false}
                        onChange={() => { }}
                      />
                    </InputGroup>
                    <InputGroup startAddon="Y" endAddon="mm">
                      <NumberInput
                        value={0}
                        disabled={false}
                        onChange={() => { }}
                      />
                    </InputGroup>
                  </HStack>
                  <InputGroup startAddon="Potential" endAddon="V">
                    <NumberInput
                      value={0}
                      disabled={false}
                      onChange={() => {}}
                    />
                  </InputGroup>
                </VStack>
                <HStack width="100%" justify="flex-end">
                  <Button variant="solid">追加</Button>
                  <Dialog.ActionTrigger asChild>
                    <Button variant="outline">キャンセル</Button>
                  </Dialog.ActionTrigger>
                </HStack>
              </VStack>
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
