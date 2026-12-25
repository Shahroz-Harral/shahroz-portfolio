import React, { useState, lazy, Suspense } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import metricdevsLogo from '../../../assets/metricdevs-logo.webp';
import { SITE_CONFIG, buildWhatsAppUrl } from '../../config/site';

const PrivacyModal = lazy(() =>
  import('./PrivacyModal').then((m) => ({ default: m.PrivacyModal }))
);

interface SiteFooterProps {
  onOpenBookCall?: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onOpenBookCall }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer
        id="site-footer"
        className="reveal relative bg-[var(--surface)] border-t border-[var(--line)] pt-16 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
      >
        <div className="max-w-[1280px] mx-auto">
          {/* 5-Column Automara Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--line)]">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a href="/" className="inline-flex items-center gap-2.5 group focus:outline-none mb-4">
                <span className="w-9 h-9 rounded-xl bg-[#D4FF3F] border border-[#111111]/10 flex items-center justify-center p-1.5">
                  <img
                    src={metricdevsLogo}
                    alt="MetricDevs Logo"
                    width={160}
                    height={68}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </span>
                <span className="font-display font-bold text-xl text-[var(--heading)] tracking-tight">
                  MetricDevs
                </span>
              </a>

              <p className="text-sm text-[var(--text)] leading-relaxed max-w-xs mb-4">
                Custom AI assistants, voice receptionists, automated workflows, and software engineered for measurable business impact.
              </p>

              <div className="flex flex-col items-start gap-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-xs font-mono font-bold text-[var(--hl-text)] hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={buildWhatsAppUrl("Hi MetricDevs! I'd like to discuss an AI project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#15803D] dark:text-[#25D366] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <div className="text-xs font-mono uppercase font-bold tracking-wider text-[var(--heading)] mb-4">
                Company
              </div>
              <div className="flex flex-col space-y-2.5 text-sm text-[var(--text)]">
                <a className="hover:text-[var(--heading)] transition-colors" href="/#why">
                  Why MetricDevs
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#process">
                  Our Process
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#case-studies">
                  Pilot Builds
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/contact">
                  Contact Us
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-2">
              <div className="text-xs font-mono uppercase font-bold tracking-wider text-[var(--heading)] mb-4">
                Services
              </div>
              <div className="flex flex-col space-y-2.5 text-sm text-[var(--text)]">
                <a className="hover:text-[var(--heading)] transition-colors" href="/services">
                  All AI Services
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#services">
                  AI Agents &amp; Chatbots
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#services">
                  AI Voice Agents
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#integrations">
                  Integrations
                </a>
              </div>
            </div>

            {/* Resources Column */}
            <div className="lg:col-span-2">
              <div className="text-xs font-mono uppercase font-bold tracking-wider text-[var(--heading)] mb-4">
                Resources
              </div>
              <div className="flex flex-col space-y-2.5 text-sm text-[var(--text)]">
                <a className="hover:text-[var(--heading)] transition-colors" href="/blog">
                  Blog &amp; Playbooks
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#demo">
                  Interactive Demo
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#roi">
                  ROI Calculator
                </a>
                <a className="hover:text-[var(--heading)] transition-colors" href="/#faq">
                  FAQ
                </a>
              </div>
            </div>

            {/* Strategy Call / Custom Pricing Column */}
            <div className="lg:col-span-2">
              <div className="text-xs font-mono uppercase font-bold tracking-wider text-[var(--heading)] mb-4">
                Custom Pricing
              </div>
              <p className="text-xs text-[var(--text)] leading-relaxed mb-4">
                Every workflow is scoped transparently after a free 30-minute audit.
              </p>
              {onOpenBookCall ? (
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <a
                  href="/contact#book"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Book a Call</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Giant Gradient-Faded Display Wordmark */}
          <div
            className="select-none pointer-events-none py-6 sm:py-8 text-center overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="font-display font-extrabold tracking-[-0.04em] leading-[0.88] text-[clamp(3.75rem,15vw,13.5rem)] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, var(--line-strong) 0%, transparent 92%)',
              }}
            >
              MetricDevs
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-4 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[var(--muted)] gap-4">
            <div>© 2026 MetricDevs.com. All rights reserved.</div>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <a
                className="hover:text-[#15803D] dark:hover:text-[#25D366] transition-colors inline-flex items-center gap-1"
                href={buildWhatsAppUrl("Hi MetricDevs! I'd like to learn about your services.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                className="hover:text-[var(--heading)] transition-colors"
                href={`mailto:${SITE_CONFIG.email}`}
              >
                {SITE_CONFIG.email}
              </a>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="hover:text-[var(--heading)] transition-colors cursor-pointer"
              >
                Privacy &amp; Terms
              </button>
            </div>
          </div>
        </div>
      </footer>

      {privacyOpen && (
        <Suspense fallback={null}>
          <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        </Suspense>
      )}
    </>
  );
};
