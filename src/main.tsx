import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { getRouterBasename } from "./lib/basename";
import { MyhomeProvider } from "./lib/myhome";
import "./styles/site.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={getRouterBasename()}>
      <MyhomeProvider>
        <App />
      </MyhomeProvider>
    </BrowserRouter>
  </StrictMode>,
);
