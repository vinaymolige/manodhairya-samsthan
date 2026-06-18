import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@/app/globals.css";
import { AccessibilityProvider } from "@/components/providers";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <AccessibilityProvider>
      <App />
    </AccessibilityProvider>
  </React.StrictMode>
);

