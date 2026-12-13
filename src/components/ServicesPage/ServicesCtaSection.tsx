import React from 'react';
import { Mail } from 'lucide-react';

interface ServicesCtaSectionProps {
  onOpenBookCall?: () => void;
}

export const ServicesCtaSection: React.FC<ServicesCtaSectionProps> = ({ onOpenBookCall }) => {
  return (
    <section className="relative w-full py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#D5F2E2] via-[#E7F7EE] to-[#DDF4E7] dark:from-[#0E1B15] dark:via-[#12231B] dark:to-[#0B1510] border border-emerald-500/20 dark:border-emerald-500/30 p-8 sm:p-12 md:p-16 text-center shadow-sm overflow-hidden">
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <svg className="absolute -top-10 -left-10 w-48 h-48 text-emerald-600/20" viewBox="0 0 160 160" fill="none">
              <path d="M10 150 C 40 80, 80 40, 150 10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="80" cy="80" r="3" className="fill-emerald-500" />
            </svg>
            <svg className="absolute -bottom-10 -right-10 w-56 h-56 text-emerald-600/20" viewBox="0 0 180 180" fill="none">
              <path d="M170 10 C 130 90, 90 130, 10 170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="95" cy="95" r="3.5" className="fill-emerald-500" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#111916] dark:text-white tracking-tight mb-4 font-sans leading-tight">
              Let&apos;s make work feel lighter.
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#4E5C56] dark:text-[#A7B5AF] leading-relaxed mb-8 sm:mb-10 max-w-xl mx-auto font-normal">
              Tell us what slows your business down. We&apos;ll map out a practical way to improve it.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {onOpenBookCall ? (
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs sm:text-sm font-semibold tracking-wide hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <span>Book a discovery call</span>
                  <span className="text-sm" aria-hidden="true">→</span>
                </button>
              ) : (
                <a
                  href="/contact#book"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs sm:text-sm font-semibold tracking-wide hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Book a discovery call</span>
                  <span className="text-sm" aria-hidden="true">→</span>
                </a>
              )}

              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white dark:bg-[#16201A] text-[#111916] dark:text-white border border-black/[0.08] dark:border-white/15 text-xs sm:text-sm font-semibold hover:bg-emerald-50/80 hover:dark:bg-[#1D2A22] transition-all duration-200 shadow-xs hover:scale-[1.02] active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-emerald-700 dark:text-[#34D399]" aria-hidden="true" />
                <span>Send us a message</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
