import React from 'react';
import { ArrowRight, ShieldCheck, Lock, CheckCircle2, Clock } from 'lucide-react';

interface WhyItWorksSectionProps {
  onOpenBookCall?: () => void;
}

const VELOCITY_BARS = [28, 42, 58, 74, 88, 100];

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
              className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)]"
            >
              Why businesses choose MetricDevs
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed lg:text-right">
              Built by senior engineers with human oversight, privacy-first guardrails, and full source-code ownership—never locked agency templates.
            </p>
          </div>
        </div>

        {/* 3-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 01 — Results-First Architecture */}
          <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[var(--muted)]">01</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-bold">
                  Outcome-Led
                </span>
              </div>

              {/* 6-Step Rising Bar Chart */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-4 mb-5">
                <div className="flex items-end justify-between gap-2 h-20" aria-hidden="true">
                  {VELOCITY_BARS.map((height, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div
                        className={`w-full rounded-t-md ${
                          idx === VELOCITY_BARS.length - 1
                            ? 'bg-[#D4FF3F] border border-[#111111]/20'
                            : 'bg-[#111111]/80 dark:bg-white/25'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-[9px] font-mono text-[var(--muted)]">
                        W{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-2">
                Results-First Architecture
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                Every workflow targets measurable time saved and faster enquiry response rather than experimental AI fluff.
              </p>
            </div>
          </article>

          {/* 02 — Fast Delivery */}
          <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[var(--muted)]">02</span>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[var(--hl-text)]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  2–4 wks
                </span>
              </div>

              {/* 4-Milestone Timeline Strip */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-4 mb-5">
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  {['Wk 1 Audit', 'Wk 2 Build', 'Wk 3 QA', 'Wk 4 Live'].map((step, idx) => (
                    <div key={step} className="space-y-1.5">
                      <div
                        className={`h-2 rounded-full ${
                          idx === 3 ? 'bg-[#D4FF3F]' : 'bg-[#111111] dark:bg-white/40'
                        }`}
                      />
                      <div className="text-[10px] font-mono font-semibold text-[var(--heading)]">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-2">
                Fast Sprint Delivery
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                No six-month retainers before seeing value. Working systems ship incrementally, tested against your real edge cases.
              </p>
            </div>
          </article>

          {/* 03 — Private, Secure & Human-Supervised (Dark Contrast Card) */}
          <article className="rounded-[20px] bg-[#111111] dark:bg-[#191C16] text-white border border-[#111111] dark:border-[#D4FF3F]/30 p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-white/50">03</span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                  Human Oversight
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {[
                  'End-to-end encryption',
                  'Human escalation triggers',
                  'Draft-before-send gates',
                  'Never used for public training',
                  'Non-diagnostic clinic rules',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono text-white/85"
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-2">
                Private, Secure &amp; Supervised
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Strict schema validation, private VPC options, and explicit approval thresholds keep your business in full control.
              </p>
            </div>
          </article>

          {/* 04 — Ongoing Reliability & Support */}
          <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-[var(--muted)]">04</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[var(--success)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
                  Monitored 24/7
                </span>
              </div>

              {/* 24-Segment Status Strip */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 mb-5">
                <div className="flex gap-1 h-6" aria-hidden="true">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span
                      key={i}
                      className={`flex-1 rounded-sm ${
                        i === 17 ? 'bg-[#FFC53D]' : 'bg-[#12A150]'
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] font-mono text-[var(--muted)]">
                  <span>Health checks</span>
                  <span>Fallback routing active</span>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-2">
                End-to-End Accountability
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                Direct communication with the engineers building your stack—no agency handoffs, plus structured handoff training.
              </p>
            </div>
          </article>

          {/* Guarantee / Ownership Dashed Banner (spans 2 cols on lg) */}
          <article className="md:col-span-2 rounded-[20px] bg-[var(--card)] border-2 border-dashed border-[var(--line-strong)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative">
            <div className="flex items-start gap-5">
              {/* Rotated Electric Lime Seal */}
              <div
                className="w-20 h-20 rounded-full bg-[#D4FF3F] text-[#111111] border-2 border-[#111111] flex flex-col items-center justify-center text-center shrink-0 -rotate-6 shadow-sm p-2"
                aria-hidden="true"
              >
                <Lock className="w-4 h-4 mb-0.5" />
                <span className="text-[9px] font-mono font-extrabold uppercase leading-tight">
                  100% Code Owned
                </span>
              </div>

              <div>
                <span className="font-script text-xl font-bold text-[var(--hl-text)] block mb-1">
                  our promise to you
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--heading)] mb-2">
                  No black boxes. No vendor lock-in.
                </h3>
                <p className="text-sm text-[var(--text)] max-w-lg mb-3">
                  Every automation, codebase, and prompt pipeline is deployed into your accounts with complete documentation and team training.
                </p>
                <div className="flex flex-wrap gap-4 text-xs font-semibold text-[var(--heading)]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)]" aria-hidden="true" />
                    Full source code
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)]" aria-hidden="true" />
                    Handoff training
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)]" aria-hidden="true" />
                    Human escalation
                  </span>
                </div>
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
