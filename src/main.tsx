import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@src/App.tsx";
import { Provider } from "@src/components/ui/provider.tsx";
import { LoadingProvider } from "@src/hooks/loading.tsx";
import { ParamProvider } from "@src/hooks/param.tsx";
import { ResultProvider } from "@src/hooks/result.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider
      forcedTheme="light"
      enableSystem={false}
    >
      <ParamProvider>
        <ResultProvider>
          <LoadingProvider>
            <App />
          </LoadingProvider>
        </ResultProvider>
      </ParamProvider>
    </Provider>
  </StrictMode>,
);
