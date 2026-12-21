import { Button, FileUpload, useFileUpload } from "@chakra-ui/react";
import type { Contour } from "@lib/world";
import { useEffect } from "react";
import { LuFileBox } from "react-icons/lu";
import { to_contour } from "@src/util";

export interface Props {
  value: Contour | null;
  setValue: (c: Contour | null) => void;
}

export function ImportContourButton({ setValue }: Props) {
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
        const contour = to_contour(json);
        setValue(contour);
        file_upload.clearFiles();
      }
    };
    file_import();
  }, [file_upload]);
  return (
    <FileUpload.RootProvider value={file_upload}>
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline">
          <LuFileBox /> 形状をインポート
        </Button>
      </FileUpload.Trigger>
    </FileUpload.RootProvider>
  );
}
