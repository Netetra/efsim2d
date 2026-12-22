import type { SimulationParam, SimulationResult } from "@lib/api";
import { PolygonLayer } from "deck.gl";

export interface Props {
  param: SimulationParam;
  result: SimulationResult;
}

export function ElectricFieldLayer() {
  return new PolygonLayer({
    id: "electric-field-layer",
    data: [],
  });
}
