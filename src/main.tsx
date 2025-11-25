import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import "./utils/locales/i18n"; // Import i18n configuration
import { Toaster } from "sonner";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Toaster richColors position="bottom-right" />
      <App />
    </BrowserRouter>
  </StrictMode>
);
