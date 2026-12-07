import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import { LensProvider } from "./lens/LensProvider";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LensProvider>
      <App />
    </LensProvider>
    <Analytics />
  </React.StrictMode>
);
