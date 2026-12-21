import { Button, FileUpload, useFileUpload } from "@chakra-ui/react";
import type { Contour } from "@lib/world";
import { useEffect, useState } from "react";
import { LuFileBox } from "react-icons/lu";
import { to_contour } from "@src/util";
import { toaster } from "../ui/toaster";
import { ContourImportError } from "@src/error";

export interface Props {
  value: Contour | null;
  setValue: (c: Contour | null) => void;
}

export function ImportContourButton({ value, setValue }: Props) {
  const [fileName, setFileName] = useState("");
  const file_upload = useFileUpload({
    accept: "application/json",
    maxFiles: 1,
  });
  useEffect(() => {
    const file_import = async () => {
      const files = file_upload.acceptedFiles;
      const file = files.at(0);
      if (file) {
        setFileName(file.name);
        const content = await file.text();
        const json = JSON.parse(content);
        const contour = to_contour(json);
        if (contour === null) {
          toaster.error({
            title: "形状取り込み失敗",
            description: `${ContourImportError.kind}: ${ContourImportError.msg}`,
          });
          setFileName("");
        }
        setValue(contour);
        file_upload.clearFiles();
      }
    };
    file_import();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file_upload]);
  return (
    <FileUpload.RootProvider value={file_upload}>
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline">
          <LuFileBox /> 形状をインポート
          {value !== null && `（${fileName}）`}
        </Button>
      </FileUpload.Trigger>
    </FileUpload.RootProvider>
  );
}
