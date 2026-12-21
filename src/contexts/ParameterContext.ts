import type { SimulationParam } from "@lib/api";
import { createContext } from "react";
import type { Updater } from "use-immer";

export type ContextValue = {
  param: SimulationParam;
  setParam: Updater<SimulationParam>;
};

export const ParameterContext = createContext<ContextValue | null>(null);
