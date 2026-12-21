import { StateContext, type State } from "@src/contexts";
import type { ReactNode } from "react";
import { useImmer } from "use-immer";

export interface Props {
  children: ReactNode;
}

export function StateProvider({ children }: Props) {
  const [state, setState] = useImmer<State>("idle");
  const value = { state, setState };
  return <StateContext value={value}>{children}</StateContext>;
}
