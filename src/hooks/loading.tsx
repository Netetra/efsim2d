import { createContext, useContext, useState, type ReactNode } from "react";

export type LoadingContextValue = {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
};

export const LoadingContext = createContext<LoadingContextValue>({ isLoading: false, setIsLoading: (_v) => {} });

type Props = {
  children: ReactNode;
};

export function LoadingProvider({ children }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const value = {
    isLoading,
    setIsLoading
  };
  return (
    <LoadingContext.Provider value={value} >
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const ctx = useContext(LoadingContext);
  return ctx;
}
