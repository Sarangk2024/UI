// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   css: {
//     postcss: './postcss.config.js',
//   },
// })


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: "./postcss.config.js",
  },

  // 🔥 FORCE ENV VARIABLE INTO CLIENT
  define: {
    "import.meta.env.VITE_OPENWEATHER_API_KEY": JSON.stringify(
      "0a9ccbdf322180edf467bff561d3ac3e"
    ),
  },
});
