import type { Result } from "@lib/simulator";
import { createContext, useContext, useState, type ReactNode } from "react";

export type ResultContextValue = {
  result: Result | null;
  setResult: (result: Result | null) => void;
};

export const ResultContext = createContext<ResultContextValue>({ result: null, setResult: (_v) => {} });

type Props = {
  children: ReactNode;
};

export function ResultProvider({ children }: Props) {
  const [result, setResult] = useState<Result | null>(null);
  const value = { result, setResult };
  return (
    <ResultContext.Provider value={value} >
      {children}
    </ResultContext.Provider>
  );
}

export function useResult() {
  const ctx = useContext(ResultContext);
  return ctx;
}
