import React from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  createPluginRuntime,
  initializePluginTheme,
  type PluginCtx,
} from "@ensera/plugin-frontend";
import "../index.css";
import App from "./App";

let reactRoot: Root | null = null;
let cleanup: (() => void) | null = null;

function mount(container: HTMLElement, ctx: PluginCtx) {
  cleanup?.();
  cleanup = null;
  initializePluginTheme(ctx.theme);

  container.innerHTML = "";
  const host = document.createElement("div");
  container.appendChild(host);

  const runtime = createPluginRuntime(ctx);

  reactRoot = createRoot(host);
  reactRoot.render(<App ctx={ctx} runtime={runtime} />);

  cleanup = () => {
    try {
      reactRoot?.unmount();
    } finally {
      reactRoot = null;
      container.innerHTML = "";
    }
  };

  return cleanup;
}

function unmount() {
  cleanup?.();
  cleanup = null;
}

export { mount, unmount };
