import React, { useState, lazy, Suspense } from 'react';
import { MessageSquare } from 'lucide-react';
import { SiteHeader } from './shared/SiteHeader';
import { SiteFooter } from './shared/SiteFooter';
import { HeroSection } from './HeroSection';
import { BusinessProblemsSection } from './BusinessProblemsSection';
import { BusinessImpactSection } from './BusinessImpactSection';
import { InteractiveDemoSection } from './InteractiveDemoSection';
import { CaseStudiesSection } from './CaseStudiesSection';
import { HumanOversightSection } from './HumanOversightSection';
import { WhyItWorksSection } from './WhyItWorksSection';
import { ServicesSection } from './ServicesSection';
import { BlogSection } from './BlogSection';
import { SITE_CONFIG } from '../config/site';

const CalendlyModal = lazy(() =>
  import('./shared/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const AriaDrawer = lazy(() =>
  import('./shared/AriaDrawer').then((m) => ({ default: m.AriaDrawer }))
);

export const HomePage: React.FC = () => {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [ariaOpen, setAriaOpen] = useState(false);

  return (
    <div className="bg-[#FCFCFB] dark:bg-[#0A0E0C] text-[#111310] dark:text-[#F3F5F4] font-sans antialiased selection:bg-moss selection:text-white relative overflow-x-hidden transition-colors duration-200">
      {/* Atmospheric Swiss Grid & Mist */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-swiss-grid max-w-7xl mx-auto border-x border-black/[0.04] dark:border-white/[0.04]"
        aria-hidden="true"
      />
      <div
        className="fixed -top-24 -left-48 w-[520px] h-[720px] rounded-full pointer-events-none z-0 bg-gradient-to-br from-[#E6EFE2]/60 via-[#F2F8EE]/40 to-transparent dark:from-emerald-950/25 dark:via-emerald-900/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="fixed top-1/3 -right-48 w-[620px] h-[820px] rounded-full pointer-events-none z-0 bg-gradient-to-bl from-[#EBF3ED]/50 via-[#E4EFEA]/30 to-transparent dark:from-teal-950/20 dark:via-emerald-950/10 blur-3xl"
        aria-hidden="true"
      />

      <SiteHeader
        activePage="home"
        onOpenBookCall={() => setCalendlyOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main>
        <HeroSection onBookCallClick={() => setCalendlyOpen(true)} />

        <BusinessProblemsSection />

        <section id="services" className="relative w-full overflow-hidden border-t border-black/[0.04]">
          <ServicesSection />
        </section>

        <InteractiveDemoSection onOpenBookCall={() => setCalendlyOpen(true)} />

        <CaseStudiesSection />

        <BusinessImpactSection />

        <HumanOversightSection />

        <section id="why-it-works" className="relative w-full overflow-hidden border-t border-black/[0.04]">
          <WhyItWorksSection />
        </section>

        <section id="blog" className="relative w-full">
          <BlogSection />
        </section>

        {/* Ready to Automate Your Business / Dark-Emerald Final CTA Banner */}
        <section
          id="cta"
          className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t border-black/[0.05] dark:border-white/[0.08]"
        >
          <div
            id="ready-to-talk"
            className="relative rounded-[28px] bg-gradient-to-br from-[#090C0A] via-[#0F1E17] to-[#0A130F] text-white border border-emerald-500/25 p-8 sm:p-14 text-center max-w-5xl mx-auto shadow-xl overflow-hidden"
          >
            <div
              className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[480px] h-56 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-3">
                <span
                  className="w-2 h-2 rounded-full bg-[#34D399] inline-block shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                  aria-hidden="true"
                />
                <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.22em] text-[#A7F3D0]">
                  START WITH CLARITY
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Automate Your Business?
              </h2>

              <p className="text-[#B4C5BD] text-base sm:text-lg max-w-xl mx-auto mb-8">
                Book a free discovery call and get direct architectural clarity on where AI can save time and capture more leads.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setCalendlyOpen(true)}
                  className="px-6 py-3.5 rounded-full bg-[#10B981] hover:bg-[#34D399] text-[#090C0A] text-sm font-bold transition-colors shadow-md inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Book a Strategy Call</span>
                  <span aria-hidden="true">→</span>
                </button>

                <a
                  href="/contact"
                  className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 text-sm font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Contact Us</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <p className="text-xs font-mono text-[#9BB0A6]">
                Direct email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-[#34D399] font-semibold hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>{' '}
                · Typical response within 1 business day.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyOpen(true)} />

      {/* Non-overlapping Floating Aria Assistant Trigger */}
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
