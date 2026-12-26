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

async function loadBlogPosts() {
  const tempOut = resolve(rootDir, '.vite/blogPosts.prerender.mjs');
  mkdirSync(dirname(tempOut), { recursive: true });
  await build({
    entryPoints: [resolve(rootDir, 'src/data/blogPosts.ts')],
    outfile: tempOut,
    bundle: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const mod = await import(`${pathToFileURL(tempOut).href}?t=${Date.now()}`);
  return mod.BLOG_POSTS;
}

function buildBlogIndexJsonLd(posts) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'MetricDevs',
        url: baseUrl,
        logo: `${baseUrl}/favicon.png`,
        email: 'hello@metricdevs.com',
      },
      {
        '@type': 'Blog',
        name: 'MetricDevs AI Automation & Engineering Blog',
        description:
          'Engineering playbooks on AI receptionists, WhatsApp and Instagram chatbots, automated invoice & finance ops, plain-English dashboards, and production AI security.',
        url: `${baseUrl}/blog`,
        publisher: {
          '@type': 'Organization',
          name: 'MetricDevs',
          url: baseUrl,
        },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${baseUrl}/blog/${post.slug}`,
          datePublished: post.publishedAt,
          description: post.metaDescription,
        })),
      },
    ],
  };
}

function buildArticleJsonLd(post) {
  const url = `${baseUrl}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
        image: `${baseUrl}${post.coverImage}`,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        keywords: post.targetKeywords.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        author: {
          '@type': 'Organization',
          name: post.author,
          url: baseUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: 'MetricDevs',
          url: baseUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${baseUrl}/favicon.png`,
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((faq) => ({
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
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

function renderIndexCrawlerFallback(posts) {
  const items = posts
    .map(
      (p) => `
      <article>
        <h2><a href="/blog/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a></h2>
        <p>${escapeHtml(p.publishedDisplay)} · ${escapeHtml(p.readTime)} · ${escapeHtml(p.category)}</p>
        <p>${escapeHtml(p.excerpt)}</p>
      </article>`
    )
    .join('\n');

  return `<main class="max-w-4xl mx-auto px-4 py-24">
    <h1>AI automation, explained and engineered.</h1>
    <p>Engineering playbooks from MetricDevs on AI voice agents, Meta chatbots, financial automation, business dashboards, and production AI architecture.</p>
    ${items}
  </main>`;
}

function renderArticleCrawlerFallback(post) {
  const sectionsHtml = post.sections
    .map((sec) => {
      const paras = sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n');
      const bullets = sec.bullets?.length
        ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      return `<section><h2>${escapeHtml(sec.heading)}</h2>${paras}${bullets}</section>`;
    })
    .join('\n');

  const takeawaysHtml = post.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join('');
  const faqsHtml = post.faqs
    .map(
      (f) =>
        `<details open><summary>${escapeHtml(f.question)}</summary><p>${escapeHtml(f.answer)}</p></details>`
    )
    .join('\n');

  return `<main class="max-w-4xl mx-auto px-4 py-24">
    <article>
      <p>${escapeHtml(post.category)} · ${escapeHtml(post.publishedDisplay)} · ${escapeHtml(post.readTime)}</p>
      <h1>${escapeHtml(post.title)}</h1>
      <p><strong>Summary:</strong> ${escapeHtml(post.summaryAnswer)}</p>
      ${sectionsHtml}
      <section><h2>Key Architectural Takeaways</h2><ul>${takeawaysHtml}</ul></section>
      <section><h2>Frequently Asked Questions</h2>${faqsHtml}</section>
      <p><a href="/services">Explore MetricDevs Services</a> | <a href="/contact">Book a Strategy Call</a> | <a href="/blog">All Articles</a></p>
    </article>
  </main>`;
}

function injectHeadAndBody(templateHtml, { title, description, canonical, ogType, ogImage, jsonLd, mountHtml }) {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapeHtml(description)}">`
  );
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`
  );
  html = html.replace(
    /<meta property="og:type"[^>]*>/,
    `<meta property="og:type" content="${escapeHtml(ogType)}">`
  );
  html = html.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${escapeHtml(title)}">`
  );
  html = html.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${escapeHtml(description)}">`
  );
  if (ogImage) {
    html = html.replace(
      /<meta property="og:image"[^>]*>/,
      `<meta property="og:image" content="${escapeHtml(ogImage)}">`
    );
  }

  const ldTag = `  <script id="dynamic-blog-jsonld" type="application/ld+json">${escapeJsonLd(jsonLd)}</script>\n</head>`;
  html = html.replace('</head>', ldTag);
  html = html.replace(
    '<div id="blog-page-mount"></div>',
    `<div id="blog-page-mount">${mountHtml}</div>`
  );
  return html;
}

async function run() {
  const posts = await loadBlogPosts();
  const blogTemplatePath = resolve(distDir, 'blog.html');
  const templateHtml = readFileSync(blogTemplatePath, 'utf-8');

  // 1. Enrich dist/blog.html
  const indexHtml = injectHeadAndBody(templateHtml, {
    title: 'AI Automation Blog & Playbooks | MetricDevs.com',
    description:
      'Practical guides from MetricDevs on AI receptionists, WhatsApp and Instagram chatbots, automated invoicing, business dashboards, and production AI security.',
    canonical: `${baseUrl}/blog`,
    ogType: 'website',
    ogImage: `${baseUrl}/blog-images/voice-ai-cover.webp`,
    jsonLd: buildBlogIndexJsonLd(posts),
    mountHtml: renderIndexCrawlerFallback(posts),
  });
  writeFileSync(blogTemplatePath, indexHtml, 'utf-8');

  // 2. Emit dist/blog/<slug>/index.html for all posts
  for (const post of posts) {
    const outDir = resolve(distDir, 'blog', post.slug);
    mkdirSync(outDir, { recursive: true });
    const articleHtml = injectHeadAndBody(templateHtml, {
      title: post.seoTitle,
      description: post.metaDescription,
      canonical: `${baseUrl}/blog/${post.slug}`,
      ogType: 'article',
      ogImage: `${baseUrl}${post.coverImage}`,
      jsonLd: buildArticleJsonLd(post),
      mountHtml: renderArticleCrawlerFallback(post),
    });
    writeFileSync(resolve(outDir, 'index.html'), articleHtml, 'utf-8');
  }

  console.log(`Prerendered /blog and ${posts.length} /blog/<slug>/index.html pages.`);
}

run().catch((err) => {
  console.error('Failed to prerender blog pages:', err);
  process.exit(1);
});
