import { fdm_solver, type Param } from "@lib/simulator";
import { View } from "./components/app/view";

export default function App() {
  const param: Param = {
    world_size: { height: 100, width: 100 },
    step: 1
  };
  const result = fdm_solver(param);
  return (
    <View result={result} padding_ratio={0.8} />
  );
}
