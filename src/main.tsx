import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@src/App.tsx";
import { Provider } from "@src/components/ui/provider.tsx";
import { ParameterProvider, StateProvider } from "@src/components/app";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider forcedTheme="light" enableSystem={false}>
      <StateProvider>
        <ParameterProvider>
          <App />
        </ParameterProvider>
      </StateProvider>
    </Provider>
  </StrictMode>,
);
