import { Flex } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { simulator, type Result } from "@lib/simulator";
import { ViewContainer } from "@src/components/app/view";
import { SideBar } from "@src/components/app/sidebar";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";

export default function App() {
  const { param } = useParam();
  const { isLoading, setIsLoading } = useLoading();
  const [result, setResult] = useState<Result | null>(null);
  useEffect(() => {
    if (isLoading) {
      const simulation = async () => {
        const output = await simulator(param);
        // await new Promise((resolve) => setTimeout(resolve, 3000));
        setResult(output.result);
        setIsLoading(false);
      }
      simulation();
    }
  }, [isLoading]);
  return (
    <Flex direction="row" height="100dvh" width="100vw">
      <SideBar/>
      <ViewContainer data={{ param, result }} padding_ratio={0.8} />
    </Flex>
  );
}
