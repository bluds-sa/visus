import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { TanStackRouterVite } from "@tanstack/router-vite-plugin";

export default defineConfig({
  plugins: [react(), TanStackRouterVite()],
  resolve: {
    alias: {
      // aponta direto para o código do pacote de tema
      "@visus/theme": path.resolve(__dirname, "../../packages/theme/src"),
    },
    preserveSymlinks: true
  },
  optimizeDeps: {
    // evita que o Vite tente pré-empacotar o pacote
    exclude: ["@visus/theme"]
  },
  ssr: { noExternal: ["@visus/theme"] }
});
