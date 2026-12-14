import { Button } from "@chakra-ui/react";
import { useLoading } from "@src/hooks/loading";

export function RunButton() {
  const { isLoading, setIsLoading } = useLoading();
  return (
    <Button
      colorPalette="teal"
      variant="solid"
      disabled={isLoading}
      onClick={() => {
        setIsLoading(true);
      }}
    >計算開始</Button>
  );
}
