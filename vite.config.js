import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Portafolio/",
  build: {
    // three.js, R3F y GSAP en archivos propios: se descargan en paralelo y se cachean aparte del código del sitio.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three/")) return "three";
          if (id.includes("node_modules/@react-three/")) return "r3f";
          if (id.includes("node_modules/gsap/")) return "gsap";
        }
      }
    }
  }
});
