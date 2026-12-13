# MetricDevs — Enterprise AI Solutions & Business Automation

Official agency website for **MetricDevs.com** (`hello@metricdevs.com`).

## Pages & Features

- **Home (`/`)**: Editorial Swiss-grid design with interactive WebGL hero layers (`Aurora`, `GradientWaves`, `DotGrid`, `VaporType`), Business Impact & Industries showcase, Why It Works, Services overview, Insights reader modal, and Aria AI Architecture Advisor.
- **Services (`/services`)**: Comprehensive services catalog, 3-step delivery process, FAQ accordion, and Aria AI Advisor.
- **Contact (`/contact`)**: Accessible project inquiry form, direct agency contact (`hello@metricdevs.com`), and embedded Calendly scheduling.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npx tsc --noEmit && npm run build
```

## Environment Variables (Optional)

- `VITE_CALENDLY_URL`: Custom Calendly booking URL (defaults to `https://calendly.com/metricdevs/30min`)
- `VITE_WEB3FORMS_ACCESS_KEY` or `VITE_CONTACT_FORM_ENDPOINT`: Contact form delivery target for `hello@metricdevs.com`
