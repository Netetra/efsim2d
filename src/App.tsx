import { simulator, type Param } from "@lib/simulator";
import { View } from "./components/app/view";

export default function App() {
  const param: Param = {
    solver_method: "FDM",
    boundary_rule: "dirichlet",
    tolerance: 1e-6,
    max_iterations: 10000,
    world: {
      world_size: { height: 100, width: 100 },
      step: 1,
      electrodes: [
        {
          id: "electrodes0",
          name: "electrode",
          position: { x: -25, y: -25 },
          contour: [
            { x: -5, y: -5 },
            { x: 5, y: -5 },
            { x: 5, y: 5 },
            { x: -5, y: 5 },
            { x: -5, y: -5 },
          ],
          potential: 10
        },
        {
          id: "electrodes1",
          name: "electrode",
          position: { x: 25, y: 25 },
          contour: [
            { x: -5, y: -5 },
            { x: 5, y: -5 },
            { x: 5, y: 5 },
            { x: -5, y: 5 },
            { x: -5, y: -5 },
          ],
          potential: -10
        }
      ],
    }
  };
  const output = simulator(param);
  return <View data={output} grid_enabled={true} padding_ratio={0.8} />;
}
