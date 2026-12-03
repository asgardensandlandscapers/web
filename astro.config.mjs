import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Replace `site` with the live production domain once DNS is configured.
export default defineConfig({
  site: 'https://asnurserylandscapers.example',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
    }),
  ],
  image: {
    layout: 'constrained',
  },
});
