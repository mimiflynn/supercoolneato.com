// @ts-check
import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";

/**
 * Article images display at most 800px wide (the content column), as on the
 * old Gatsby site, so the browser isn't sent the 4032px phone originals.
 * Runs before Astro's own image handling, which reads the width from here.
 *
 * @type {NonNullable<import("@astrojs/markdown-satteri").SatteriProcessorOptions["hastPlugins"]>[number]}
 */
const maxImageWidth = {
  name: "max-image-width",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const src = node.properties?.src;
      if (typeof src !== "string" || /^[a-z]+:|^\/\//i.test(src)) return;
      if (!("width" in (node.properties ?? {}))) ctx.setProperty(node, "width", 800);
    },
  },
};

export default defineConfig({
  site: "https://supercoolneato.com",
  trailingSlash: "always",
  build: { format: "directory" },
  image: {
    // Responsive srcset, scaled to fit the content column.
    layout: "constrained",
  },
  markdown: {
    processor: satteri({
      // Keep the article text exactly as written (Gatsby did no quote curling).
      features: { smartPunctuation: false },
      hastPlugins: [maxImageWidth],
    }),
  },
});
