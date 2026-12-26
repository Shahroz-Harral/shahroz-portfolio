import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Calendar,
  MessageSquare,
  Search,
  CheckCircle2,
  Lightbulb,
  Copy,
  Check,
  Share2,
  BookOpen,
} from 'lucide-react';
import { SiteHeader } from '../shared/SiteHeader';
import { SiteFooter } from '../shared/SiteFooter';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  getBlogPostBySlug,
  type BlogCategory,
  type BlogPost,
} from '../../data/blogPosts';
import { SITE_CONFIG } from '../../config/site';
import { useScrollReveal } from '../../utils/useScrollReveal';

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
        image: `${SITE_CONFIG.baseUrl}${post.coverImage}`,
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
    : 'AI Automation Blog & Playbooks | MetricDevs.com';
  const description = activePost
    ? activePost.metaDescription
    : 'Practical guides from MetricDevs on AI receptionists, WhatsApp and Instagram chatbots, automated invoicing, business dashboards, and production AI security.';
  const canonicalUrl = activePost
    ? `${SITE_CONFIG.baseUrl}/blog/${activePost.slug}`
    : `${SITE_CONFIG.baseUrl}/blog`;
  const ogImage = activePost
    ? `${SITE_CONFIG.baseUrl}${activePost.coverImage}`
    : `${SITE_CONFIG.baseUrl}/blog-images/voice-ai-cover.webp`;

  document.title = title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

  const ogImgEl = document.querySelector('meta[property="og:image"]');
  if (ogImgEl) ogImgEl.setAttribute('content', ogImage);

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

function renderSplitHeadline(title: string, accent: string) {
  const idx = title.indexOf(accent);
  if (idx === -1) {
    return title;
  }
  const before = title.slice(0, idx);
  const after = title.slice(idx + accent.length);
  return (
    <>
      {before}
      <span className="text-[var(--hl-text)]">{accent}</span>
      {after}
    </>
  );
}

