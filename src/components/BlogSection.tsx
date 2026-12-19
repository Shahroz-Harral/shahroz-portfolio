import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BlogIcon } from './shared/BlogIcon';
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
              className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)]"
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

        {/* Asymmetric 3-Column Grid (1.4fr 1fr 1fr -> 6 / 3 / 3 on 12-col grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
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
                  {/* Top Visual Header Frame */}
                  <div className="relative p-5 sm:p-6 bg-[var(--surface)] border-b border-[var(--line)] flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-[11px] font-mono font-semibold text-[var(--heading)]">
                      {post.category}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shadow-2xs transition-transform duration-300 group-hover:scale-105">
                      <BlogIcon type={post.iconType} className="w-5 h-5 !text-[#111111]" />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-[11px] font-mono text-[var(--muted)] mb-2">
                      <time dateTime={post.publishedAt}>{post.publishedDisplay}</time> · {post.readTime}
                    </div>
                    <h3
                      className={`font-display font-bold text-[var(--heading)] leading-snug mb-3 group-hover:text-[var(--hl-text)] transition-colors ${
                        isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
                      }`}
                    >
                      <a href={`/blog/${post.slug}`} className="focus:outline-none focus-visible:underline">
                        {post.title}
                      </a>
                    </h3>
                    <p className="text-sm text-[var(--text)] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[var(--line)] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[var(--muted)] truncate">
                    {post.relatedServiceLabel}
                  </span>
                  <a
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[var(--heading)] group-hover:text-[var(--hl-text)] shrink-0"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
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
