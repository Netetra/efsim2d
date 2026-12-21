import type { SimulationParam } from "@lib/api";
import { ParameterContext } from "@src/contexts";
import type { ReactNode } from "react";
import { useImmer } from "use-immer";

const INIT_PARAM: SimulationParam = {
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

export interface Props {
  children: ReactNode;
}

export function ParameterProvider({ children }: Props) {
  const [param, setParam] = useImmer(INIT_PARAM);
  const value = { param, setParam };
  return <ParameterContext value={value}>{children}</ParameterContext>;
}
