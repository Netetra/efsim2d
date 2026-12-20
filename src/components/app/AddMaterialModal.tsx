import {
  Button,
  Dialog,
  Field,
  FileUpload,
  HStack,
  Input,
  Portal,
  RadioCard,
  useFileUpload,
  VStack,
} from "@chakra-ui/react";
import type { MaterialType, Point } from "@lib/world";
import { use, useEffect, useState } from "react";
import { LuFileBox } from "react-icons/lu";
import { NumericField } from "./NumericField";
import { StateContext } from "@src/contexts";

export function AddMaterialModal() {
  const { state, setState } = use(StateContext)!;
  const [type, setType] = useState<MaterialType>("electrode");
  const [name, setName] = useState<string>("");
  const [position, setPosition] = useState<Point>({ x: 0, y: 0 });
  const [potential, setPotential] = useState(0);
  const [relPerm, setRelPerm] = useState(1);
  const file_upload = useFileUpload({ accept: [".dxf"], maxFiles: 1 });
  useEffect(() => {
    const file_import = async () => {
      const files = file_upload.acceptedFiles;
      const file = files.at(0);
      if (file) {
        file_upload.clearFiles();
      }
    };
    file_import();
  }, [file_upload]);
  return (
    <Dialog.Root
      placement="center"
      motionPreset="slide-in-bottom"
      closeOnInteractOutside={false}
      open={state === "add-material"}
    >
      <Dialog.Trigger asChild></Dialog.Trigger>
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
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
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
                    <Button
                      onClick={() => {
                        setState("idle");
                      }}
                      variant="outline"
                    >
                      キャンセル
                    </Button>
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
