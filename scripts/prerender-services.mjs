import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const baseUrl = 'https://metricdevs.com';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

async function loadServicesData() {
  const tempOut = resolve(rootDir, '.vite/servicesData.prerender.mjs');
  mkdirSync(dirname(tempOut), { recursive: true });
  await build({
    entryPoints: [resolve(rootDir, 'src/data/servicesData.ts')],
    outfile: tempOut,
    bundle: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const mod = await import(`${pathToFileURL(tempOut).href}?t=${Date.now()}`);
  return mod.SERVICES_LIST;
}

function buildServiceDetailJsonLd(service) {
  const url = `${baseUrl}/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.name,
        description: service.metaDescription,
        url,
        areaServed: 'Worldwide',
        provider: {
          '@type': 'Organization',
          name: 'MetricDevs',
          url: baseUrl,
          email: 'hello@metricdevs.com',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
          { '@type': 'ListItem', position: 3, name: service.name, item: url },
        ],
      },
    ],
  };
}

function renderServiceCrawlerFallback(service) {
  const automates = service.automates.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const steps = service.steps
    .map((st) => `<li><strong>${escapeHtml(st.num)}: ${escapeHtml(st.title)}</strong> — ${escapeHtml(st.desc)}</li>`)
    .join('');
  const faqs = service.faqs
    .map((f) => `<details open><summary>${escapeHtml(f.question)}</summary><p>${escapeHtml(f.answer)}</p></details>`)
    .join('');

  return `<main class="max-w-4xl mx-auto px-4 py-24">
    <article>
      <p><a href="/">Home</a> / <a href="/services">Services</a> / ${escapeHtml(service.name)}</p>
      <h1>${escapeHtml(service.name)}</h1>
      <p>${escapeHtml(service.lead)}</p>
      <section><h2>${escapeHtml(service.overview.title)}</h2><p>${escapeHtml(service.overview.body)}</p></section>
      <section><h2>What we automate</h2><ul>${automates}</ul></section>
      <section><h2>How it works</h2><ul>${steps}</ul></section>
      <section><h2>Frequently asked questions</h2>${faqs}</section>
      <p><a href="/contact#book">Book a Free Call</a> | <a href="/services">All 9 Services</a></p>
    </article>
  </main>`;
}

function injectServiceHtml(templateHtml, service) {
  let html = templateHtml;
  const canonical = `${baseUrl}/services/${service.slug}`;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(service.seoTitle)}</title>`);
  html = html.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapeHtml(service.metaDescription)}">`
  );
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`
  );
  html = html.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${escapeHtml(service.seoTitle)}">`
  );
  html = html.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escapeHtml(service.metaDescription)}">`
  );

  const ldTag = `<script id="dynamic-services-jsonld" type="application/ld+json">${escapeJsonLd(
    buildServiceDetailJsonLd(service)
  )}</script>`;
  if (/<script id="dynamic-services-jsonld"[^>]*>[\s\S]*?<\/script>/.test(html)) {
    html = html.replace(/<script id="dynamic-services-jsonld"[^>]*>[\s\S]*?<\/script>/, ldTag);
  } else {
    html = html.replace('</head>', `  ${ldTag}\n</head>`);
  }
  html = html.replace(
    '<div id="services-page-mount"></div>',
    `<div id="services-page-mount">${renderServiceCrawlerFallback(service)}</div>`
  );
  return html;
}

async function run() {
  const services = await loadServicesData();
  const templateHtml = readFileSync(resolve(distDir, 'services.html'), 'utf-8');

  for (const service of services) {
    const outDir = resolve(distDir, 'services', service.slug);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(resolve(outDir, 'index.html'), injectServiceHtml(templateHtml, service), 'utf-8');
  }

  console.log(`Prerendered ${services.length} /services/<slug>/index.html sub-pages.`);
}

run().catch((err) => {
  console.error('Failed to prerender service pages:', err);
  process.exit(1);
});
