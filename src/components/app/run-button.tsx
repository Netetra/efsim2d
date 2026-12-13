import { Button } from "@chakra-ui/react";
import { NO_PARAM, TEST_PARAM } from "@src/config";
import { useLoading } from "@src/hooks/loading";
import { useParam } from "@src/hooks/param";
import { useState } from "react";

export function RunButton() {
  const [flag, setFlag] = useState(true);
  const { setParam } = useParam();
  const { isLoading, setIsLoading } = useLoading();
  return (
    <Button
      colorPalette="teal"
      variant="solid"
      disabled={isLoading}
      onClick={() => {
        setFlag(prev => !prev);
        setParam(flag ? TEST_PARAM : NO_PARAM);
        setIsLoading(true);
      }}
    >計算開始</Button>
  );
}
