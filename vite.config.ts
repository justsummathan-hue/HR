import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  root: path.resolve(__dirname),
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Raise the warning threshold and provide manual chunking for large vendor bundles
    chunkSizeWarningLimit: 1200,
    outDir: path.resolve(__dirname, "dist"),
    rollupOptions: {
      input: path.resolve(__dirname, "index.html"),
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor_react';
            if (id.includes('@tanstack') || id.includes('react-router-dom')) return 'vendor_routing';
            if (id.includes('recharts') || id.includes('d3')) return 'vendor_charts';
            if (id.includes('lucide-react') || id.includes('xlsx-js-style') || id.includes('xlsx')) return 'vendor_ui';
            return 'vendor';
          }
        }
      }
    }
  },
}));
