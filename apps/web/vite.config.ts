import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3001",
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, "/");
          if (!normalizedId.includes("/node_modules/")) return;
          if (normalizedId.includes("/node_modules/@supabase/")) return "supabase";
          if (
            /\/node_modules\/(framer-motion|motion-dom|motion-utils|popmotion|style-value-types)\//.test(
              normalizedId,
            )
          ) {
            return "motion";
          }
          if (
            /\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(normalizedId)
          ) {
            return "react-vendor";
          }
          if (normalizedId.includes("/node_modules/lucide-react/")) return "icons";
          if (normalizedId.includes("/node_modules/@tanstack/")) return "query";
        },
      },
    },
  },
});
