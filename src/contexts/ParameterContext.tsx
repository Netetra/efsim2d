import type { Param } from "@lib/api";
import { createContext, type ReactNode } from "react";
import { useImmer, type Updater } from "use-immer";

export const INIT_PARAM: Param = {
  solver_method: "FDM",
  boundary_rule: "dirichlet",
  tolerance: 1e-3,
  max_iterations: 1000000,
  omega_sor: 1.85,
  step: 0.1,
  world: {
    height: 100,
    width: 100,
    environment: {
      relative_permittivity: 1,
    },
    electrodes: [],
    insulators: [],
  },
};

export type ContextValue = {
  param: Param;
  setParam: Updater<Param>;
};

export const ParameterContext = createContext<ContextValue | null>(null);

export interface Props {
  children: ReactNode;
}

export function ParameterProvider({ children }: Props) {
  const [param, setParam] = useImmer(INIT_PARAM);
  const value: ContextValue = { param, setParam };
  return <ParameterContext value={value}>{children}</ParameterContext>;
}
