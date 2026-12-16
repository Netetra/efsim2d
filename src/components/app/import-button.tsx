import { Button, FileUpload, useFileUpload } from "@chakra-ui/react";
import { LuFileInput } from "react-icons/lu";
import { useEffect } from "react";
import { ParamSchema } from "@src/schema";
import { useLoading } from "@src/hooks/loading";
import { useParam } from "@src/hooks/param";


export function ImportButton() {
  const { isLoading } = useLoading();
  const { setParam } = useParam();
  const file_upload = useFileUpload({
    accept: "application/json",
    maxFiles: 1,
  })
  useEffect(() => {
    const file_import = async () => {
      const files = file_upload.acceptedFiles;
      const file = files.at(0);
      if (file) {
        const content = await file.text()
        const json = JSON.parse(content);
        const result = ParamSchema.safeParse(json);
        if (result.success) {
          setParam(result.data);
          file_upload.clearFiles();
        }
      }
    }
    file_import();
  }, [file_upload])
  return (
    <FileUpload.RootProvider value={file_upload} flex="0">
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline" disabled={isLoading}>
          <LuFileInput />
          インポート
        </Button>
      </FileUpload.Trigger>
    </FileUpload.RootProvider>
  );
}
