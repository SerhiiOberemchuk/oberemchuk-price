// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Rubik",
        cssVariable: "--font-rubik",
        weights: ["400", "500", "700"],
      },
      {
        name: "Humaroid",
        provider: "local",
        cssVariable: "--font-humaroid",
        variants: [{ src: ["./src/assets/fonts/Humaroid.woff2"] }],
      },
    ],
  },
});
