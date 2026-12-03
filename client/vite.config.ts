import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    assetsDir: "static",
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://127.0.0.1:3080",
      "/assets": "http://127.0.0.1:3080",
      "/uploads": "http://127.0.0.1:3080",
    },
  },
});
