import { createContext } from "react";
import type { Updater } from "use-immer";

export type State = "calculate" | "calculating" | "idle" | "add-material";

export type ContextValue = {
  state: State;
  setState: Updater<State>;
};

export const StateContext = createContext<ContextValue | null>(null);
