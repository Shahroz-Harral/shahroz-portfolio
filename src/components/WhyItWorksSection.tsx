import React from 'react';
import { ArrowRight, ShieldCheck, Lock, Check, EyeOff } from 'lucide-react';
import teamPhotoImg from '../../assets/generated/why-metricdevs-team.webp';

interface WhyItWorksSectionProps {
  onOpenBookCall?: () => void;
}

const ROI_BARS = [
  { label: 'M1', height: 26 },
  { label: 'M2', height: 40 },
  { label: 'M3', height: 54 },
  { label: 'M4', height: 68 },
  { label: 'M5', height: 82 },
  { label: 'M6', height: 100 },
];

export const WhyItWorksSection: React.FC<WhyItWorksSectionProps> = ({
  onOpenBookCall,
}) => {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--line)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="eyebrow">WHY METRICDEVS</span>
            </div>
            <h2
              id="why-heading"
              className="h2-automara text-[var(--heading)]"
            >
              Why businesses choose MetricDevs
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] text-[var(--text)] leading-relaxed lg:text-right">
              Practical engineering, transparent timelines, and built-in human oversight—so your automation works reliably from week one.
            </p>
          </div>
        </div>

        {/* Automara .why3 3-Column Named-Area Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.05fr_1fr_1fr] gap-4">
          {/* LEFT TALL PHOTO CARD (media — spans 2 rows on lg, NO "200+ businesses automated" badge) */}
          <article className="lg:row-span-2 relative rounded-[20px] overflow-hidden border border-[var(--line)] min-h-[480px] lg:min-h-[560px] group bg-[var(--card)]">
            <img
              src={teamPhotoImg}
              alt="MetricDevs engineers collaborating on AI workflow architecture"
              width={720}
              height={960}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />

            {/* Bottom Frosted Quote Overlay (.why3__quote) */}
            <figure className="absolute inset-x-5 bottom-5 p-5 rounded-[16px] bg-[#111111]/80 backdrop-blur-md text-white/75 text-[0.8rem] border border-white/10">
              <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4FF3F] mb-2">
                <span className="w-2 h-2 rounded-full bg-[#D4FF3F]" aria-hidden="true" />
                <span>Engineering Principle</span>
              </div>
              <blockquote className="text-[1.05rem] font-semibold text-white leading-snug mb-1.5">
                &ldquo;Practical AI systems built around real business bottlenecks, with full ownership from day one.&rdquo;
              </blockquote>
              <figcaption className="font-mono text-white/65">
                MetricDevs Engineering Standard
              </figcaption>
            </figure>
          </article>

          {/* 01 — Results-First Approach (spans 2 cols top-right) */}
          <article className="md:col-span-2 rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-7 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 grid grid-cols-1 sm:grid-cols-[1fr_1.1fr] gap-7 items-center">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-xs font-mono font-bold text-[var(--heading)]">
                  01
                </span>
                <span className="text-xs font-semibold text-[var(--hl-text)]">
                  ROI-Driven
                </span>
              </div>
              <div className="font-display text-[clamp(2.4rem,3.4vw,3.2rem)] font-extrabold tracking-tight leading-none text-[var(--heading)] mb-2">
                3.5x
              </div>
              <h3 className="h3-automara text-[var(--heading)] mb-2">
                Results-First Approach
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                Every workflow is prioritized by response speed, hours returned, and measurable pipeline lift.
              </p>
            </div>

            {/* M1–M6 Rising Bar Chart */}
            <div className="rounded-[14px] bg-[var(--card-2)] p-4">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-medium text-[var(--text)]">Operational leverage</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] font-mono font-bold text-[11px]">
                  +250%
                </span>
              </div>
              <div className="flex items-end justify-between gap-2 h-24 pt-4" aria-hidden="true">
                {ROI_BARS.map((bar, idx) => {
                  const isLast = idx === ROI_BARS.length - 1;
                  return (
                    <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end relative">
                      {isLast && (
                        <span className="px-1.5 py-0.5 rounded bg-[#111111] text-[#D4FF3F] text-[10px] font-mono font-bold">
                          3.5x
                        </span>
                      )}
                      <div
                        className={`w-full rounded-t-md ${
                          isLast
                            ? 'bg-[#D4FF3F] border border-[#111111]/20'
                            : 'bg-[#111111]/75 dark:bg-white/25'
                        }`}
                        style={{ height: `${bar.height}%` }}
                      />
                      <span className="text-[10px] font-mono text-[var(--muted)]">
                        {bar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>

          {/* 02 — Fast Delivery */}
          <article className="rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-7 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-xs font-mono font-bold text-[var(--heading)]">
                  02
                </span>
              </div>
              <div className="font-display text-[clamp(2rem,3vw,2.6rem)] font-extrabold tracking-tight leading-none text-[var(--heading)] mb-5">
                2–4 wks
              </div>

              {/* 4-Step Dot Timeline */}
              <div className="relative flex items-center justify-between mb-6 px-1">
                <div className="absolute left-3 right-3 top-2.5 h-0.5 bg-[var(--line-strong)]" aria-hidden="true" />
                {[
                  { label: 'Wk 1', sub: 'Audit', final: false },
                  { label: 'Wk 2', sub: 'Build', final: false },
                  { label: 'Wk 3', sub: 'Test', final: false },
                  { label: 'Wk 4', sub: 'Live', final: true },
                ].map((step) => (
                  <div key={step.label} className="relative z-10 flex flex-col items-center text-center">
                    <span
                      className={`rounded-full mb-1.5 ${
                        step.final
                          ? 'w-5 h-5 bg-[#D4FF3F] border-2 border-[#111111]'
                          : 'w-4 h-4 mt-0.5 bg-[#111111] dark:bg-white'
                      }`}
                    />
                    <span className="text-[10px] font-mono font-bold text-[var(--heading)]">
                      {step.label}
                    </span>
                    <span className="text-[10px] text-[var(--muted)]">{step.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="h3-automara text-[var(--heading)] mb-1.5">
                Fast Delivery
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                First production systems ship in weeks—tested against real customer edge cases.
              </p>
            </div>
          </article>

          {/* 03 — Secure & Private (Dark Card) */}
          <article className="rounded-[16px] bg-[#111111] dark:bg-[#191C16] text-white border border-[#111111] dark:border-[#D4FF3F]/30 p-7 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs font-mono font-bold text-[#D4FF3F]">
                  03
                </span>
              </div>
              <div className="font-display text-[clamp(2rem,3vw,2.6rem)] font-extrabold tracking-tight leading-none text-white mb-5">
                256-bit
              </div>

              <div className="space-y-2 mb-5">
                {[
                  { icon: Lock, text: 'End-to-end encryption' },
                  { icon: ShieldCheck, text: 'Human oversight & approvals' },
                  { icon: EyeOff, text: 'Never used for training' },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <div
                      key={chip.text}
                      className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 flex items-center gap-2.5 text-xs font-medium text-white/90"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#D4FF3F] shrink-0" aria-hidden="true" />
                      <span>{chip.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="h3-automara text-white mb-1.5">
                Secure &amp; Private
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Zero-retention APIs, strict schema validation, and optional private VPC hosting.
              </p>
            </div>
          </article>

          {/* 04 — Ongoing Support (Bottom-left row 3) */}
          <article className="rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-7 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-xs font-mono font-bold text-[var(--heading)]">
                  04
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-[var(--success)] text-[11px] font-mono font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
                  All systems running
                </span>
              </div>

              <div className="font-display text-[clamp(2rem,3vw,2.6rem)] font-extrabold tracking-tight leading-none text-[var(--heading)] mb-5">
                24/7
              </div>

              {/* 24-Segment Uptime Bar */}
              <div className="flex gap-1 h-[34px] mb-2" aria-hidden="true">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-sm ${
                      i === 18 ? 'bg-[#F5A524]' : 'bg-[#12A150]'
                    }`}
                  />
                ))}
              </div>
              <div className="text-[11px] font-mono text-[var(--muted)] mb-5">
                Last 24 hours · 99.9% uptime
              </div>
            </div>

            <div>
              <h3 className="h3-automara text-[var(--heading)] mb-1.5">
                Ongoing Support
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                Direct engineering monitoring, handoff documentation, and continuous tuning.
              </p>
            </div>
          </article>

          {/* Bottom Promise Banner (.why3__promise — spans 2 cols bottom-right) */}
          <article className="md:col-span-2 rounded-[16px] bg-[var(--card)] border-[1.5px] border-dashed border-[var(--line-strong)] p-7 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Rotated 120px Stamp */}
            <div
              className="w-[116px] h-[116px] rounded-full bg-[#D4FF3F] text-[#111111] -rotate-[8deg] shrink-0 flex items-center justify-center p-2 shadow-sm"
              aria-hidden="true"
            >
              <div className="w-full h-full rounded-full border border-dashed border-[#111111]/45 flex flex-col items-center justify-center text-center">
                <b className="font-display text-[2.2rem] font-extrabold leading-none">
                  100%
                </b>
                <span className="text-[0.6rem] font-mono font-bold uppercase tracking-wider mt-0.5">
                  code owned
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <span className="font-script text-[1.35rem] font-semibold text-[var(--hl-text)] block mb-0.5">
                our promise to you
              </span>
              <h3 className="h3-automara text-[var(--heading)] mb-2">
                No black boxes. Clear measurable results from day one.
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-4">
                Every workflow, prompt, and codebase lives in your accounts with full documentation and team training.
              </p>
              <div className="pt-3 border-t border-dashed border-[var(--line)] flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[var(--heading)]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[var(--hl-text)] stroke-[2.8]" aria-hidden="true" />
                  Goals agreed on day one
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[var(--hl-text)] stroke-[2.8]" aria-hidden="true" />
                  Human approval gates
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[var(--hl-text)] stroke-[2.8]" aria-hidden="true" />
                  No lock-in contract
                </span>
              </div>
            </div>

            {onOpenBookCall ? (
              <button
                type="button"
                onClick={onOpenBookCall}
                className="btn-x btn-x--accent shrink-0"
              >
                <span>Book a Free Call</span>
                <span className="btn-x__icon" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ) : (
              <a href="/contact#book" className="btn-x btn-x--accent shrink-0">
                <span>Book a Free Call</span>
                <span className="btn-x__icon" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            )}
          </article>
        </div>
      </div>
    </section>
  );
};
