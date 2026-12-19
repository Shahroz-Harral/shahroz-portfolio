import React from 'react';
import { Loader2, PhoneCall } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--bg)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="eyebrow">OUR PROCESS</span>
            </div>
            <h2
              id="process-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)]"
            >
              From idea to automation in 4 simple steps
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed lg:text-right">
              A clear, sprint-based delivery process so you go from initial workflow audit to live production systems in weeks, not quarters.
            </p>
          </div>
        </div>

        {/* 4-Step Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 01 Discovery Call */}
          <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono font-bold text-[var(--muted)]">01</span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--card-2)] text-[11px] font-mono font-semibold text-[var(--heading)]">
                  Day 1
                </span>
              </div>

              {/* Mini Call Widget */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center">
                    <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[var(--heading)]">Strategy Call</span>
                </div>
                <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
                  {[40, 85, 55, 95, 65].map((h, idx) => (
                    <span
                      key={idx}
                      className="w-1 rounded-full bg-[var(--heading)]"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-2">
                Discovery Call
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                We map your current customer journeys, manual bottlenecks, and existing software stack.
              </p>
            </div>
          </article>

          {/* 02 Automation Strategy */}
          <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono font-bold text-[var(--muted)]">02</span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--card-2)] text-[11px] font-mono font-semibold text-[var(--heading)]">
                  Week 1
                </span>
              </div>

              {/* Mini Bottleneck Breakdown Bars */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 mb-5 space-y-2 text-[11px]">
                {[
                  { label: 'Inbound Leads', width: '88%' },
                  { label: 'Support FAQs', width: '74%' },
                  { label: 'Admin & Ops', width: '62%' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between font-mono text-[var(--text)]">
                      <span>{bar.label}</span>
                      <span>Scoped</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--card-2)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#111111] dark:bg-[#D4FF3F]"
                        style={{ width: bar.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-2">
                Automation Strategy
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                You get a clear technical blueprint, integration plan, and human-oversight guardrails before build begins.
              </p>
            </div>
          </article>

          {/* 03 Build & Integrate */}
          <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono font-bold text-[var(--muted)]">03</span>
                <span className="px-2.5 py-1 rounded-full bg-[var(--card-2)] text-[11px] font-mono font-semibold text-[var(--heading)]">
                  Week 2–3
                </span>
              </div>

              {/* Mini Testing Checklist */}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 mb-5 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[var(--heading)]">
                  <span>API &amp; CRM Hooks</span>
                  <span className="text-[10px] font-mono text-[var(--success)] font-bold">Ready</span>
                </div>
                <div className="flex items-center justify-between text-[var(--heading)]">
                  <span className="flex items-center gap-1.5">
                    <Loader2 className="w-3 h-3 animate-spin text-[var(--hl-text)]" />
                    Testing flows
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-bold">
                    QA
                  </span>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-2">
                Build &amp; Integrate
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed">
                We engineer, integrate, and stress-test every prompt, tool schema, and escalation rule inside your stack.
              </p>
            </div>
          </article>

          {/* 04 Launch & Optimize (Contrast Dark Card) */}
          <article className="rounded-[20px] bg-[#111111] dark:bg-[#191C16] text-white border border-[#111111] dark:border-[#D4FF3F]/30 p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono font-bold text-white/50">04</span>
                <span className="px-2.5 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-mono font-bold">
                  Week 4+
                </span>
              </div>

              {/* Mini Lime Sparkline */}
              <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3.5 mb-5">
                <div className="text-[10px] font-mono text-[#D4FF3F] uppercase tracking-wider mb-2">
                  Live + Handed Over
                </div>
                <svg className="w-full h-10" viewBox="0 0 180 40" fill="none" aria-hidden="true">
                  <path
                    d="M4 34 C 35 32, 55 24, 85 20 C 115 16, 140 8, 176 4"
                    stroke="#D4FF3F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="176" cy="4" r="3.5" fill="#D4FF3F" />
                </svg>
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-2">
                Launch &amp; Optimize
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                We deploy to production, train your team with full documentation, and monitor edge cases as volume scales.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
