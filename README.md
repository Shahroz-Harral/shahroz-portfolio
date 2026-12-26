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

To test the MetrikAI chatbot backend (`/api/chat`) locally with Cloudflare Pages Functions:

1. Create a `.dev.vars` file at the project root (gitignored) with `GROQ_API_KEY=...` and `WEB3FORMS_ACCESS_KEY=...`.
2. Build once with `npm run build`.
3. Run `npx wrangler pages dev dist --compatibility-date=2025-01-01`.

## Production Build

```bash
npm run build
```

Generates `functions/_generated/siteKnowledge.ts` from `public/llms.txt`, `src/data/servicesData.ts`, and `src/data/blogPosts.ts`, builds all 4 MPA entry points (`index.html`, `services.html`, `blog.html`, `contact.html`), and prerenders static `/blog/<slug>/index.html` and `/services/<slug>/index.html` pages into `dist/`.

## Hosting & Environment Variables

Configured for **Cloudflare Pages** (`public/_headers`, `public/_redirects`, `functions/api/chat.ts`) and also includes `vercel.json`.

### Public Build-Time Variables (`VITE_*`)
- `VITE_CALENDLY_URL`: Calendly booking URL (defaults to `https://calendly.com/metricdevs/ai-strategy-architecture-call` in `src/config/site.ts`)
- `VITE_WHATSAPP_NUMBER` / `VITE_WHATSAPP_DISPLAY`: Direct WhatsApp contact number (change here or in `src/config/site.ts` when switching numbers)
- `VITE_WEB3FORMS_ACCESS_KEY` or `VITE_CONTACT_FORM_ENDPOINT`: Contact form delivery target for `hello@metricdevs.com`
- `VITE_CF_ANALYTICS_TOKEN` *(optional)*: Cloudflare Web Analytics beacon token

### Cloudflare Pages Function Secrets (MetrikAI Chatbot — NEVER prefix with `VITE_`)
Set under **Cloudflare Pages → Settings → Variables and Secrets** (encrypted):
- `GROQ_API_KEY` *(required)*: Groq API key for streaming responses via `@ai-sdk/groq`
- `GROQ_MODEL` *(optional)*: Defaults to `openai/gpt-oss-120b`
- `WEB3FORMS_ACCESS_KEY` *(or `CONTACT_FORM_ENDPOINT`)*: Lets MetrikAI's `submitProjectLead` tool forward qualified leads to `hello@metricdevs.com`
- `CHAT_ALLOWED_ORIGINS` *(optional)*: Comma-separated list of additional allowed origins
- `WHATSAPP_NUMBER` *(optional)*: Overrides the WhatsApp number returned by MetrikAI's tool cards

> **Note on global rate limiting:** `functions/api/chat.ts` enforces per-isolate IP rate limiting (15 req/min, 60 req/hr), Origin validation, payload size caps, and message limits. For strict multi-region edge enforcement, add a Cloudflare Dashboard **Security → WAF → Rate limiting rule** on `/api/chat` (e.g., 20 requests per minute per IP).
