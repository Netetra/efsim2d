import { Button, FileUpload } from "@chakra-ui/react"
import { HiUpload } from "react-icons/hi"
// import DxfParser from "dxf-parser"

export function ContourImportButton() {
  return (
    <FileUpload.Root>
      <FileUpload.HiddenInput />
      <FileUpload.Trigger asChild>
        <Button variant="outline" size="sm">
          <HiUpload /> 形状をインポート
        </Button>
      </FileUpload.Trigger>
      <FileUpload.List />
    </FileUpload.Root>
  )
}
