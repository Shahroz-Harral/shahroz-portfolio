import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MessageSquare,
  Search,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { SiteHeader } from '../shared/SiteHeader';
import { SiteFooter } from '../shared/SiteFooter';
import { BlogIcon } from '../shared/BlogIcon';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  getBlogPostBySlug,
  type BlogCategory,
  type BlogPost,
} from '../../data/blogPosts';
import { SITE_CONFIG } from '../../config/site';

const CalendlyModal = lazy(() =>
  import('../shared/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const AriaDrawer = lazy(() =>
  import('../shared/AriaDrawer').then((m) => ({ default: m.AriaDrawer }))
);

function extractSlugFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/blog\/([^/]+)$/);
  if (match && match[1] && match[1] !== 'index.html') {
    return decodeURIComponent(match[1]);
  }
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('post');
  return querySlug ? querySlug.trim() : null;
}

function buildArticleJsonLd(post: BlogPost): string {
  const url = `${SITE_CONFIG.baseUrl}/blog/${post.slug}`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription,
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
          url: SITE_CONFIG.baseUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.baseUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_CONFIG.baseUrl}/favicon.png`,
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
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.baseUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_CONFIG.baseUrl}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: url,
          },
        ],
      },
    ],
  });
}

function updateDocumentHead(activePost: BlogPost | null) {
  if (typeof document === 'undefined') return;
  const title = activePost
    ? activePost.seoTitle
    : 'AI Automation & Engineering Blog | MetricDevs.com';
  const description = activePost
    ? activePost.metaDescription
    : 'Practical guides from MetricDevs on AI voice agents, WhatsApp and Instagram chatbots, automated QuickBooks/Xero invoicing, business dashboards, and production AI architecture.';
  const canonicalUrl = activePost
    ? `${SITE_CONFIG.baseUrl}/blog/${activePost.slug}`
    : `${SITE_CONFIG.baseUrl}/blog`;

  document.title = title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

  const existingLd = document.getElementById('dynamic-blog-jsonld');
  if (existingLd) existingLd.remove();

  if (activePost) {
    const script = document.createElement('script');
    script.id = 'dynamic-blog-jsonld';
    script.type = 'application/ld+json';
    script.textContent = buildArticleJsonLd(activePost);
    document.head.appendChild(script);
  }
}

export const BlogPage: React.FC = () => {
  const [ariaOpen, setAriaOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(() => extractSlugFromLocation());
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activePost = useMemo(
    () => (activeSlug ? getBlogPostBySlug(activeSlug) ?? null : null),
    [activeSlug]
  );

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(extractSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    updateDocumentHead(activePost);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activePost]);

  const navigateTo = (slug: string | null, e?: React.MouseEvent) => {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)) {
      return;
    }
    e?.preventDefault();
    const targetPath = slug ? `/blog/${slug}` : '/blog';
    window.history.pushState({}, '', targetPath);
    setActiveSlug(slug);
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const categoryMatch =
        selectedCategory === 'All' || post.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.relatedServiceLabel.toLowerCase().includes(q) ||
        post.targetKeywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const relatedPosts = useMemo(() => {
    if (!activePost) return [];
    return BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(0, 3);
  }, [activePost]);

  return (
    <div className="bg-[#FCFCFB] dark:bg-[#0A0E0C] text-[#111310] dark:text-[#F3F5F4] font-sans antialiased selection:bg-emerald-600 selection:text-white relative overflow-x-hidden min-h-screen flex flex-col justify-between transition-colors duration-200">
      {/* Decorative scroll progress indicator when reading an article */}
      {activePost && (
        <div className="blog-reading-progress" aria-hidden="true" />
      )}

      {/* Atmospheric Backgrounds */}
      <div
        className="fixed inset-0 pointer-events-none z-0 max-w-7xl mx-auto border-x border-black/[0.03] dark:border-white/[0.04] bg-swiss-grid"
        aria-hidden="true"
      />
      <div
        className="fixed -top-24 -left-48 w-[520px] h-[720px] rounded-full pointer-events-none z-0 bg-gradient-to-br from-[#E6EFE2]/50 via-[#F2F8EE]/30 to-transparent dark:from-emerald-950/25 dark:via-emerald-900/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="fixed top-1/3 -right-48 w-[620px] h-[820px] rounded-full pointer-events-none z-0 bg-gradient-to-bl from-[#EBF3ED]/40 via-[#E4EFEA]/25 to-transparent dark:from-teal-950/20 dark:via-emerald-950/10 blur-3xl"
        aria-hidden="true"
      />

      <SiteHeader
        activePage="blog"
        onOpenBookCall={() => setCalendlyOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main className="relative z-10 flex-1 pt-28 sm:pt-32 pb-24">
        {activePost ? (
          /* ================================================================
             SINGLE ARTICLE VIEW (/blog/<slug>)
             ================================================================ */
          <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#60645E] dark:text-[#9BA3A0]">
                <li>
                  <a href="/" className="hover:text-emerald-700 dark:hover:text-[#34D399] transition-colors">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a
                    href="/blog"
                    onClick={(e) => navigateTo(null, e)}
                    className="hover:text-emerald-700 dark:hover:text-[#34D399] transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#111310] dark:text-[#F3F5F4] truncate max-w-[240px] sm:max-w-none">
                  {activePost.category}
                </li>
              </ol>
            </nav>

            {/* Back link */}
            <a
              href="/blog"
              onClick={(e) => navigateTo(null, e)}
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:underline mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All 6 articles</span>
            </a>

            {/* Header */}
            <header className="mb-10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/20 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-800 dark:text-[#34D399]">
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#60645E] dark:text-[#9BA3A0]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <time dateTime={activePost.publishedAt}>{activePost.publishedDisplay}</time> · {activePost.readTime}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.14] text-[#111310] dark:text-[#F3F5F4] mb-6">
                {activePost.title}
              </h1>

              {/* Direct Answer / AI Overview Summary Box */}
              <div className="rounded-2xl bg-[#F5FAF6] dark:bg-[#121C17] border border-emerald-500/25 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-emerald-800 dark:text-[#34D399] mb-2">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quick Architectural Answer</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#111310] dark:text-[#E2E8F0]">
                  {activePost.summaryAnswer}
                </p>
              </div>
            </header>

            {/* Body Sections */}
            <div className="space-y-10">
              {activePost.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-base sm:text-[17px] leading-[1.75] text-[#454944] dark:text-[#B4BCB8]"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-3 pt-1">
                      {section.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-[15.5px] leading-relaxed text-[#2D312C] dark:text-[#D5DDD9]"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-emerald-600 dark:text-[#34D399] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Key Architectural Takeaways */}
              <section className="rounded-2xl bg-white dark:bg-[#121815] border border-black/[0.08] dark:border-white/10 p-6 sm:p-7 shadow-sm">
                <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-emerald-800 dark:text-[#34D399] mb-4">
                  Key Architectural Takeaways
                </h2>
                <ul className="space-y-2.5 list-disc pl-5 text-sm sm:text-base text-[#111310] dark:text-[#E2E8F0]">
                  {activePost.takeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>

              {/* Native Accessible FAQ Accordion */}
              <section aria-labelledby="article-faq-heading" className="pt-2">
                <h2
                  id="article-faq-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] mb-4"
                >
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {activePost.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="blog-faq-item rounded-2xl bg-white dark:bg-[#121815] border border-black/[0.08] dark:border-white/10 px-5 py-4"
                    >
                      <summary className="blog-faq-summary text-sm sm:text-base font-semibold text-[#111310] dark:text-[#F3F5F4]">
                        <span>{faq.question}</span>
                      </summary>
                      <div className="pt-3 text-sm sm:text-[15px] leading-relaxed text-[#60645E] dark:text-[#9BA3A0]">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Related Service CTA */}
              <section className="rounded-[24px] bg-[#111916] dark:bg-[#121E18] text-white border border-emerald-500/20 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#34D399] mb-2">
                    Related Service · {activePost.relatedServiceLabel}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold mb-2">
                    Want MetricDevs to architect this for your business?
                  </h2>
                  <p className="text-sm text-white/75 max-w-xl">
                    Explore our full implementation catalog or book a 30-minute strategy session to scope your workflow.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href="/services"
                    className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                  >
                    Explore Services
                  </a>
                  <button
                    type="button"
                    onClick={() => setCalendlyOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-[#10B981] hover:bg-[#34D399] text-[#0A0E0C] text-xs font-bold transition-colors cursor-pointer"
                  >
                    Book a Call →
                  </button>
                </div>
              </section>

              {/* Continue Reading */}
              <section aria-labelledby="continue-reading-heading" className="pt-6 border-t border-black/[0.06] dark:border-white/10">
                <h2
                  id="continue-reading-heading"
                  className="font-display text-xl font-bold text-[#111310] dark:text-[#F3F5F4] mb-5"
                >
                  Continue Reading
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {relatedPosts.map((post) => (
                    <a
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      onClick={(e) => navigateTo(post.slug, e)}
                      className="frosted-card p-5 flex flex-col justify-between text-left group"
                    >
                      <div>
                        <div className="text-[11px] font-mono text-emerald-700 dark:text-[#34D399] mb-2">
                          {post.category} · {post.readTime}
                        </div>
                        <h3 className="text-sm font-bold text-[#111310] dark:text-[#F3F5F4] leading-snug group-hover:text-emerald-700 dark:group-hover:text-[#34D399] transition-colors">
                          {post.title}
                        </h3>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#60645E] dark:text-[#9BA3A0] group-hover:text-emerald-700 dark:group-hover:text-[#34D399]">
                        <span>Read guide</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            </div>
          </article>
        ) : (
          /* ================================================================
             BLOG INDEX VIEW (/blog)
             ================================================================ */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Hero Header */}
            <header className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-500/15 dark:border-emerald-500/20 mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-widest uppercase text-[#111916] dark:text-[#F3F5F4]">
                  METRICDEVS INSIGHTS · 6 ENGINEERING PLAYBOOKS
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.12] text-[#111310] dark:text-[#F3F5F4] mb-5">
                AI automation, explained and engineered.
              </h1>

              <p className="text-base sm:text-lg text-[#60645E] dark:text-[#9BA3A0] leading-relaxed">
                Deep-dive playbooks on AI phone call engines, WhatsApp and Instagram chatbots, automated QuickBooks/Xero invoicing, plain-English dashboards, and production AI security.
              </p>
            </header>

            {/* Filter & Search Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 max-w-6xl mx-auto">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles by category">
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-2 rounded-full text-xs font-mono font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] shadow-sm'
                          : 'bg-white dark:bg-[#121815] text-[#60645E] dark:text-[#A3ABA8] border border-black/[0.08] dark:border-white/10 hover:border-emerald-500/40'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-72">
                <Search
                  className="w-4 h-4 text-[#60645E] dark:text-[#9BA3A0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="blog-search-input"
                  name="q"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search topics or services..."
                  aria-label="Search blog articles"
                  className="w-full pl-10 pr-4 py-2 rounded-full text-xs sm:text-sm bg-white dark:bg-[#121815] border border-black/[0.08] dark:border-white/10 text-[#111310] dark:text-[#F3F5F4] placeholder:text-[#60645E] dark:placeholder:text-[#9BA3A0] focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>
            </div>

            {/* 6-Article Grid */}
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className={`group relative flex flex-col justify-between text-left p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1 ${post.tintBg} dark:!bg-[#121815] dark:!border-white/[0.08] hover:dark:!border-emerald-500/40`}
                    style={{
                      border: `1px solid ${post.borderColor}`,
                      boxShadow:
                        '0 4px 20px -2px rgba(0, 0, 0, 0.03), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
                    }}
                  >
                    <div>
                      <div className="flex items-center gap-3.5 mb-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border ${post.iconTileBg} ${post.iconTileBorder} dark:!bg-white/[0.06] dark:!border-white/10`}
                        >
                          <BlogIcon type={post.iconType} className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono text-emerald-800 dark:text-[#34D399] font-semibold">
                            {post.category}
                          </div>
                          <div className="text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0]">
                            <time dateTime={post.publishedAt}>{post.publishedDisplay}</time> · {post.readTime}
                          </div>
                        </div>
                      </div>

                      <h2 className="text-lg font-bold text-[#111310] dark:text-[#F3F5F4] tracking-tight leading-snug mb-3 group-hover:text-emerald-800 dark:group-hover:text-[#34D399] transition-colors">
                        <a
                          href={`/blog/${post.slug}`}
                          onClick={(e) => navigateTo(post.slug, e)}
                          className="focus:outline-none focus-visible:underline"
                        >
                          {post.title}
                        </a>
                      </h2>

                      <p className="text-sm leading-relaxed text-[#60645E] dark:text-[#9BA3A0] mb-4">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
                      <span className="text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0] truncate">
                        {post.relatedServiceLabel}
                      </span>
                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => navigateTo(post.slug, e)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#111310] dark:text-[#F3F5F4] group-hover:text-emerald-700 dark:group-hover:text-[#34D399] shrink-0"
                      >
                        <span>Read guide</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="max-w-md mx-auto text-center py-16 px-6 rounded-2xl bg-white dark:bg-[#121815] border border-black/[0.06] dark:border-white/10">
                <BookOpen className="w-8 h-8 text-emerald-600 dark:text-[#34D399] mx-auto mb-3" aria-hidden="true" />
                <p className="text-sm font-semibold mb-1">No matching articles found</p>
                <p className="text-xs text-[#60645E] dark:text-[#9BA3A0] mb-4">
                  Try clearing your search or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs font-semibold cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}

            {/* Bottom CTA */}
            <section className="mt-20 max-w-4xl mx-auto">
              <div className="frosted-card rounded-[28px] p-8 sm:p-12 text-center">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-800 dark:text-[#34D399] font-semibold mb-2">
                  READY TO BUILD
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
                  Turn these playbooks into live systems.
                </h2>
                <p className="text-sm sm:text-base text-[#60645E] dark:text-[#9BA3A0] max-w-xl mx-auto mb-6">
                  Book a strategy session with MetricDevs to scope an AI receptionist, Meta chatbot, automated finance pipeline, or custom dashboard.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setCalendlyOpen(true)}
                    className="px-6 py-3 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs sm:text-sm font-semibold hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-colors cursor-pointer"
                  >
                    Book a Strategy Call →
                  </button>
                  <a
                    href="/services"
                    className="px-6 py-3 rounded-full border border-black/15 dark:border-white/15 text-xs sm:text-sm font-semibold hover:border-emerald-500/50 transition-colors"
                  >
                    Explore Services
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyOpen(true)} />

      {/* Floating Aria Advisor Trigger */}
      <aside className="fixed bottom-6 right-6 z-40" id="floating-aria">
        <button
          type="button"
          onClick={() => setAriaOpen(true)}
          aria-label="Open Aria AI Architecture Advisor"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#111310] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] shadow-xl hover:scale-105 transition-all duration-300 hover:bg-emerald-950 dark:hover:bg-[#34D399] focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 cursor-pointer"
        >
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-[#111310] dark:bg-[#16201A] text-white text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-transparent dark:border-white/10">
            Ask Aria Advisor
          </span>
        </button>
      </aside>

      {calendlyOpen && (
        <Suspense fallback={null}>
          <CalendlyModal isOpen={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
        </Suspense>
      )}

      {ariaOpen && (
        <Suspense fallback={null}>
          <AriaDrawer
            isOpen={ariaOpen}
            onClose={() => setAriaOpen(false)}
            onOpenBookCall={() => setCalendlyOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
};
