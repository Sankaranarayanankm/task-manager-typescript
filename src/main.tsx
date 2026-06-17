import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import TastContextProvider from "./context/TastContextProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TastContextProvider>
      <App />
    </TastContextProvider>
  </StrictMode>,
);
