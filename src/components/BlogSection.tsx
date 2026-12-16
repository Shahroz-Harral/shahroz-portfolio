import React, { useState, useEffect, useMemo, useRef } from "react";
import { useModalDialog } from "./shared/useModalDialog";
import { BlogIcon } from "./shared/BlogIcon";
import { FEATURED_HOME_POSTS, type BlogPost } from "../data/blogPosts";

export type BlogArticleData = BlogPost;

export const BLOG_ARTICLES: BlogArticleData[] = FEATURED_HOME_POSTS;

interface BlogArticleModalProps {
  article: BlogArticleData | null;
  onClose: () => void;
}

const BlogArticleModal: React.FC<BlogArticleModalProps> = ({ article, onClose }) => {
  const dialogRef = useModalDialog(Boolean(article), onClose);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="blog-article-dialog-title"
      className="m-auto w-[min(92vw,640px)] max-h-[85vh] rounded-[24px] bg-white dark:bg-[#111714] text-[#111310] dark:text-[#F3F5F4] border border-black/[0.08] dark:border-white/15 shadow-2xl p-0 overflow-hidden"
    >
      {article && (
        <>
          <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-black/[0.06] dark:border-white/10">
            <div>
              <div className="text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0] mb-1">
                {article.publishedDisplay} · {article.readTime}
              </div>
              <h1 id="blog-article-dialog-title" className="font-display text-xl font-bold tracking-tight">
                {article.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 hover:bg-black/5 dark:hover:bg-white/10 text-[#60645E] dark:text-[#9BA3A0] hover:text-[#111916] dark:hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-6 overflow-y-auto max-h-[calc(85vh-96px)] space-y-5 text-sm leading-relaxed text-[#60645E] dark:text-[#9BA3A0]">
            <p className="text-[#111310] dark:text-[#F3F5F4] font-medium">{article.excerpt}</p>
            <p>{article.summaryAnswer}</p>

            <div className="rounded-2xl bg-[#F5FAF6] dark:bg-[#16201A] border border-emerald-500/20 p-5">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-800 dark:text-[#34D399] mb-3">
                Key Architectural Takeaways
              </div>
              <ul className="space-y-2 list-disc pl-5 text-[#111310] dark:text-[#E2E8F0]">
                {article.takeaways.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] dark:border-white/10">
              <a
                href={`/blog/${article.slug}`}
                className="text-xs font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:underline"
              >
                Read full playbook →
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs font-semibold hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-colors"
              >
                <span>Discuss with MetricDevs</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
};

interface BlogCardItemProps {
  article: BlogArticleData;
  isStack?: boolean;
  onSelect: (article: BlogArticleData) => void;
}

const BlogCardItem: React.FC<BlogCardItemProps> = ({ article, isStack = false, onSelect }) => {
  return (
    <div
      className={`group relative flex flex-col justify-between text-left p-5 sm:p-6 rounded-2xl transition-colors duration-200 ${article.tintBg} dark:!bg-[#121815] dark:!border-white/[0.08] hover:dark:!border-emerald-500/40 ${isStack ? "w-[320px] h-[435px]" : "w-full h-auto min-h-0"
        }`}
      style={{
        border: `1px solid ${article.borderColor}`,
        boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.03), 0 0 1px 1px rgba(0, 0, 0, 0.04)",
      }}
    >
      <div>
        <div className="flex items-center gap-3.5 mb-3.5">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border ${article.iconTileBg} ${article.iconTileBorder} dark:!bg-white/[0.06] dark:!border-white/10`}
          >
            <BlogIcon type={article.iconType} className="w-8 h-8" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0] block mb-0.5">
              {article.publishedDisplay} · {article.readTime}
            </span>
            <h3 className="text-[16px] sm:text-[17px] font-bold text-[#111310] dark:text-[#F3F5F4] tracking-tight leading-snug">
              {article.title}
            </h3>
          </div>
        </div>

        <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#60645E] dark:text-[#9BA3A0]">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-black/[0.05] dark:border-white/[0.08]">
        <button
          type="button"
          onClick={() => onSelect(article)}
          className="w-full flex items-center justify-between text-xs font-mono font-semibold text-[#111310] dark:text-[#F3F5F4] hover:text-emerald-700 dark:hover:text-[#34D399] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D6B3C] focus-visible:ring-offset-2 rounded-lg"
        >
          <span>Read article</span>
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 dark:bg-[#1A231E] border border-black/10 dark:border-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-center text-[#111310] dark:text-[#F3F5F4] transition-all duration-200 group-hover:border-black/25 group-hover:bg-white group-hover:shadow-md group-hover:dark:bg-[#222E27] group-hover:dark:border-emerald-500/40">
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  );
};

const CARD_WIDTH = 320;
const CARD_HEIGHT = 435;
const OVERLAP_DESKTOP = 34;
const PUSH_OFFSET = 44;

interface BlogHoverStackRowProps {
  articles: BlogArticleData[];
  onSelect: (article: BlogArticleData) => void;
}

const BlogHoverStackRow: React.FC<BlogHoverStackRowProps> = ({ articles, onSelect }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalWidth = useMemo(() => {
    return CARD_WIDTH * 3 - OVERLAP_DESKTOP * 2;
  }, []);

  const restingTransforms = useMemo(() => {
    const baseSpacing = CARD_WIDTH - OVERLAP_DESKTOP;
    const centerOffset = ((3 - 1) * baseSpacing) / 2;
    const baseRotations = [-2, 0, 2];

    return articles.map((_, i) => ({
      x: i * baseSpacing - centerOffset,
      rotate: baseRotations[i] ?? 0,
    }));
  }, [articles]);

  const activeTransforms = useMemo(() => {
    if (activeIndex === null) return null;
    return articles.map((_, i) => {
      const rest = restingTransforms[i];
      if (i === activeIndex) {
        return {
          x: rest.x,
          y: -24,
          rotate: 0,
          scale: 1.025,
          zIndex: 50,
          shadow: "0 28px 56px -12px rgba(16, 185, 129, 0.16), 0 0 1px 1px rgba(0, 0, 0, 0.08)",
        };
      }
      const isLeft = i < activeIndex;
      const pushDirection = isLeft ? -1 : 1;

      return {
        x: rest.x + pushDirection * PUSH_OFFSET,
        y: 0,
        rotate: rest.rotate * 0.7,
        scale: 0.99,
        zIndex: 10 + i,
        shadow: "0 4px 16px -2px rgba(0, 0, 0, 0.04), 0 0 1px 1px rgba(0, 0, 0, 0.04)",
      };
    });
  }, [activeIndex, articles, restingTransforms]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center select-none"
      style={{
        width: `${totalWidth}px`,
        height: `${CARD_HEIGHT + 36}px`,
      }}
      onMouseLeave={() => setActiveIndex(null)}
    >
      {articles.map((article, index) => {
        const rest = restingTransforms[index];
        const active = activeTransforms ? activeTransforms[index] : null;

        const currentX = active ? active.x : rest.x;
        const currentY = active ? active.y : 0;
        const currentRotate = active ? active.rotate : rest.rotate;
        const currentScale = active ? active.scale : 1;
        const currentZ = active ? active.zIndex : 10 + index;
        const currentShadow = active
          ? active.shadow
          : "0 6px 24px -4px rgba(0, 0, 0, 0.05), 0 0 1px 1px rgba(0, 0, 0, 0.04)";

        return (
          <div
            key={article.id}
            className="absolute top-4 will-change-transform outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
            tabIndex={0}
            style={{
              transform: `translate3d(${currentX}px, ${currentY}px, 0) rotate(${currentRotate}deg) scale(${currentScale})`,
              transformOrigin: "50% 90%",
              zIndex: currentZ,
              boxShadow: currentShadow,
              borderRadius: "1rem",
              transition:
                "transform 380ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setActiveIndex(null);
              }
            }}
          >
            <BlogCardItem article={article} isStack onSelect={onSelect} />
          </div>
        );
      })}
    </div>
  );
};

export const BlogSection: React.FC = () => {
  const [isHoverStackEnabled, setIsHoverStackEnabled] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticleData | null>(null);

  useEffect(() => {
    const checkEnvironment = () => {
      const isDesktop = window.innerWidth >= 1024;
      const hasFineHover =
        window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? false;
      const prefersReducedMotion =
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

      setIsHoverStackEnabled(isDesktop && hasFineHover && !prefersReducedMotion);
    };

    checkEnvironment();
    window.addEventListener("resize", checkEnvironment);
    return () => window.removeEventListener("resize", checkEnvironment);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-transparent pt-20 pb-20 sm:pt-24 sm:pb-28 border-t border-black/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full bg-[#10B981] inline-block shadow-[0_0_8px_rgba(16,185,129,0.7)]"
              aria-hidden="true"
            />
            <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#111310] dark:text-[#F3F5F4]">
              FROM THE BLOG
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] leading-[1.14] max-w-3xl mb-5">
            AI, explained and applied.
          </h2>

          <p className="text-[#60645E] dark:text-[#9BA3A0] text-base sm:text-lg max-w-[720px] leading-relaxed font-normal mb-4">
            Insights on production agent architectures, enterprise security, and applied AI systems.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="/blog"
              className="text-xs font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:text-emerald-950 dark:hover:text-emerald-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View all 6 articles</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="/services"
              className="text-xs font-mono font-semibold text-[#60645E] dark:text-[#9BA3A0] hover:text-[#111310] dark:hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Explore all AI services</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Card Presentation */}
        {isHoverStackEnabled ? (
          <div className="flex justify-center items-center w-full">
            <BlogHoverStackRow articles={BLOG_ARTICLES} onSelect={setSelectedArticle} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {BLOG_ARTICLES.map((article) => (
              <BlogCardItem
                key={article.id}
                article={article}
                isStack={false}
                onSelect={setSelectedArticle}
              />
            ))}
          </div>
        )}
      </div>

      <BlogArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  );
};
