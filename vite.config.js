import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig(({ command }) => ({
  // Vite's local dev server is rooted for Playwright; production assets retain
  // the GitHub Pages repository subpath.
  base: command === "serve" ? "/" : "/lanevant-systems/",
  build: {
    rollupOptions: {
      input: {
        main: page("./index.html"),
        securityPosture: page("./security-posture/index.html"),
        aiSystemsSecurity: page("./ai-systems-security/index.html"),
        cyberResilience: page("./cyber-resilience/index.html"),
      },
    },
  },
}));
