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

/**
 * Automara's signature animated hand-drawn oval scribble loop around a target word.
 * Draws smoothly via stroke-dashoffset 760 -> 0 once parent carries `.is-visible`.
 */
export const ScribbleWord: React.FC<{ children: React.ReactNode; drawn?: boolean }> = ({
  children,
  drawn = false,
}) => (
  <span className={drawn ? 'scribble scribble--drawn' : 'scribble'}>
    {children}
    <svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true">
      <path
        vectorEffect="non-scaling-stroke"
        d="M14 42 C 8 14, 186 4, 192 34 C 198 62, 36 72, 12 46 C 2 34, 44 12, 124 10"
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
  subtitle = "Book a free 30-minute call and we'll recommend the cleanest solution for your workflow.",
  onOpenBookCall,
}) => {
  return (
    <section className="relative w-full py-12 sm:py-16 reveal">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#D4FF3F] text-[#111111] p-7 sm:p-12 lg:p-16 overflow-hidden">
          {/* Subtle Bottom-Right Watermark */}
          <div
            className="pointer-events-none select-none font-display font-extrabold text-[clamp(4.5rem,14vw,11rem)] leading-none tracking-[-0.04em] text-[#111111]/[0.07] absolute -bottom-5 right-6"
            aria-hidden="true"
          >
            {watermark}
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111]/[0.08] text-[#111111] text-xs font-semibold mb-5">
                <span className="w-2 h-2 rounded-full bg-[#12A150]" aria-hidden="true" />
                <span>Serving Canada &amp; clients worldwide</span>
              </div>

              <h2 className="h2-automara text-[#111111] mb-4">{heading}</h2>
              <p className="text-base sm:text-[17.5px] text-[#111111]/80 leading-relaxed max-w-xl mb-7">
                {subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-7">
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
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#111111] underline underline-offset-4 decoration-[#111111]/40 hover:decoration-[#111111]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#111111]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#111111] text-[#D4FF3F] inline-flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  100% free
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#111111] text-[#D4FF3F] inline-flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  No commitment
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#111111] text-[#D4FF3F] inline-flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  30-day money-back guarantee
                </span>
              </div>
            </div>

            {/* Right Tilted Strategist Chat Card + Bottom-Left Overlapping Seal */}
            <div className="relative">
              {/* Rotating Circular SVG Seal overlapping bottom-left corner of chat card */}
              <button
                type="button"
                onClick={onOpenBookCall}
                aria-label="Book a free 30-minute call with Harral"
                className="hidden sm:flex absolute -bottom-7 -left-7 z-20 w-[108px] h-[108px] rounded-full bg-[#111111] text-[#D4FF3F] items-center justify-center shadow-xl hover:scale-105 transition-transform cursor-pointer"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-[96px] h-[96px] animate-orbit-spin-slow"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="cta-circle-path"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    fill="#FFFFFF"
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
                <span className="absolute w-10 h-10 rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 -rotate-45" aria-hidden="true" />
                </span>
              </button>

              <div className="rounded-[24px] bg-white text-[#111111] p-6 sm:p-7 shadow-[0_24px_60px_-28px_rgba(17,17,17,0.3)] rotate-[2deg] transition-transform duration-300 hover:rotate-0">
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#111111]/10">
                  <div className="w-11 h-11 rounded-full bg-[#EDE8FF] text-[#6A4CF0] font-bold text-sm flex items-center justify-center shrink-0">
                    HA
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#111111]">
                      Harral · Automation lead
                    </div>
                    <div className="text-xs text-[#12A150] font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#12A150]" />
                      Online · replies within 24h
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-[13.5px]">
                  <div className="rounded-2xl rounded-tl-sm bg-[#F5F5F0] px-4 py-3 text-[#111111] max-w-[88%]">
                    Hi! Where does your team lose the most time each week?
                  </div>
                  <div className="rounded-2xl rounded-tr-sm bg-[#111111] text-white px-4 py-3 ml-auto max-w-[82%]">
                    Lead follow-ups and invoice processing
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-[#F5F5F0] px-4 py-3 text-[#111111] max-w-[92%]">
                    We can automate both. Let&apos;s map it out on a free 30-min call.
                  </div>
                  <div className="inline-flex gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#F5F5F0]" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C8C84] svcol-typing-dot" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8C8C84] svcol-typing-dot"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8C8C84] svcol-typing-dot"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>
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
    <div className="flex w-max animate-marquee-fast items-center gap-10 opacity-20 hover:opacity-45 transition-opacity">
      {items.map((_, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-10 font-display font-extrabold text-[clamp(2.2rem,5vw,4.5rem)] tracking-tight text-[var(--heading)] whitespace-nowrap"
        >
          <span>Let&apos;s automate your business</span>
          <span className="text-[var(--hl-text)]" aria-hidden="true">
            ★
          </span>
          <span>Book a free call</span>
          <span className="text-[var(--hl-text)]" aria-hidden="true">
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
          className="w-full text-left cursor-pointer focus:outline-none"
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
      className="block border-t border-[var(--line)] bg-[var(--bg)] py-10 overflow-hidden"
    >
      {content}
    </a>
  );
};
