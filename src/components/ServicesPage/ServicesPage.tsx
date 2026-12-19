import React, { useState, lazy, Suspense } from 'react';
import { MessageSquare } from 'lucide-react';
import { SiteHeader } from '../shared/SiteHeader';
import { SiteFooter } from '../shared/SiteFooter';
import { ServicesPageHero } from './ServicesPageHero';
import { ServicesBentoGrid } from './ServicesBentoGrid';
import { WhyChooseMetricDevsSection } from './WhyChooseMetricDevsSection';
import { HowWeWorkSection } from './HowWeWorkSection';
import { ServicesFaqSection } from './ServicesFaqSection';
import { ServicesCtaSection } from './ServicesCtaSection';

const CalendlyModal = lazy(() =>
  import('../shared/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const AriaDrawer = lazy(() =>
  import('../shared/AriaDrawer').then((m) => ({ default: m.AriaDrawer }))
);

export const ServicesPage: React.FC = () => {
  const [ariaOpen, setAriaOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);

  return (
    <div className="bg-[#FCFCFB] dark:bg-[#0A0E0C] text-[#111916] dark:text-[#F3F5F4] font-sans antialiased selection:bg-emerald-600 selection:text-white relative overflow-x-hidden min-h-screen flex flex-col justify-between transition-colors duration-200">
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
        activePage="services"
        onOpenBookCall={() => setCalendlyOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main className="relative z-10 flex-1">
        <ServicesPageHero />
        <ServicesBentoGrid />
        <WhyChooseMetricDevsSection />
        <HowWeWorkSection />
        <ServicesFaqSection />
        <ServicesCtaSection onOpenBookCall={() => setCalendlyOpen(true)} />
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
