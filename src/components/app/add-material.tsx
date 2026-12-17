import { Button, Dialog, Field, FileUpload, HStack, Input, InputGroup, Portal, RadioCard, useFileUpload, VStack } from "@chakra-ui/react";
import { LuFileBox } from "react-icons/lu";
import { NumberInput } from "./number-input";
import { useLoading } from "@src/hooks/loading";
import { useEffect, useState } from "react";
import type { Contour, Point } from "@lib/world";
import DxfParser from "dxf-parser";

export function AddMaterial() {
  const { isLoading } = useLoading();
  const [name, setName] = useState<string>("");
  const [position, setPosition] = useState<Point>({ x: 0, y: 0 });
  const [contour, setContour] = useState<Contour | null>(null);
  const [potential, setPotential] = useState(0);
  const [relPerm, setRelPerm] = useState(1);
  const file_upload = useFileUpload({ accept: [".dxf"], maxFiles: 1 })
  useEffect(() => {
    const file_import = async () => {
      const files = file_upload.acceptedFiles;
      const file = files.at(0);
      if (file) {
        const content = await file.text();
        const parser = new DxfParser();
        const dxf = parser.parse(content);
        if (dxf) {
          console.log(dxf);
        }
        file_upload.clearFiles();
      }
    }
    file_import();
  }, [file_upload])
  // const is_possible_add = name !== "" && !contour;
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
                  <Field.Label>名前</Field.Label>
                  <Input value={name} onChange={e => setName(e.target.value)} />
                </Field.Root>
                <Field.Root required>
                  <Field.Label>種類</Field.Label>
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
                </Field.Root>
                <VStack my="4">
                  <Field.Root required>
                    <Field.Label>位置</Field.Label>
                    <HStack>
                      <InputGroup startAddon="X" endAddon="mm">
                        <NumberInput
                          value={position.x}
                          onChange={d => setPosition({ ...position, x: d })}
                        />
                      </InputGroup>
                      <InputGroup startAddon="Y" endAddon="mm">
                        <NumberInput
                          value={position.y}
                          onChange={d => setPosition({ ...position, y: d })}
                        />
                      </InputGroup>
                    </HStack>
                  </Field.Root>
                  <Field.Root required>
                    <Field.Label>パラメータ</Field.Label>
                    <InputGroup startAddon="Potential" endAddon="V">
                      <NumberInput
                        value={potential}
                        onChange={d => setPotential(d)}
                      />
                    </InputGroup>
                  </Field.Root>
                </VStack>
                <Field.Root required>
                  <Field.Label>形状</Field.Label>
                  <HStack>
                    <FileUpload.RootProvider value={file_upload}>
                      <FileUpload.HiddenInput />
                      <FileUpload.Trigger asChild>
                        <Button variant="outline">
                          <LuFileBox /> 形状をインポート
                        </Button>
                      </FileUpload.Trigger>
                    </FileUpload.RootProvider>
                  </HStack>
                </Field.Root>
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
