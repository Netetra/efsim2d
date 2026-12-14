import type { Param } from "@lib/simulator";
import { TEST_PARAM1 } from "@src/config";
import { createContext, useContext, useState, type ReactNode } from "react";

export type ParamContextValue = {
  param: Param;
  setParam: (param: Param) => void;
};

export const ParamContext = createContext<ParamContextValue>({ param: TEST_PARAM1, setParam: (_v) => {} });

type Props = {
  children: ReactNode;
};

export function ParamProvider({ children }: Props) {
  const [param, setParam] = useState(TEST_PARAM1);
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
