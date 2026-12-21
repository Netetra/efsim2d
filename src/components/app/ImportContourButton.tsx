import { Button } from "@chakra-ui/react";
import type { Contour } from "@lib/world";
import { LuFileBox } from "react-icons/lu";

export interface Props {
  setContour: (c: Contour | null) => void;
}

export function ImportContourButton({ setContour }: Props) {
  return (
    <Button
      variant="outline"
      onClick={() => {
        setContour([
          { x: 1, y: 1 },
          { x: 1, y: -1 },
          { x: -1, y: -1 },
          { x: -1, y: 1 },
          { x: 1, y: 1 },
        ]);
      }}
    >
      <LuFileBox /> 形状をインポート
    </Button>
  );
}
