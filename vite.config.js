import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Portafolio/",
  build: {
    // GSAP en un archivo propio: se cachea aparte del código del sitio.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/gsap/")) return "gsap";
        }
      }
    }
  }
});
