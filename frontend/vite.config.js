import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const devPort = Number(env.VITE_DEV_PORT) || 5173;
  const apiProxyTarget = env.VITE_API_PROXY_TARGET || "http://localhost:8000";
  const appBase = env.VITE_APP_BASE || "/";

  return {
    base: appBase,
    plugins: [react()],

    server: {
      host: true,
      port: devPort,
      proxy: {
        "/api": apiProxyTarget,
      },
    },
  };
});
