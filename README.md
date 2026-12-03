# A.S. Nursery & Landscapers

Website for **A.S. Nursery & Landscapers** (Kadiam, near Rajahmundry, Andhra Pradesh), serving Andhra Pradesh & Telangana.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Netlify Deployment

Netlify builds Astro automatically using `netlify.toml`:

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: `22`

### Updating Domain for Sitemap & SEO

Before going live on your final domain, update `site` in `astro.config.mjs` and the `Sitemap:` URL in `public/robots.txt`.
