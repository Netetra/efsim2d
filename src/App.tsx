import { Flex } from "@chakra-ui/react";
import { useEffect, } from "react";
import { simulator } from "@lib/simulator";
import { ViewContainer } from "@src/components/app/view";
import { SideBar } from "@src/components/app/sidebar";
import { useParam } from "@src/hooks/param";
import { useLoading } from "@src/hooks/loading";
import { useResult } from "./hooks/result";

export default function App() {
  const { param } = useParam();
  const { setResult } = useResult();
  const { isLoading, setIsLoading } = useLoading();
  useEffect(() => {
    if (isLoading) {
      const simulation = async () => {
        const output = await simulator(param);
        setResult(output.result);
        setIsLoading(false);
      }
      simulation();
    }
  }, [isLoading]);
  useEffect(() => {
    setResult(null);
  }, [param])
  return (
    <Flex direction="row" height="100dvh" width="100vw">
      <SideBar/>
      <ViewContainer padding_ratio={0.8} />
    </Flex>
  );
}
