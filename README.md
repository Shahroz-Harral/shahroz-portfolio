# MetricDevs — Enterprise AI Solutions & Business Automation

Official agency website for **MetricDevs.com** (`hello@metricdevs.com`).

## Pages & Features

- **Home (`/`)**: Ink + Electric Lime editorial design with dual light/dark mode, rotating headline, AI Control Center, interactive demo, ROI calculator, integrations orbit, FAQ, and featured blog insights.
- **Services (`/services` & `/services/<slug>`)**: Interactive directory of all 9 AI services with prerendered SEO/GEO sub-pages.
- **Blog (`/blog` & `/blog/<slug>`)**: 6 engineering playbooks with category filtering, search, and prerendered article pages.
- **Contact (`/contact`)**: Accessible project inquiry form, direct agency contact (`hello@metricdevs.com`), and embedded Calendly scheduling.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Builds all 4 MPA entry points (`index.html`, `services.html`, `blog.html`, `contact.html`) and prerenders static `/blog/<slug>/index.html` and `/services/<slug>/index.html` pages into `dist/`.

## Hosting & Environment Variables

Configured for both **Cloudflare Pages** (`public/_headers`, `public/_redirects`) and **Vercel** (`vercel.json`).

- `VITE_CALENDLY_URL`: Calendly booking URL (defaults to `https://calendly.com/metricdevs/ai-strategy-architecture-call` in `src/config/site.ts`; override in `.env.local`, Cloudflare Pages **Variables and Secrets**, or Vercel **Environment Variables**)
- `VITE_WEB3FORMS_ACCESS_KEY` or `VITE_CONTACT_FORM_ENDPOINT`: Contact form delivery target for `hello@metricdevs.com`
- `VITE_CF_ANALYTICS_TOKEN` *(optional)*: Cloudflare Web Analytics beacon token
