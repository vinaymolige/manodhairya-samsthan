import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const backendTarget = process.env.VITE_BACKEND_URL || "http://127.0.0.1:8080";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": rootDir,
      "next/link": path.join(rootDir, "src/next-shims/link.tsx"),
      "next/navigation": path.join(rootDir, "src/next-shims/navigation.ts")
    }
  },
  define: {
    "process.env": JSON.stringify({})
  },
  server: {
    port: 3000,
    proxy: {
      "/api/v1": {
        target: backendTarget,
        changeOrigin: true,
        configure(proxy) {
          proxy.on("proxyReq", (proxyReq, req) => {
            console.info(`[vite proxy] ${req.method} ${req.url} -> ${backendTarget}${proxyReq.path}`);
          });
          proxy.on("error", (error, req) => {
            console.error(`[vite proxy] ${req.method} ${req.url} failed: ${error.message}`);
          });
        }
      }
    }
  },
  build: {
    outDir: "dist",
    emptyOutDir: true
  }
});

