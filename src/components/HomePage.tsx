import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, CheckCircle2, FileText, MessageSquare, Sparkles } from 'lucide-react';
import { SiteHeader } from './shared/SiteHeader';
import { SiteFooter } from './shared/SiteFooter';
import { HeroSection } from './HeroSection';
import { BusinessProblemsSection } from './BusinessProblemsSection';
import { ServicesSection } from './ServicesSection';
import { TaskRibbonMarquee } from './TaskRibbonMarquee';
import { ProcessSection } from './ProcessSection';
import { StandardsBand } from './StandardsBand';
import { InteractiveDemoSection } from './InteractiveDemoSection';
import { IntegrationsOrbitSection } from './IntegrationsOrbitSection';
import { CaseStudiesSection } from './CaseStudiesSection';
import { RoiCalculatorSection } from './RoiCalculatorSection';
import { WhyItWorksSection } from './WhyItWorksSection';
import { HomeFaqSection } from './HomeFaqSection';
import { BlogSection } from './BlogSection';
import { useScrollReveal } from '../utils/useScrollReveal';

const CalendlyModal = lazy(() =>
  import('./shared/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const AriaDrawer = lazy(() =>
  import('./shared/AriaDrawer').then((m) => ({ default: m.AriaDrawer }))
);

export const HomePage: React.FC = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [ariaOpen, setAriaOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useScrollReveal();

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] font-sans antialiased relative overflow-x-clip transition-colors duration-200">
      {/* Top Scroll Progress Indicator */}
      <div className="site-scroll-progress" aria-hidden="true" />

      <SiteHeader
        activePage="home"
        onOpenBookCall={() => setCalendlyOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main>
        {/* 1. Control Center Hero + VaporType Rotating Headline */}
        <HeroSection onBookCallClick={() => setCalendlyOpen(true)} />

        {/* 2. Problem vs Solution Split */}
        <BusinessProblemsSection />

        {/* 3. 6-Tile Services Bento Grid */}
        <ServicesSection
          onOpenBookCall={() => setCalendlyOpen(true)}
          onOpenAria={() => setAriaOpen(true)}
        />

        {/* 4. Tilted Task Ribbon Marquee */}
        <TaskRibbonMarquee />

        {/* 5. 4-Step Process */}
        <ProcessSection />

        {/* 6. High-Contrast Engineering Standards Band */}
        <StandardsBand />

        {/* 7. Automara Interactive Demo */}
        <InteractiveDemoSection onOpenBookCall={() => setCalendlyOpen(true)} />

        {/* 8. Integrations Circular Orbit Hub */}
        <IntegrationsOrbitSection />

        {/* 9. Pilot Case Study & Reference Architectures */}
        <CaseStudiesSection />

        {/* 10. Interactive ROI Calculator */}
        <RoiCalculatorSection onOpenBookCall={() => setCalendlyOpen(true)} />

        {/* 11. Why Businesses Choose MetricDevs (incl. Human Oversight) */}
        <WhyItWorksSection onOpenBookCall={() => setCalendlyOpen(true)} />

        {/* 12. Home FAQ Accordion */}
        <HomeFaqSection onOpenAria={() => setAriaOpen(true)} />

        {/* 13. Asymmetric Blog Insights */}
        <BlogSection />

        {/* 14. Full-Width Electric Lime Bottom Strategy Call CTA (Automara .cta clone with Harral) */}
        <section
          id="cta"
          aria-labelledby="bottom-cta-heading"
          className="relative w-full bg-[#D4FF3F] text-[#111111] py-20 sm:py-24 lg:py-28 overflow-hidden z-10"
        >
          {/* Subtle 64px Grid Overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-25"
            style={{
              backgroundSize: '64px 64px',
              backgroundImage:
                'linear-gradient(to right, rgba(17,17,17,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.12) 1px, transparent 1px)',
            }}
            aria-hidden="true"
          />
          {/* Massive Faint AUTOPILOT Watermark */}
          <div
            className="pointer-events-none select-none absolute -bottom-10 left-6 font-display font-extrabold text-[clamp(5.5rem,18vw,17rem)] leading-none text-black/[0.06] tracking-tight"
            aria-hidden="true"
          >
            AUTOPILOT
          </div>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-20 items-center">
              {/* Left Column (.cta__main) */}
              <div className="text-left">
                <div className="inline-flex items-center gap-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[#111111] mb-4">
                  <span className="w-7 h-0.5 bg-[#111111]" aria-hidden="true" />
                  <span>FREE 30-MINUTE STRATEGY CALL</span>
                </div>

                <h2
                  id="bottom-cta-heading"
                  className="font-display text-[clamp(2.4rem,4.4vw,3.8rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#111111] mb-5"
                >
                  Ready to put your business on{' '}
                  <span className="text-[#111111]/55">autopilot?</span>
                </h2>

                <p className="text-[1.1rem] text-[#111111]/80 max-w-[460px] mb-8 leading-relaxed">
                  Walk through your workflows with an engineer and get custom pricing scoped transparently around your exact systems.
                </p>

                {/* CTA Button + Rotating Circular SVG Badge */}
                <div className="flex flex-wrap items-center gap-5 mb-8">
                  <button
                    type="button"
                    onClick={() => setCalendlyOpen(true)}
                    className="btn-x btn-x--accent"
                  >
                    <span>Book My Free Call</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>

                  {/* 104x104 Rotating Circular Badge (.spin-badge) */}
                  <button
                    type="button"
                    onClick={() => setCalendlyOpen(true)}
                    aria-label="Book a free 30-minute call"
                    className="group relative w-[104px] h-[104px] rounded-full bg-[#111111] flex items-center justify-center cursor-pointer shrink-0 shadow-md"
                  >
                    <svg
                      className="w-full h-full animate-orbit-spin-slow"
                      viewBox="0 0 100 100"
                      aria-hidden="true"
                    >
                      <defs>
                        <path
                          id="ctaSpinCircle"
                          d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                        />
                      </defs>
                      <text
                        fill="#FFFFFF"
                        fontSize="8.6"
                        fontWeight="700"
                        letterSpacing="1.65"
                      >
                        <textPath href="#ctaSpinCircle" textLength="232">
                          BOOK A FREE CALL • BOOK A FREE CALL •
                        </textPath>
                      </text>
                    </svg>
                    <span className="absolute w-11 h-11 rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110">
                      <ArrowUpRight className="w-5 h-5 stroke-[2.4]" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                {/* 3 Check Perks */}
                <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-[0.9rem] font-semibold text-[#111111]">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    100% free
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    No commitment
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                    Reply within 24h
                  </span>
                </div>
              </div>

              {/* Right Neo-Brutalist Card (.cta__book — Harral replacing David) */}
              <div className="lg:justify-self-end w-full max-w-[460px]">
                <div className="neo-card rounded-[24px] bg-white text-[#111111] p-7 text-[0.85rem]">
                  <div className="flex items-center gap-3.5 pb-5 mb-5 border-b border-black/[0.08]">
                    <span className="w-[52px] h-[52px] rounded-full bg-[#B8A6FF] text-[#111111] font-display font-bold text-base flex items-center justify-center shrink-0">
                      HA
                    </span>
                    <div>
                      <b className="block text-[1.05rem] font-bold text-[#111111]">
                        Your 30-min call with Harral
                      </b>
                      <span className="text-xs text-[#55554F]">
                        Automation strategist · MetricDevs
                      </span>
                    </div>
                  </div>

                  <div className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-[#8C8C84] mb-3.5">
                    WHAT WE&apos;LL COVER
                  </div>

                  <div className="relative space-y-4 mb-5">
                    <div
                      className="absolute left-[27px] top-3 bottom-3 border-l-2 border-dashed border-black/15"
                      aria-hidden="true"
                    />
                    {[
                      {
                        mins: '10 min',
                        title: 'Review your workflows',
                        sub: 'Where your team loses the most time',
                      },
                      {
                        mins: '15 min',
                        title: 'Find your top 3 automations',
                        sub: 'Ranked by hours saved and ROI',
                      },
                      {
                        mins: '5 min',
                        title: 'Get your savings estimate',
                        sub: 'Clear numbers, no sales pitch',
                      },
                    ].map((item) => (
                      <div key={item.mins} className="relative z-10 flex items-start gap-3">
                        <span className="w-14 py-1 rounded-full bg-[#111111] text-[#D4FF3F] text-[0.72rem] font-bold text-center shrink-0">
                          {item.mins}
                        </span>
                        <div>
                          <div className="font-bold text-[#111111] leading-snug">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#55554F]">{item.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Gift Box (.cta__gift) */}
                  <div className="p-3.5 rounded-[14px] bg-[#F5F5F0] flex items-center gap-3">
                    <span className="w-[42px] h-[42px] rounded-xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#55554F]">
                        You leave with
                      </div>
                      <div className="font-bold text-[#111111]">
                        A personalised automation roadmap (PDF)
                      </div>
                    </div>
                  </div>

                  {/* Availability Footer */}
                  <div className="mt-4 flex items-center gap-2 text-[#12A150] text-[0.8rem] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#12A150] animate-pulse" />
                    <span>4 slots left this week</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Big Text Marquee Above Footer */}
        <a
          href="/contact#book"
          className="block w-full py-10 sm:py-12 overflow-hidden group border-t border-[var(--line)] bg-[var(--bg)]"
        >
          <div className="flex w-max animate-marquee">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-8 px-6 font-display font-extrabold text-[clamp(2.5rem,7vw,6.25rem)] leading-none tracking-tight text-[var(--ink)] opacity-15 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap"
              >
                <span>Let&apos;s automate your business</span>
                <Sparkles className="w-10 h-10 text-[var(--hl-text)] shrink-0" aria-hidden="true" />
                <span>Book a free call</span>
                <Sparkles className="w-10 h-10 text-[var(--hl-text)] shrink-0" aria-hidden="true" />
              </span>
            ))}
          </div>
        </a>
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyOpen(true)} />

      {/* Back to Top Button (appears after scrolling > 700px) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-24 z-40 w-12 h-12 rounded-full bg-[var(--ink)] text-[var(--bg)] border border-[var(--line-strong)] shadow-xl flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      {/* Floating Aria Advisor Trigger */}
      <aside className="fixed bottom-6 right-6 z-40" id="floating-aria">
        <button
          type="button"
          onClick={() => setAriaOpen(true)}
          aria-label="Open Aria AI Architecture Advisor"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#D4FF3F] text-[#111111] border-2 border-[#111111] shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4FF3F] cursor-pointer"
        >
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-[#111111] text-white text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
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
