import { Button, DownloadTrigger, Menu, Portal } from "@chakra-ui/react";
import { ParameterContext, StateContext } from "@src/contexts";
import { use } from "react";
import { LuFileOutput } from "react-icons/lu";

export function ExportButton() {
  const { state } = use(StateContext)!;
  const { param } = use(ParameterContext)!;
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" disabled={state === "calculating"}>
          <LuFileOutput />
          エクスポート
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item asChild key="param" value="param">
              <DownloadTrigger
                fileName="parameter.json"
                mimeType="application/json"
                data={JSON.stringify(param, null, 2)}
              >
                パラメータ
              </DownloadTrigger>
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
