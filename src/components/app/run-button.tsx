import { Button } from "@chakra-ui/react";
import { useLoading } from "@src/hooks/loading";
import { LuChartScatter } from "react-icons/lu";

export function RunButton() {
  const { isLoading, setIsLoading } = useLoading();
  return (
    <Button
      colorPalette="teal"
      variant="solid"
      disabled={isLoading}
      flex="1"
      onClick={() => {
        setIsLoading(true);
      }}
    ><LuChartScatter/>計算開始</Button>
  );
}
