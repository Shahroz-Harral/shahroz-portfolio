import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ArrowRight, ArrowUp, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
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

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] font-sans antialiased relative overflow-x-hidden transition-colors duration-200">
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

        {/* 14. Electric Lime Bottom Strategy Call CTA Banner */}
        <section
          id="cta"
          aria-labelledby="bottom-cta-heading"
          className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto relative z-10"
        >
          <div className="relative rounded-[28px] bg-[#D4FF3F] text-[#111111] p-7 sm:p-12 lg:p-14 overflow-hidden border border-[#111111]/15 shadow-lg">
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
            {/* Massive Faint Background Watermark */}
            <div
              className="pointer-events-none select-none absolute -bottom-8 left-6 font-display font-extrabold text-[84px] sm:text-[140px] leading-none text-[#111111]/[0.06] tracking-tight"
              aria-hidden="true"
            >
              AUTOPILOT
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7 text-left">
                <div className="inline-flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#111111] mb-4">
                  <span className="w-7 h-0.5 bg-[#111111]" aria-hidden="true" />
                  <span>FREE 30-MINUTE STRATEGY CALL</span>
                </div>

                <h2
                  id="bottom-cta-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[#111111] mb-5"
                >
                  Ready to put your business on autopilot?
                </h2>

                <p className="text-sm sm:text-base text-[#111111]/80 max-w-xl mb-7 leading-relaxed">
                  Walk through your workflows with an engineer and get custom pricing scoped transparently around your exact systems.
                </p>

                <div className="flex flex-wrap items-center gap-5 mb-6">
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

                  <a
                    href="/contact"
                    className="px-5 py-3 rounded-full border-2 border-[#111111] text-xs sm:text-sm font-bold text-[#111111] hover:bg-[#111111] hover:text-[#D4FF3F] transition-colors"
                  >
                    Request Custom Pricing →
                  </a>
                </div>

                <div className="flex flex-wrap gap-5 text-xs font-bold text-[#111111]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    100% free consultation
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    No obligation
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Reply within 1 business day
                  </span>
                </div>
              </div>

              {/* Right Neo-Brutalist Agenda Card */}
              <div className="lg:col-span-5">
                <div className="neo-card rounded-[22px] bg-white text-[#111111] p-6">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-black/10">
                    <div>
                      <div className="text-sm font-bold">30-Min Architecture Call</div>
                      <div className="text-[11px] font-mono text-[#55554F]">
                        With MetricDevs Engineering
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#12A150]">
                      <span className="w-2 h-2 rounded-full bg-[#12A150] animate-pulse" />
                      Open this week
                    </span>
                  </div>

                  <div className="space-y-3 mb-5">
                    {[
                      { mins: '10 min', step: 'Audit current call, chat & admin bottlenecks' },
                      { mins: '15 min', step: 'Map AI agents, integrations & human oversight' },
                      { mins: '5 min', step: 'Clear sprint timeline & custom scope estimate' },
                    ].map((item) => (
                      <div key={item.mins} className="flex items-center gap-3 text-xs">
                        <span className="px-2.5 py-1 rounded-full bg-[#111111] text-[#D4FF3F] font-mono font-bold shrink-0">
                          {item.mins}
                        </span>
                        <span className="font-medium text-[#111111]">{item.step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F5F5F0] border border-black/10 text-xs">
                    <span className="font-bold block mb-0.5">You leave with:</span>
                    <span className="text-[#55554F]">
                      A tailored automation blueprint &amp; transparent project quote.
                    </span>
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
