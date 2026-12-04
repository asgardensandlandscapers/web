import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Live Netlify site URL (update if you connect a custom domain later).
export default defineConfig({
  site: 'https://asnurseryandlandscapers.netlify.app',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      serialize(item) {
        if (item.url === 'https://asnurseryandlandscapers.netlify.app/') {
          return { ...item, changefreq: 'weekly', priority: 1.0 };
        }
        if (item.url.includes('/services/')) {
          return { ...item, changefreq: 'monthly', priority: 0.9 };
        }
        return { ...item, changefreq: 'monthly', priority: 0.8 };
      },
    }),
  ],
  image: {
    layout: 'constrained',
  },
});
