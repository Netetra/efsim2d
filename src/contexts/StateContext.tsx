import { createContext, type ReactNode } from "react";
import { useImmer, type Updater } from "use-immer";

export type State = "calculate" | "calculating" | "idle" | "add-material";

export type ContextValue = {
  state: State;
  setState: Updater<State>;
};

export const StateContext = createContext<ContextValue | null>(null);

export interface Props {
  children: ReactNode;
}

export function StateProvider({ children }: Props) {
  const [state, setState] = useImmer<State>("idle");
  const value: ContextValue = { state, setState };
  return <StateContext value={value}>{children}</StateContext>;
}
