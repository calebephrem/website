// @ts-check

import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import { defineConfig, fontProviders } from "astro/config";
import { sitedata } from "./src/consts";

// https://astro.build/config
export default defineConfig({
  site: sitedata.url,
  integrations: [
    sitemap(),
    expressiveCode({
      themes: ["github-light"],
      styleOverrides: {
        codeFontFamily: "var(--font-code), monospace",
        frames: {
          shadowColor: "transparent",
        },
      },
      defaultProps: {
        wrap: true,
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    // shikiConfig: {
    //   theme: "github-light",
    // },

    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            clobberPrefix: "",
          },
        },
      },
    }),
  },

  fonts: [
    {
      provider: fontProviders.google(),
      name: "Spectral",
      cssVariable: "--font-sans",
      fallbacks: ["sans-serif"],
      display: "swap",
    },

    {
      provider: fontProviders.google(),
      name: "Fraunces",
      cssVariable: "--font-display",
      fallbacks: ["sans-serif"],
      weights: ["300"],
      display: "swap",
    },

    {
      provider: fontProviders.google(),
      name: "Fira Code",
      cssVariable: "--font-code",
      fallbacks: ["monospace"],
      display: "swap",
    },
  ],
});
