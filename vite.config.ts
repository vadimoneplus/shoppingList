import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA, type ManifestOptions } from "vite-plugin-pwa";

const manifest:Partial<ManifestOptions> | false = {
  theme_color: "#8936FF",
  background_color: "#2EC6FE",
  icons: [
    {
      purpose: "maskable",
      sizes: "512x512",
      src: "icon512_maskable.png",
      type: "image/png",
    },
    {
      purpose: "any",
      sizes: "512x512",
      src: "icon512_rounded.png",
      type: "image/png",
    },
  ],
  screenshots: [
    {
      src: "screenshots/desktop.png",
      sizes: "3456x1980",
      type: "image/png",
      form_factor: "wide",
    },
    {
      src: "mobile.png",
      sizes: "645x1390",
      type: "image/png",
      form_factor: "narrow",
    },
  ],
  orientation: "any",
  display: "standalone",
  lang: "ru",
  name: "Список покупок",
  short_name: "PWA_Shopping_List",
  start_url: "/",
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,jpg,jpeg,woff2}"],
      },
      manifest: manifest,
      // manifest: {
      //   name: 'Todo PWA',
      //   short_name: 'Todo',
      //   description: 'A simple todo list application',
      //   theme_color: '#ffffff',
      //   icons: [
      //     {
      //       src: 'pwa-192x192.png',
      //       sizes: '192x192',
      //       type: 'image/png',
      //     },
      //     {
      //       src: 'pwa-512x512.png',
      //       sizes: '512x512',
      //       type: 'image/png',
      //     },
      //     {
      //       src: 'pwa-512x512.png',
      //       sizes: '512x512',
      //       type: 'image/png',
      //       purpose: 'any maskable',
      //     },
      //   ],
      // },
    }),
  ],
  server: {
    host: "0.0.0.0",
  },
});
