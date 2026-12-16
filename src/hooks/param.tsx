import type { Param } from "@lib/simulator";
import { INIT_PARAM } from "@src/config";
import { createContext, useContext, useState, type ReactNode } from "react";

export type ParamContextValue = {
  param: Param;
  setParam: (param: Param) => void;
};

export const ParamContext = createContext<ParamContextValue>({ param: INIT_PARAM, setParam: (_v) => {} });

type Props = {
  children: ReactNode;
};

export function ParamProvider({ children }: Props) {
  const [param, setParam] = useState(INIT_PARAM);
  const value = { param, setParam };
  return (
    <ParamContext.Provider value={value} >
      {children}
    </ParamContext.Provider>
  );
}

export function useParam() {
  const ctx = useContext(ParamContext);
  return ctx;
}
