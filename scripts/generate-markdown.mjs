import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = resolve(rootDir, 'dist');
const mdDir = resolve(distDir, 'markdown');
const baseUrl = 'https://metricdevs.com';

const CONTACT_BLOCK = [
  '## Contact MetricDevs',
  '- Website: https://metricdevs.com',
  '- Email: hello@metricdevs.com',
  '- WhatsApp: https://wa.me/923349791008 (+92 334 9791008)',
  '- Book a 30-minute strategy call: https://calendly.com/metricdevs/ai-strategy-architecture-call',
  '- Contact page: https://metricdevs.com/contact',
].join('\n');

async function loadTsModule(relPath, tempName) {
  const tempOut = resolve(rootDir, `.vite/${tempName}.mjs`);
  mkdirSync(dirname(tempOut), { recursive: true });
  await build({
    entryPoints: [resolve(rootDir, relPath)],
    outfile: tempOut,
    bundle: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  return import(`${pathToFileURL(tempOut).href}?t=${Date.now()}`);
}

function writeMd(relPath, content) {
  const target = resolve(mdDir, relPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `${content.trim()}\n`, 'utf-8');
}

function renderServiceMd(s) {
  const automates = s.automates.map((item) => `- ${item}`).join('\n');
  const steps = s.steps.map((st) => `${st.num}. **${st.title}**: ${st.desc}`).join('\n');
  const benefits = s.benefits.map((b) => `- **${b.stat}** — ${b.label}`).join('\n');
  const results = s.results.map((r) => `- **${r.stat}** — ${r.label}`).join('\n');
  const faqs = s.faqs.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n');

  return [
    `# ${s.name} | MetricDevs`,
    '',
    `> ${s.metaDescription}`,
    '',
    `- URL: ${baseUrl}/services/${s.slug}`,
    `- Category Pills: ${s.pills.join(', ')}`,
    `- Delivery: ${s.relBadge}`,
    '',
    `## ${s.overview.title}`,
    s.overview.body,
    '',
    '## What It Automates',
    automates,
    '',
    '## How It Works',
    steps,
    '',
    '## Key Benefits',
    benefits,
    '',
    '## Reported Results',
    results,
    '',
    '## Common Tools & Integrations',
    s.tools.join(', '),
    '',
    '## Frequently Asked Questions',
    faqs,
    '',
    CONTACT_BLOCK,
  ].join('\n');
}

function renderBlogPostMd(p) {
  const sections = p.sections
    .map((sec) => {
      const paras = (sec.paragraphs || []).join('\n\n');
      const bullets =
        sec.bullets && sec.bullets.length > 0
          ? `\n\n${sec.bullets.map((b) => `- ${b}`).join('\n')}`
          : '';
      return `## ${sec.heading}\n\n${paras}${bullets}`;
    })
    .join('\n\n');

  const takeaways = (p.takeaways || []).map((t) => `- ${t}`).join('\n');
  const faqs = (p.faqs || []).map((f) => `### ${f.question}\n${f.answer}`).join('\n\n');

  return [
    `# ${p.title}`,
    '',
    `> ${p.summaryAnswer || p.excerpt}`,
    '',
    `- URL: ${baseUrl}/blog/${p.slug}`,
    `- Category: ${p.category}`,
    `- Published: ${p.publishedDisplay}`,
    `- Read Time: ${p.readTime}`,
    `- Author: ${p.author} (${p.authorRole})`,
    `- Related Service: [${p.relatedServiceLabel}](${baseUrl}/services/${p.relatedServiceSlug})`,
    '',
    sections,
    '',
    takeaways ? `## Key Takeaways\n${takeaways}` : '',
    '',
    faqs ? `## Frequently Asked Questions\n${faqs}` : '',
    '',
    CONTACT_BLOCK,
  ]
    .filter((line) => line !== undefined)
    .join('\n');
}

async function main() {
  const llmsTxt = readFileSync(resolve(rootDir, 'public/llms.txt'), 'utf-8').trim();
  const servicesMod = await loadTsModule('src/data/servicesData.ts', 'servicesData.md');
  const blogMod = await loadTsModule('src/data/blogPosts.ts', 'blogPosts.md');
  const services = servicesMod.SERVICES_LIST;
  const posts = blogMod.BLOG_POSTS;

  // 1. Home page markdown
  const homeMd = [
    llmsTxt,
    '',
    '## Why MetricDevs',
    '- Production-grade AI systems backed by a 30-day money-back guarantee.',
    '- 100% code and workflow ownership — no black-box vendor lock-in.',
    '- Direct engineering team serving Canada and worldwide.',
    '',
    CONTACT_BLOCK,
  ].join('\n');
  writeMd('index.md', homeMd);

  // 2. Services index & sub-pages
  const servicesIndexMd = [
    '# AI Services & Business Automation | MetricDevs',
    '',
    `Explore all ${services.length} production-grade AI and automation services offered by MetricDevs.`,
    '',
    ...services.map(
      (s) =>
        `## ${s.num}. [${s.name}](${baseUrl}/services/${s.slug})\n${s.shortDesc}\n- Tools: ${s.tools.join(', ')}\n- Highlights: ${s.results.map((r) => `${r.stat} (${r.label})`).join(' | ')}`
    ),
    '',
    CONTACT_BLOCK,
  ].join('\n');
  writeMd('services.md', servicesIndexMd);

  for (const s of services) {
    writeMd(`services/${s.slug}.md`, renderServiceMd(s));
  }

  // 3. Blog index & sub-pages
  const blogIndexMd = [
    '# Blog & Engineering Playbooks | MetricDevs',
    '',
    'Practical engineering guides on AI voice receptionists, Meta/WhatsApp chatbots, workflow automation, finance ops, analytics dashboards, and custom software.',
    '',
    ...posts.map(
      (p) =>
        `## [${p.title}](${baseUrl}/blog/${p.slug})\n- Category: ${p.category} | ${p.readTime} | ${p.publishedDisplay}\n- Summary: ${p.summaryAnswer || p.excerpt}`
    ),
    '',
    CONTACT_BLOCK,
  ].join('\n');
  writeMd('blog.md', blogIndexMd);

  for (const p of posts) {
    writeMd(`blog/${p.slug}.md`, renderBlogPostMd(p));
  }

  // 4. Contact page markdown
  const contactMd = [
    '# Contact & Book a Strategy Call | MetricDevs',
    '',
    'Scope your next AI agent, chatbot, voice receptionist, workflow automation, or custom software system with MetricDevs.',
    '',
    CONTACT_BLOCK,
    '',
    '## Services You Can Inquire About',
    ...services.map((s) => `- [${s.name}](${baseUrl}/services/${s.slug}): ${s.shortDesc}`),
  ].join('\n');
  writeMd('contact.md', contactMd);

  // 5. Consolidated llms-full.txt at site root
  const llmsFull = [
    llmsTxt,
    '',
    '---',
    '',
    '# Complete Services Catalog',
    '',
    ...services.map((s) => renderServiceMd(s)),
    '',
    '---',
    '',
    '# Complete Engineering Playbooks',
    '',
    ...posts.map((p) => renderBlogPostMd(p)),
  ].join('\n\n');
  mkdirSync(distDir, { recursive: true });
  writeFileSync(resolve(distDir, 'llms-full.txt'), `${llmsFull.trim()}\n`, 'utf-8');

  console.log(
    `Generated markdown assets (${services.length} services, ${posts.length} posts) + dist/llms-full.txt (${llmsFull.length} chars)`
  );
}

main().catch((err) => {
  console.error('Failed to generate markdown assets:', err);
  process.exit(1);
});
