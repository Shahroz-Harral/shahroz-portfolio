import React from 'react';
import {
  ArrowRight,
  Bot,
  GitBranch,
  MessageSquare,
  PhoneCall,
  Users,
  Megaphone,
  FileText,
  BarChart3,
  Code2,
  Mail,
  Check,
  Sparkles,
} from 'lucide-react';
import type { ServiceIconKey } from '../../data/servicesData';
import { SITE_CONFIG } from '../../config/site';

export const ServiceGlyph: React.FC<{
  iconKey: ServiceIconKey;
  className?: string;
}> = ({ iconKey, className = 'w-5 h-5' }) => {
  switch (iconKey) {
    case 'agents':
      return <Bot className={className} aria-hidden="true" />;
    case 'workflow':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'chatbots':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'voice':
      return <PhoneCall className={className} aria-hidden="true" />;
    case 'crm':
      return <Users className={className} aria-hidden="true" />;
    case 'marketing':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'documents':
      return <FileText className={className} aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'development':
      return <Code2 className={className} aria-hidden="true" />;
  }
};

export const ScribbleWord: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <span className="relative inline-block text-[var(--hl-text)]">
    <span className="relative z-10">{children}</span>
    <svg
      viewBox="0 0 220 28"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -bottom-1.5 left-0 w-full h-3.5 text-[#D4FF3F] dark:text-[#D4FF3F]/80"
      aria-hidden="true"
    >
      <path
        d="M3 19C54 7 148 5 217 15"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  </span>
);

interface ServiceConsultationCtaProps {
  watermark?: string;
  heading: string;
  subtitle?: string;
  onOpenBookCall: () => void;
}

export const ServiceConsultationCta: React.FC<ServiceConsultationCtaProps> = ({
  watermark = 'HELP?',
  heading,
  subtitle = 'Book a free 30-minute call and we will recommend the cleanest automation roadmap for your workflow.',
  onOpenBookCall,
}) => {
  return (
    <section className="relative w-full py-12 sm:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[26px] sm:rounded-[32px] bg-[#D4FF3F] text-[#111111] border border-[#111111]/12 p-7 sm:p-12 lg:p-16 overflow-hidden">
          {/* Subtle Watermark */}
          <div
            className="pointer-events-none select-none font-display font-extrabold text-[clamp(4.5rem,14vw,11rem)] leading-none tracking-[-0.04em] text-[#111111]/[0.06] absolute -bottom-4 right-6"
            aria-hidden="true"
          >
            {watermark}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111]/10 text-[#111111] text-xs font-mono font-bold mb-5">
                <span className="w-2 h-2 rounded-full bg-[#12A150]" aria-hidden="true" />
                <span>Serving Canada &amp; clients worldwide</span>
              </div>

              <h2 className="h2-automara text-[#111111] mb-4">{heading}</h2>
              <p className="text-base sm:text-[17.5px] text-[#111111]/80 leading-relaxed max-w-xl mb-7">
                {subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-7">
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="btn-x !bg-[#111111] !text-white"
                >
                  <span>Book a Free Call</span>
                  <span
                    className="btn-x__icon !bg-[#D4FF3F] !text-[#111111]"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/75 hover:bg-white text-[#111111] text-sm font-semibold border border-[#111111]/15 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#111111]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 stroke-[2.6]" aria-hidden="true" />
                  100% free
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 stroke-[2.6]" aria-hidden="true" />
                  No commitment
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 stroke-[2.6]" aria-hidden="true" />
                  30-day money-back guarantee
                </span>
              </div>
            </div>

            {/* Right Interactive Strategist Card + Spinning Badge */}
            <div className="relative">
              {/* Rotating Circular SVG Seal */}
              <div
                className="hidden sm:flex absolute -top-7 -right-4 z-20 w-24 h-24 rounded-full bg-[#111111] text-[#D4FF3F] items-center justify-center shadow-lg pointer-events-none"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-[88px] h-[88px] animate-orbit-spin-slow"
                >
                  <defs>
                    <path
                      id="cta-circle-path"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    fill="#D4FF3F"
                    fontSize="8.6"
                    fontWeight="800"
                    letterSpacing="1.65"
                    textLength="232"
                  >
                    <textPath href="#cta-circle-path">
                      BOOK A FREE CALL • BOOK A FREE CALL •
                    </textPath>
                  </text>
                </svg>
                <Sparkles className="w-4 h-4 text-[#D4FF3F] absolute" />
              </div>

              <div className="neo-card rounded-[24px] bg-white text-[#111111] p-6 sm:p-7">
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#111111]/10">
                  <div className="w-11 h-11 rounded-full bg-[#111111] text-[#D4FF3F] font-mono font-bold text-sm flex items-center justify-center shrink-0">
                    HR
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111111]">
                      Harral · Automation Lead
                    </div>
                    <div className="text-xs text-[#55554F] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#12A150]" />
                      Online · replies within 24h
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm mb-5">
                  <div className="rounded-2xl rounded-tl-sm bg-[#F5F5F0] px-4 py-3 text-[#111111] max-w-[90%]">
                    Hi! Where does your team lose the most repetitive hours each week?
                  </div>
                  <div className="rounded-2xl rounded-tr-sm bg-[#111111] text-white px-4 py-3 ml-auto max-w-[85%]">
                    Missed leads, manual follow-ups, and invoice sorting.
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-[#D4FF3F] px-4 py-3 text-[#111111] font-medium max-w-[92%]">
                    We can automate all three in 2–4 weeks with full code ownership. Let&apos;s map it out.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="w-full py-3 rounded-full bg-[#111111] hover:bg-[#2A2A2A] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Schedule Your 30-Min Strategy Call →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ServicesBigMarquee: React.FC<{ onOpenBookCall?: () => void }> = ({
  onOpenBookCall,
}) => {
  const items = Array.from({ length: 6 });

  const content = (
    <div className="flex w-max animate-marquee-fast items-center gap-10">
      {items.map((_, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-10 font-display font-extrabold text-[clamp(2rem,4.5vw,3.5rem)] tracking-tight text-[var(--heading)] whitespace-nowrap"
        >
          <span>Let&apos;s automate your business</span>
          <span className="text-[var(--hl-text)]" aria-hidden="true">
            ★
          </span>
          <span className="text-[var(--hl-text)]">Book a free call</span>
          <span className="text-[var(--heading)]/40" aria-hidden="true">
            ★
          </span>
        </span>
      ))}
    </div>
  );

  if (onOpenBookCall) {
    return (
      <div className="border-t border-[var(--line)] bg-[var(--bg)] py-10 overflow-hidden">
        <button
          type="button"
          onClick={onOpenBookCall}
          className="w-full text-left cursor-pointer hover:opacity-85 transition-opacity focus:outline-none"
          aria-label="Book a free automation call"
        >
          {content}
        </button>
      </div>
    );
  }

  return (
    <a
      href="/contact#book"
      className="block border-t border-[var(--line)] bg-[var(--bg)] py-10 overflow-hidden hover:opacity-85 transition-opacity"
    >
      {content}
    </a>
  );
};
