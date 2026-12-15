import { Button, DownloadTrigger, Menu, Portal } from "@chakra-ui/react";
import { LuFileOutput } from "react-icons/lu";
import { useParam } from "@src/hooks/param";
import { useResult } from "@src/hooks/result";
import { useLoading } from "@src/hooks/loading";

export function ExportButton() {
  const { param } = useParam();
  const { result } = useResult();
  const { isLoading } = useLoading();
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm">
          <LuFileOutput />
          エクスポート
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item asChild key="param" value="param" disabled={isLoading}>
              <DownloadTrigger
                fileName="parameter.json"
                mimeType="application/json"
                data={JSON.stringify(param, null, 2)}
              >パラメータ</DownloadTrigger>
            </Menu.Item>
            <Menu.Item asChild key="result" value="result" disabled={result === null || isLoading}>
              <DownloadTrigger
                fileName="result.json"
                mimeType="application/json"
                data={JSON.stringify(result, null, 2)}
              >計算結果</DownloadTrigger>
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
