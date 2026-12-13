import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

/* Brave reports background-clip:text as supported but often paints flat gray. Use CSS fallback. */
if (typeof navigator !== "undefined" && navigator.brave && typeof navigator.brave.isBrave === "function") {
  navigator.brave.isBrave().then((isBrave) => {
    if (isBrave) document.documentElement.classList.add("brave-text-fallback");
  });
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
