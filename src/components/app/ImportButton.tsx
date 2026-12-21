import { Button, FileUpload, useFileUpload } from "@chakra-ui/react";
import { LuFileInput } from "react-icons/lu";
import { use, useEffect } from "react";
import { ParameterContext, StateContext } from "@src/contexts";
import { parse_param } from "@src/schema";
import { toaster } from "../ui/toaster";
import { ParameterImportError } from "@src/error";

export function ImportButton() {
  const { state } = use(StateContext)!;
  const { setParam } = use(ParameterContext)!;
  const file_upload = useFileUpload({
    accept: "application/json",
    maxFiles: 1,
  });
  useEffect(() => {
    const file_import = async () => {
      const files = file_upload.acceptedFiles;
      const file = files.at(0);
      if (file) {
        const content = await file.text();
        const json = JSON.parse(content);
        try {
          const param = parse_param(json);
          setParam(param);
        } catch {
          toaster.error({
            title: "パラメータ取り込み失敗",
            description: `${ParameterImportError.kind}: ${ParameterImportError.msg}`,
          });
        }
        file_upload.clearFiles();
      }
    };
    file_import();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file_upload]);
  return (
    <FileUpload.RootProvider value={file_upload} flex="0">
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline" disabled={state === "calculating"}>
          <LuFileInput />
          インポート
        </Button>
      </FileUpload.Trigger>
    </FileUpload.RootProvider>
  );
}
