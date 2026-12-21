import { Button, FileUpload, useFileUpload } from "@chakra-ui/react";
import { LuFileInput } from "react-icons/lu";
import { use, useEffect } from "react";
import { ParameterContext } from "@src/contexts";
import { parse_param } from "@src/schema";

export function ImportButton() {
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
        const param = parse_param(json);
        setParam(param);
        file_upload.clearFiles();
      }
    };
    file_import();
  }, [file_upload]);
  return (
    <FileUpload.RootProvider value={file_upload} flex="0">
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline" disabled={false}>
          <LuFileInput />
          インポート
        </Button>
      </FileUpload.Trigger>
    </FileUpload.RootProvider>
  );
}
