import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { Provider } from "@src/components/ui/provider.tsx";
import { LoadingProvider } from "./hooks/loading.tsx";
import { ParamProvider } from "./hooks/param.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider
      forcedTheme="light"
      enableSystem={false}
    >
      <ParamProvider>
        <LoadingProvider>
          <App />
        </LoadingProvider>
      </ParamProvider>
    </Provider>
  </StrictMode>,
);
