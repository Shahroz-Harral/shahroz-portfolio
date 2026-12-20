import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FEATURED_HOME_POSTS } from '../data/blogPosts';

export const BlogSection: React.FC = () => {
  const posts = FEATURED_HOME_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      aria-labelledby="home-blog-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--bg)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="mb-4">
              <span className="eyebrow">BLOG &amp; PLAYBOOKS</span>
            </div>
            <h2
              id="home-blog-heading"
              className="h2-automara text-[var(--heading)]"
            >
              Latest insights on AI &amp; automation
            </h2>
          </div>

          <a href="/blog" className="btn-x btn-x--ghost w-fit shrink-0">
            <span>View All 6 Posts</span>
            <span className="btn-x__icon" aria-hidden="true">
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </div>

        {/* Asymmetric 3-Column Grid with Editorial Cover Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {posts.map((post, idx) => {
            const isFeatured = idx === 0;
            return (
              <article
                key={post.id}
                className={`${
                  isFeatured ? 'lg:col-span-6' : 'lg:col-span-3'
                } group rounded-[20px] bg-[var(--card)] border border-[var(--line)] overflow-hidden flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs`}
              >
                <div>
                  <a
                    href={`/blog/${post.slug}`}
                    className="relative block overflow-hidden bg-[var(--card-2)] border-b border-[var(--line)]"
                  >
                    <img
                      src={post.coverImage}
                      srcSet={`${post.coverImage.replace(/\.webp$/, '-640w.webp')} 640w, ${post.coverImage} 1200w`}
                      sizes={
                        isFeatured
                          ? '(max-width: 1023px) 100vw, 50vw'
                          : '(max-width: 1023px) 100vw, 25vw'
                      }
                      alt={post.coverAlt}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        isFeatured ? 'aspect-[16/9]' : 'aspect-[16/10]'
                      }`}
                    />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#111111]/90 dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-[11px] font-bold">
                      {post.category}
                    </span>
                  </a>

                  <div className="p-6">
                    <div className="text-xs text-[var(--muted)] mb-2">
                      <time dateTime={post.publishedAt}>{post.publishedDisplay}</time> · {post.readTime}
                    </div>
                    <h3
                      className={`font-display font-bold text-[var(--heading)] leading-snug mb-2.5 group-hover:text-[var(--hl-text)] transition-colors ${
                        isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
                      }`}
                    >
                      <a
                        href={`/blog/${post.slug}`}
                        className="focus:outline-none focus-visible:underline"
                      >
                        {post.title}
                      </a>
                    </h3>
                    <p className="text-sm text-[var(--text)] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--line)] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-[var(--muted)] truncate">
                    {post.relatedServiceLabel}
                  </span>
                  <a
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[var(--heading)] group-hover:text-[var(--hl-text)] shrink-0"
                  >
                    <span>Read</span>
                    <span className="w-6 h-6 rounded-full bg-[var(--card-2)] flex items-center justify-center group-hover:bg-[#D4FF3F] group-hover:text-[#111111] transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