export const BlogPage: React.FC = () => {
  const [ariaOpen, setAriaOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    extractSlugFromLocation()
  );
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const activePost = useMemo(
    () => (activeSlug ? getBlogPostBySlug(activeSlug) ?? null : null),
    [activeSlug]
  );

  useScrollReveal(`${activeSlug ?? 'index'}-${selectedCategory}-${searchQuery}`);

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(extractSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    updateDocumentHead(activePost);
    setActiveSectionIdx(0);
    setCopiedLink(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activePost]);

  // Track which H2 section is active in the sticky Table of Contents
  useEffect(() => {
    if (!activePost || typeof IntersectionObserver === 'undefined') return;
    const headings = activePost.sections
      .map((_, i) => document.getElementById(`section-${i}`))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.id.replace('section-', ''));
            if (!Number.isNaN(idx)) setActiveSectionIdx(idx);
          }
        }
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [activePost]);

  const navigateTo = (slug: string | null, e?: React.MouseEvent) => {
    if (
      e &&
      (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    ) {
      return;
    }
    e?.preventDefault();
    const targetPath = slug ? `/blog/${slug}` : '/blog';
    window.history.pushState({}, '', targetPath);
    setActiveSlug(slug);
  };

  const handleCopyLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard fallback not needed; ignore silently
    }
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
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.relatedServiceLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    BLOG_POSTS.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const { prevPost, nextPost, relatedPosts } = useMemo(() => {
    if (!activePost) {
      return { prevPost: null, nextPost: null, relatedPosts: [] };
    }
    const idx = BLOG_POSTS.findIndex((p) => p.slug === activePost.slug);
    const prev = idx > 0 ? BLOG_POSTS[idx - 1] : BLOG_POSTS[BLOG_POSTS.length - 1];
    const next = idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : BLOG_POSTS[0];
    const related = BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(0, 3);
    return { prevPost: prev, nextPost: next, relatedPosts: related };
  }, [activePost]);

  const featuredGuide = BLOG_POSTS[0];

  const shareUrl =
    typeof window !== 'undefined' && activePost
      ? encodeURIComponent(`${SITE_CONFIG.baseUrl}/blog/${activePost.slug}`)
      : '';
  const shareTitle = activePost ? encodeURIComponent(activePost.title) : '';

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[#D4FF3F] selection:text-[#111111] relative overflow-x-clip min-h-screen flex flex-col justify-between transition-colors duration-200">
      {activePost && (
        <div className="blog-reading-progress" aria-hidden="true" />
      )}

      <SiteHeader
        activePage="blog"
        onOpenBookCall={() => setCalendlyOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main className="relative z-10 flex-1">
        {activePost ? (
          /* ================================================================
             SINGLE ARTICLE VIEW (/blog/<slug>) — Automara11 Editorial Parity
             ================================================================ */
          <>
            {/* Post Hero Frame (.posthero) */}
            <header className="pt-[88px] sm:pt-[96px] px-2 sm:px-4">
              <div className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] text-center px-5 sm:px-10 pt-10 sm:pt-14 pb-28 sm:pb-44">
                {/* Breadcrumb Pill (.pbanner__crumbs) */}
                <nav aria-label="Breadcrumb" className="mb-6">
                  <ol className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold">
                    <li>
                      <a
                        href="/"
                        className="text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors"
                      >
                        Home
                      </a>
                    </li>
                    <li aria-hidden="true" className="opacity-40">
                      /
                    </li>
                    <li>
                      <a
                        href="/blog"
                        onClick={(e) => navigateTo(null, e)}
                        className="text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors"
                      >
                        Blog
                      </a>
                    </li>
                    <li aria-hidden="true" className="opacity-40">
                      /
                    </li>
                    <li className="text-[var(--muted)]">{activePost.category}</li>
                  </ol>
                </nav>

                {/* Meta Row (.posthero__meta) */}
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm text-[var(--muted)] mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-[11.5px] font-bold tracking-wide">
                    {activePost.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <time dateTime={activePost.publishedAt}>
                      {activePost.publishedDisplay}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activePost.readTime}</span>
                  </span>
                </div>

                {/* H1 */}
                <h1 className="h1-automara text-[var(--heading)] max-w-[920px] mx-auto mb-5 [text-wrap:balance]">
                  {renderSplitHeadline(activePost.title, activePost.titleAccent)}
                </h1>

                {/* Lead Excerpt */}
                <p className="max-w-[620px] mx-auto text-base sm:text-[18px] text-[var(--text)] leading-relaxed mb-7">
                  {activePost.excerpt}
                </p>

                {/* Author Chip (.posthero__by) */}
                <div className="inline-flex items-center gap-3 p-1.5 pr-4 rounded-full bg-[var(--card)] border border-[var(--line)] shadow-2xs text-left">
                  <div className="w-11 h-11 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] font-bold text-xs font-mono flex items-center justify-center shrink-0">
                    MD
                  </div>
                  <div>
                    <div className="text-[14.5px] font-bold text-[var(--heading)] leading-tight">
                      {activePost.author}
                    </div>
                    <div className="text-xs text-[var(--muted)]">
                      {activePost.authorRole}
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Featured Cover Image (.posthero__cover) */}
              <div className="max-w-[1040px] mx-auto px-3 sm:px-6 -mt-20 sm:-mt-36 mb-12 sm:mb-16 relative z-10">
                <img
                  src={activePost.coverImage}
                  alt={activePost.coverAlt}
                  width={1200}
                  height={675}
                  fetchPriority="high"
                  className="w-full aspect-[16/8] object-cover rounded-[22px] sm:rounded-[32px] border-[6px] sm:border-[8px] border-[var(--bg)] shadow-[var(--shadow-card)] bg-[var(--card-2)] block"
                />
              </div>
            </header>

            {/* 3-Column Article Layout (.post--article) */}
            <article className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
              <div className="grid grid-cols-1 lg:grid-cols-[56px_minmax(0,1fr)_280px] gap-10 xl:gap-14 items-start">
                {/* Column 1: Sticky Share Rail (.post__share) */}
                <aside
                  aria-label="Share this article"
                  className="hidden lg:grid sticky top-28 justify-items-center gap-2.5"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
                    Share
                  </span>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="w-11 h-11 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-[var(--heading)] hover:bg-[#111111] hover:text-[#D4FF3F] dark:hover:bg-[#D4FF3F] dark:hover:text-[#111111] flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    X
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="w-11 h-11 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-[var(--heading)] hover:bg-[#111111] hover:text-[#D4FF3F] dark:hover:bg-[#D4FF3F] dark:hover:text-[#111111] flex items-center justify-center transition-colors text-xs font-bold"
                  >
                    in
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label={copiedLink ? 'Link copied' : 'Copy article link'}
                    title="Copy article link"
                    className="w-11 h-11 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-[var(--heading)] hover:bg-[#111111] hover:text-[#D4FF3F] dark:hover:bg-[#D4FF3F] dark:hover:text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                </aside>

                {/* Column 2: Main Article Prose (.prose) */}
                <div className="max-w-[740px] w-full mx-auto text-[16.8px] leading-[1.75] text-[var(--text)]">
                  {/* Lead Answer Paragraph (.prose__lead) */}
                  <p className="text-lg sm:text-[21px] font-medium leading-[1.6] text-[var(--heading)] mb-8 [text-wrap:pretty]">
                    {activePost.summaryAnswer}
                  </p>

                  {/* Inline Dark Stat Band (.prose__stats) */}
                  <div className="rounded-[20px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 mb-10 overflow-hidden">
                    {activePost.stats.map((st) => (
                      <div key={st.label} className="p-5 sm:p-6">
                        <div className="font-display text-[1.9rem] font-extrabold tracking-tight leading-none text-[#D4FF3F] mb-2">
                          {st.value}
                        </div>
                        <div className="text-[13px] leading-snug text-white/75">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Numbered Prose Sections + Inline Figure + Pull Quote */}
                  {activePost.sections.map((section, idx) => (
                    <React.Fragment key={section.heading}>
                      <section
                        id={`section-${idx}`}
                        className="scroll-mt-28 mt-12 first:mt-6"
                      >
                        <h2 className="flex items-baseline gap-3.5 text-[clamp(1.45rem,2.4vw,1.95rem)] font-bold tracking-[-0.02em] leading-snug text-[var(--heading)] mb-4">
                          <span className="font-mono text-sm font-extrabold text-[var(--hl-text)] shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{section.heading}</span>
                        </h2>

                        <div className="space-y-4">
                          {section.paragraphs.map((p, pIdx) => (
                            <p key={pIdx} className="[text-wrap:pretty]">
                              {p}
                            </p>
                          ))}
                        </div>

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="space-y-2.5 mt-5">
                            {section.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-3 text-[15.5px] leading-relaxed text-[var(--heading)]"
                              >
                                <CheckCircle2
                                  className="w-5 h-5 text-[var(--hl-text)] shrink-0 mt-1"
                                  aria-hidden="true"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>

                      {/* Inline 16:9 Editorial Figure (.prose__fig) */}
                      {activePost.inlineFigure.afterSectionIndex === idx && (
                        <figure className="my-10">
                          <img
                            src={activePost.inlineFigure.src}
                            alt={activePost.inlineFigure.alt}
                            width={1200}
                            height={675}
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[16/9] object-cover rounded-[20px] sm:rounded-[24px] border border-[var(--line)] bg-[var(--card-2)] block"
                          />
                          <figcaption className="mt-3 text-center text-[13.5px] text-[var(--muted)]">
                            {activePost.inlineFigure.caption}
                          </figcaption>
                        </figure>
                      )}

                      {/* Pull Quote (.prose__quote) */}
                      {activePost.pullQuote.afterSectionIndex === idx && (
                        <blockquote className="my-10 p-6 sm:p-8 bg-[var(--surface)] border-l-[6px] border-[#D4FF3F] rounded-r-[22px]">
                          <p className="text-xl sm:text-[23px] font-bold leading-[1.4] text-[var(--heading)] mb-4">
                            &ldquo;{activePost.pullQuote.text}&rdquo;
                          </p>
                          <footer className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                              MD
                            </span>
                            <div>
                              <div className="text-sm font-bold text-[var(--heading)]">
                                {activePost.pullQuote.by}
                              </div>
                              <div className="text-xs text-[var(--muted)]">
                                {activePost.pullQuote.role}
                              </div>
                            </div>
                          </footer>
                        </blockquote>
                      )}
                    </React.Fragment>
                  ))}

                  {/* 2x2 Key Wins Checklist Cards (.prose__wins) */}
                  <section className="mt-10">
                    <h3 className="h3-automara text-[var(--heading)] mb-4">
                      {activePost.winsHeading}
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activePost.wins.map((win) => (
                        <li
                          key={win.title}
                          className="p-4 rounded-[18px] bg-[var(--card)] border border-[var(--line)] flex items-start gap-3.5"
                        >
                          <span className="w-10 h-10 rounded-[12px] bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="text-[15px] font-bold text-[var(--heading)] leading-snug mb-1">
                              {win.title}
                            </div>
                            <p className="text-[13.5px] leading-relaxed text-[var(--text)] m-0">
                              {win.desc}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Electric Lime Takeaway Callout (.prose__take) */}
                  <div className="mt-10 p-6 sm:p-7 rounded-[22px] bg-[#D4FF3F] text-[#111111] flex items-start gap-4">
                    <span className="w-10 h-10 rounded-xl bg-[#111111] text-[#D4FF3F] flex items-center justify-center shrink-0 mt-0.5">
                      <Lightbulb className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[17.5px] font-bold text-[#111111] mb-1">
                        {activePost.takeaway.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#111111]/85 m-0">
                        {activePost.takeaway.body}
                      </p>
                    </div>
                  </div>

                  {/* Tags & Copy Link Foot (.post__foot) */}
                  <div className="mt-10 py-5 border-y border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {activePost.tags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={(e) => {
                            setSelectedCategory('All');
                            setSearchQuery(tag);
                            navigateTo(null, e);
                          }}
                          className="px-3 py-1.5 rounded-full bg-[var(--card-2)] hover:bg-[#D4FF3F] text-[var(--heading)] hover:text-[#111111] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--line-strong)] bg-[var(--card)] hover:bg-[var(--card-2)] text-xs font-semibold text-[var(--heading)] transition-colors cursor-pointer"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--success)]" />
                          <span>Copied link</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* FAQ Accordion */}
                  <section aria-labelledby="article-faq-heading" className="mt-10">
                    <h2
                      id="article-faq-heading"
                      className="font-display text-2xl font-bold tracking-tight text-[var(--heading)] mb-4"
                    >
                      Quick answers
                    </h2>
                    <div className="space-y-3">
                      {activePost.faqs.map((faq) => (
                        <details
                          key={faq.question}
                          className="blog-faq-item rounded-2xl bg-[var(--card)] border border-[var(--line)] px-5 py-4"
                        >
                          <summary className="blog-faq-summary text-sm sm:text-base font-semibold text-[var(--heading)]">
                            <span>{faq.question}</span>
                          </summary>
                          <div className="pt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text)]">
                            {faq.answer}
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>

                  {/* Prev / Next Article Cards (.pnav) */}
                  {prevPost && nextPost && (
                    <nav
                      aria-label="Previous and next articles"
                      className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <a
                        href={`/blog/${prevPost.slug}`}
                        onClick={(e) => navigateTo(prevPost.slug, e)}
                        className="group p-3 rounded-[20px] bg-[var(--card)] border border-[var(--line)] hover:bg-[#111111] dark:hover:bg-[#171916] hover:border-[#111111] transition-colors flex items-center gap-3.5"
                      >
                        <img
                          src={prevPost.coverImage.replace(/\.webp$/, '-640w.webp')}
                          alt={prevPost.coverAlt}
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-16 rounded-[14px] object-cover shrink-0 bg-[var(--card-2)]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)] group-hover:text-[#D4FF3F]">
                            Previous
                          </div>
                          <div className="text-sm font-bold text-[var(--heading)] group-hover:text-white leading-snug line-clamp-2">
                            {prevPost.title}
                          </div>
                        </div>
                      </a>

                      <a
                        href={`/blog/${nextPost.slug}`}
                        onClick={(e) => navigateTo(nextPost.slug, e)}
                        className="group p-3 rounded-[20px] bg-[var(--card)] border border-[var(--line)] hover:bg-[#111111] dark:hover:bg-[#171916] hover:border-[#111111] transition-colors flex items-center gap-3.5"
                      >
                        <div className="min-w-0 flex-1 text-right">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)] group-hover:text-[#D4FF3F]">
                            Next article
                          </div>
                          <div className="text-sm font-bold text-[var(--heading)] group-hover:text-white leading-snug line-clamp-2">
                            {nextPost.title}
                          </div>
                        </div>
                        <img
                          src={nextPost.coverImage.replace(/\.webp$/, '-640w.webp')}
                          alt={nextPost.coverAlt}
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-16 rounded-[14px] object-cover shrink-0 bg-[var(--card-2)]"
                        />
                      </a>
                    </nav>
                  )}
                </div>

                {/* Column 3: Sticky Right Sidebar (.post__side) */}
                <aside className="lg:sticky lg:top-28 space-y-5">
                  {/* IN THIS ARTICLE TOC (.legal__toc) */}
                  <nav
                    aria-label="In this article"
                    className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-5"
                  >
                    <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--heading)] mb-3">
                      In this article
                    </h2>
                    <ul className="space-y-1">
                      {activePost.sections.map((section, idx) => {
                        const isActive = activeSectionIdx === idx;
                        return (
                          <li key={section.heading}>
                            <a
                              href={`#section-${idx}`}
                              onClick={() => setActiveSectionIdx(idx)}
                              className={`flex items-start gap-2.5 px-2.5 py-2 rounded-[10px] text-[14px] leading-snug transition-colors ${
                                isActive
                                  ? 'bg-[#D4FF3F] text-[#111111] font-bold'
                                  : 'text-[var(--text)] hover:bg-[var(--card-2)] hover:text-[var(--heading)]'
                              }`}
                            >
                              <span className="font-mono text-xs font-bold opacity-75 shrink-0 mt-0.5">
                                0{idx + 1}
                              </span>
                              <span>{section.heading}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  {/* Dark Strategy Call Box (.bside__news parity) */}
                  <div className="rounded-[22px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 p-6 text-white/75">
                    <div className="w-11 h-11 rounded-[14px] bg-[#D4FF3F] text-[#111111] flex items-center justify-center mb-4">
                      <MessageSquare className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#D4FF3F] mb-1">
                      {activePost.relatedServiceLabel}
                    </div>
                    <h3 className="text-[18.5px] font-bold text-white leading-snug mb-2">
                      Want MetricDevs to build this for your team?
                    </h3>
                    <p className="text-xs leading-relaxed text-white/70 mb-5">
                      Book a free 30-minute call with Harral to walk through your bottleneck and get a concrete plan.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCalendlyOpen(true)}
                      className="w-full py-3 px-4 rounded-full bg-[#D4FF3F] hover:bg-[#e1ff73] text-[#111111] text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Book a Free Call</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </aside>
              </div>
            </article>

            {/* Related Posts Surface Band (#related) */}
            <section
              id="related"
              aria-labelledby="related-heading"
              className="w-full py-20 sm:py-24 bg-[var(--surface)] border-t border-[var(--line)]"
            >
              <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <div className="mb-3">
                      <span className="eyebrow">KEEP READING</span>
                    </div>
                    <h2
                      id="related-heading"
                      className="h2-automara text-[var(--heading)]"
                    >
                      Related articles
                    </h2>
                  </div>
                  <a
                    href="/blog"
                    onClick={(e) => navigateTo(null, e)}
                    className="btn-x btn-x--ghost w-fit shrink-0"
                  >
                    <span>See all articles</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                  {relatedPosts.map((post) => (
                    <article
                      key={post.id}
                      className="group flex flex-col justify-between"
                    >
                      <div>
                        <a
                          href={`/blog/${post.slug}`}
                          onClick={(e) => navigateTo(post.slug, e)}
                          className="block overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card-2)] mb-4"
                        >
                          <img
                            src={post.coverImage}
                            srcSet={`${post.coverImage.replace(/\.webp$/, '-640w.webp')} 640w, ${post.coverImage} 1200w`}
                            sizes="(max-width: 767px) 100vw, 33vw"
                            alt={post.coverAlt}
                            width={1200}
                            height={675}
                            loading="lazy"
                            decoding="async"
                            className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </a>

                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--muted)] mb-2.5">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-[11px] font-bold">
                            {post.category}
                          </span>
                          <time dateTime={post.publishedAt}>
                            {post.publishedDisplay}
                          </time>
                          <span>· {post.readTime}</span>
                        </div>

                        <h3 className="h3-automara text-[var(--heading)] mb-3 group-hover:text-[var(--hl-text)] transition-colors">
                          <a
                            href={`/blog/${post.slug}`}
                            onClick={(e) => navigateTo(post.slug, e)}
                          >
                            {post.title}
                          </a>
                        </h3>
                      </div>

                      <a
                        href={`/blog/${post.slug}`}
                        onClick={(e) => navigateTo(post.slug, e)}
                        className="inline-flex items-center gap-2.5 text-sm font-bold text-[var(--heading)] group-hover:text-[var(--hl-text)] mt-2"
                      >
                        <span>Read article</span>
                        <span className="w-7 h-7 rounded-full bg-[var(--card-2)] border border-[var(--line)] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:bg-[#D4FF3F] group-hover:text-[#111111]">
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          /* ================================================================
             BLOG INDEX VIEW (/blog) — Automara11 Editorial Parity
             ================================================================ */
          <>
            {/* Framed Banner Header (.pb2) */}
            <header className="pt-[88px] sm:pt-[96px] px-2 sm:px-4">
              <div className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] px-5 sm:px-10 pt-10 sm:pt-14 pb-20 sm:pb-24 text-center">
                <nav aria-label="Breadcrumb" className="mb-6">
                  <ol className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold">
                    <li>
                      <a
                        href="/"
                        className="text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors"
                      >
                        Home
                      </a>
                    </li>
                    <li aria-hidden="true" className="opacity-40">
                      /
                    </li>
                    <li className="text-[var(--muted)]">Blog</li>
                  </ol>
                </nav>

                <h1 className="h1-automara text-[var(--heading)] max-w-[820px] mx-auto mb-5 [text-wrap:balance]">
                  Practical guides on{' '}
                  <span className="text-[var(--hl-text)]">AI automation</span>
                </h1>

                <p className="max-w-[620px] mx-auto text-base sm:text-[18px] text-[var(--text)] leading-relaxed">
                  Clear, plain-English playbooks on AI phone receptionists, social DM chatbots, automated billing, and live business dashboards.
                </p>
              </div>
            </header>

            {/* Featured Guide Split Card (.bfeat) */}
            <section
              aria-label="Featured playbook"
              className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 mb-14 relative z-10"
            >
              <article className="rounded-[24px] sm:rounded-[28px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-card)] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.12fr_1fr] items-stretch">
                <a
                  href={`/blog/${featuredGuide.slug}`}
                  onClick={(e) => navigateTo(featuredGuide.slug, e)}
                  className="relative block min-h-[240px] bg-[var(--card-2)] overflow-hidden group"
                >
                  <img
                    src={featuredGuide.coverImage}
                    alt={featuredGuide.coverAlt}
                    width={1200}
                    height={675}
                    fetchPriority="high"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-xs font-bold shadow-sm">
                    Featured guide
                  </span>
                </a>

                <div className="p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--muted)] mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-[11px] font-bold">
                        {featuredGuide.category}
                      </span>
                      <time dateTime={featuredGuide.publishedAt}>
                        {featuredGuide.publishedDisplay}
                      </time>
                      <span>· {featuredGuide.readTime}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight leading-snug text-[var(--heading)] mb-3">
                      <a
                        href={`/blog/${featuredGuide.slug}`}
                        onClick={(e) => navigateTo(featuredGuide.slug, e)}
                        className="hover:text-[var(--hl-text)] transition-colors"
                      >
                        {featuredGuide.title}
                      </a>
                    </h2>

                    <p className="text-sm sm:text-[15.5px] text-[var(--text)] leading-relaxed mb-5">
                      {featuredGuide.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold text-[var(--muted)]">
                      {featuredGuide.relatedServiceLabel}
                    </span>
                    <a
                      href={`/blog/${featuredGuide.slug}`}
                      onClick={(e) => navigateTo(featuredGuide.slug, e)}
                      className="btn-x btn-x--accent shrink-0"
                    >
                      <span>Read Guide</span>
                      <span className="btn-x__icon" aria-hidden="true">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </section>

            {/* Category Pills + Main 2-Column Content & Sticky Sidebar (.blayout) */}
            <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
              {/* Category Filter Row */}
              <div
                className="flex flex-wrap items-center gap-2 mb-10"
                role="group"
                aria-label="Filter articles by category"
              >
                {BLOG_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={isActive}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111]'
                          : 'bg-[var(--card)] text-[var(--text)] border border-[var(--line-strong)] hover:border-[var(--heading)]'
                      }`}
                    >
                      {category === 'All' ? 'All posts' : category}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 xl:gap-14 items-start">
                {/* Left: 2-Column Visual Card Grid (.bgrid) */}
                <div>
                  {filteredPosts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-10">
                      {filteredPosts.map((post) => (
                        <article
                          key={post.id}
                          className="reveal group flex flex-col justify-between"
                        >
                          <div>
                            <a
                              href={`/blog/${post.slug}`}
                              onClick={(e) => navigateTo(post.slug, e)}
                              className="block overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card-2)] mb-4"
                            >
                              <img
                                src={post.coverImage}
                                srcSet={`${post.coverImage.replace(/\.webp$/, '-640w.webp')} 640w, ${post.coverImage} 1200w`}
                                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 38vw"
                                alt={post.coverAlt}
                                width={1200}
                                height={675}
                                loading="lazy"
                                decoding="async"
                                className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </a>

                            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--muted)] mb-2.5">
                              <span className="px-2.5 py-0.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-[11px] font-bold">
                                {post.category}
                              </span>
                              <time dateTime={post.publishedAt}>
                                {post.publishedDisplay}
                              </time>
                              <span>· {post.readTime}</span>
                            </div>

                            <h2 className="h3-automara text-[var(--heading)] mb-2 group-hover:text-[var(--hl-text)] transition-colors">
                              <a
                                href={`/blog/${post.slug}`}
                                onClick={(e) => navigateTo(post.slug, e)}
                              >
                                {post.title}
                              </a>
                            </h2>

                            <p className="text-sm text-[var(--text)] leading-relaxed mb-4">
                              {post.excerpt}
                            </p>
                          </div>

                          <a
                            href={`/blog/${post.slug}`}
                            onClick={(e) => navigateTo(post.slug, e)}
                            className="inline-flex items-center gap-2.5 text-sm font-bold text-[var(--heading)] group-hover:text-[var(--hl-text)]"
                          >
                            <span>Read article</span>
                            <span className="w-7 h-7 rounded-full bg-[var(--card-2)] border border-[var(--line)] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:bg-[#D4FF3F] group-hover:text-[#111111]">
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </a>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 px-6 rounded-[22px] bg-[var(--surface)] border border-[var(--line)]">
                      <BookOpen
                        className="w-8 h-8 text-[var(--hl-text)] mx-auto mb-3"
                        aria-hidden="true"
                      />
                      <p className="text-base font-bold text-[var(--heading)] mb-1">
                        No matching articles found
                      </p>
                      <p className="text-sm text-[var(--text)] mb-5">
                        Try clearing your search or switching back to all posts.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory('All');
                          setSearchQuery('');
                        }}
                        className="px-5 py-2.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-xs font-bold cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Sticky Sidebar (.bside) */}
                <aside className="lg:sticky lg:top-28 space-y-5">
                  {/* Search Box */}
                  <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-5">
                    <label
                      htmlFor="blog-search-input"
                      className="block text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--heading)] mb-3"
                    >
                      Search guides
                    </label>
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="blog-search-input"
                        name="q"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Voice AI, WhatsApp, dashboards..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--heading)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#D4FF3F]"
                      />
                    </div>
                  </div>

                  {/* Most Read Numbered List */}
                  <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-5">
                    <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--heading)] mb-3">
                      Popular guides
                    </h2>
                    <ul className="divide-y divide-[var(--line)]">
                      {BLOG_POSTS.slice(0, 4).map((post, idx) => (
                        <li key={post.id} className="py-3 first:pt-1 last:pb-1">
                          <a
                            href={`/blog/${post.slug}`}
                            onClick={(e) => navigateTo(post.slug, e)}
                            className="group flex items-start gap-3"
                          >
                            <span className="font-mono text-xs font-extrabold text-[var(--hl-text)] shrink-0 mt-1">
                              0{idx + 1}
                            </span>
                            <span className="text-sm font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] leading-snug transition-colors">
                              {post.title}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Popular Topics Tag Cloud */}
                  <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-5">
                    <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--heading)] mb-3">
                      Topics
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {allTags.slice(0, 12).map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() =>
                            setSearchQuery((prev) => (prev === tag ? '' : tag))
                          }
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                            searchQuery === tag
                              ? 'bg-[#D4FF3F] text-[#111111]'
                              : 'bg-[var(--card-2)] text-[var(--heading)] hover:bg-[#D4FF3F] hover:text-[#111111]'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dark CTA Card */}
                  <div className="rounded-[22px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 p-6 text-white/75">
                    <div className="w-11 h-11 rounded-[14px] bg-[#D4FF3F] text-[#111111] flex items-center justify-center mb-4">
                      <MessageSquare className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-[18.5px] font-bold text-white leading-snug mb-2">
                      Ready to turn a playbook into live software?
                    </h3>
                    <p className="text-xs leading-relaxed text-white/70 mb-5">
                      Talk through your bottlenecks with Harral in a free 30-minute strategy call.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCalendlyOpen(true)}
                      className="w-full py-3 px-4 rounded-full bg-[#D4FF3F] hover:bg-[#e1ff73] text-[#111111] text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Book a Free Call</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </aside>
              </div>
            </section>
          </>
        )}
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyOpen(true)} />

      {/* Floating MetrikAI Advisor Trigger */}
      <aside className="fixed bottom-6 right-6 z-40" id="floating-aria">
        <button
          type="button"
          onClick={() => setAriaOpen(true)}
          aria-label="Open MetrikAI Architecture Advisor"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4FF3F]/60 cursor-pointer"
        >
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-[#111111] text-white text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-white/10">
            Ask MetrikAI Advisor
          </span>
        </button>
      </aside>

      {calendlyOpen && (
        <Suspense fallback={null}>
          <CalendlyModal
            isOpen={calendlyOpen}
            onClose={() => setCalendlyOpen(false)}
          />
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
