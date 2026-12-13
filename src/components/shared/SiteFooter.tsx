import React, { useState } from 'react';
import metricdevsLogo from '../../../assets/metricdevs-logo.png';
import { SITE_CONFIG } from '../../config/site';
import { PrivacyModal } from './PrivacyModal';

interface SiteFooterProps {
  onOpenBookCall?: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onOpenBookCall }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer
        id="site-footer"
        className="border-t border-black/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-[#0A0E0C]/95 py-16 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-black/[0.06] dark:border-white/[0.08]">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <a href="/" className="inline-flex items-center gap-3 group focus:outline-none">
              <img
                src={metricdevsLogo}
                alt="MetricDevs Logo"
                width={75}
                height={32}
                className="h-8 w-auto object-contain"
              />
              <div className="h-6 w-px bg-[#0B2341]/20 dark:bg-white/20" />
              <div className="flex flex-col">
                <div className="font-display font-bold text-xl text-[#0B2341] dark:text-[#F3F5F4] tracking-tight leading-tight">
                  Metric<span className="text-[#047857] dark:text-[#26D07C]">Devs</span>
                </div>
                <div className="text-[9.5px] font-mono tracking-[0.14em] uppercase text-[#60645E] dark:text-[#9BA3A0]">
                  BUILD <span className="text-[#047857] dark:text-[#26D07C]">•</span> AUTOMATE{' '}
                  <span className="text-[#047857] dark:text-[#26D07C]">•</span> SCALE
                </div>
              </div>
            </a>

            <p className="text-xs font-mono text-[#60645E] dark:text-[#A3ABA8] mt-3">
              MetricDevs.com — Enterprise AI &amp; Automation Solutions
            </p>
            <p className="text-xs text-[#60645E] dark:text-[#9BA3A0] mt-2 max-w-sm leading-relaxed">
              Strategy through deployment — fully built, battle-tested, done right, and delivered fast.
              Direct email:{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-emerald-800 dark:text-[#34D399] font-semibold hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <div className="text-xs font-mono uppercase font-semibold text-[#111310] dark:text-[#F3F5F4] mb-3">
              Navigation
            </div>
            <div className="flex flex-col space-y-2 text-xs font-mono text-[#60645E] dark:text-[#9BA3A0]">
              <a className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors" href="/#why-it-works">
                Why It Works
              </a>
              <a className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors" href="/services">
                Services Catalog
              </a>
              <a className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors" href="/#blog">
                Blog &amp; Insights
              </a>
              <a className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors" href="/contact">
                Contact Us
              </a>
            </div>
          </div>

          {/* Connect Column */}
          <div>
            <div className="text-xs font-mono uppercase font-semibold text-[#111310] dark:text-[#F3F5F4] mb-3">
              Connect &amp; Schedule
            </div>
            <div className="flex flex-col space-y-2 text-xs font-mono text-[#60645E] dark:text-[#9BA3A0]">
              <a
                className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors"
                href={`mailto:${SITE_CONFIG.email}`}
              >
                {SITE_CONFIG.email}
              </a>
              {onOpenBookCall ? (
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="text-left text-emerald-800 dark:text-[#34D399] font-semibold hover:underline cursor-pointer"
                >
                  Book a Strategy Call →
                </button>
              ) : (
                <a
                  className="text-emerald-800 dark:text-[#34D399] font-semibold hover:underline"
                  href="/contact#book"
                >
                  Book a Strategy Call →
                </a>
              )}
              <a
                className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors"
                href="/contact"
              >
                Send Project Inquiry →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0] gap-4">
          <div>© 2026 MetricDevs.com. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a
              className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors"
              href={`mailto:${SITE_CONFIG.email}`}
            >
              {SITE_CONFIG.email}
            </a>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-emerald-800 dark:hover:text-[#34D399] transition-colors cursor-pointer"
            >
              Privacy &amp; Terms
            </button>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
};
