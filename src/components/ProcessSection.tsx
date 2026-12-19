import React from 'react';
import { Check, Loader2, PhoneCall } from 'lucide-react';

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
              className="h2-automara text-[var(--heading)]"
            >
              From idea to automation in 4 simple steps
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] text-[var(--text)] leading-relaxed lg:text-right">
              A clear, sprint-based delivery process so you go from initial workflow audit to live production systems in weeks.
            </p>
          </div>
        </div>

        {/* 4-Column Exact Automara .journey Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 01 Discovery Call */}
          <article className="rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-[18px]">
                <span className="text-[2.6rem] font-extrabold tracking-[-0.05em] leading-none text-[var(--heading)]">
                  01
                </span>
                <span className="px-3 py-1 rounded-full bg-[var(--card-2)] text-xs font-semibold text-[var(--heading)]">
                  Day 1
                </span>
              </div>

              <div className="mb-[22px] p-3.5 rounded-[14px] bg-[var(--surface)] text-[0.8rem]">
                <div className="flex items-center gap-2.5">
                  <span className="w-[38px] h-[38px] rounded-[10px] bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-[var(--heading)] leading-tight">
                      Strategy call
                    </div>
                    <div className="text-[11px] text-[var(--muted)]">Tue · 30 min</div>
                  </div>
                  <div className="flex items-center gap-[3px] h-6 ml-auto" aria-hidden="true">
                    {[40, 85, 55, 95, 65].map((h, idx) => (
                      <span
                        key={idx}
                        className="w-[3px] rounded-full bg-[#111111] dark:bg-[#D4FF3F]"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <h3 className="text-[1.15rem] font-bold text-[var(--heading)] mb-2">
                Discovery Call
              </h3>
              <p className="text-[0.95rem] text-[var(--text)] leading-relaxed">
                We learn your business, tools and biggest time drains.
              </p>
            </div>
          </article>

          {/* 02 Automation Strategy */}
          <article className="rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-[18px]">
                <span className="text-[2.6rem] font-extrabold tracking-[-0.05em] leading-none text-[var(--heading)]">
                  02
                </span>
                <span className="px-3 py-1 rounded-full bg-[var(--card-2)] text-xs font-semibold text-[var(--heading)]">
                  Week 1
                </span>
              </div>

              <div className="mb-[22px] p-3.5 rounded-[14px] bg-[var(--surface)] text-[0.8rem]">
                <ul className="space-y-2">
                  {[
                    { label: 'Support', width: '92%', hrs: '41h', highlight: true },
                    { label: 'Leads', width: '74%', hrs: '32h', highlight: false },
                    { label: 'Invoices', width: '48%', hrs: '18h', highlight: false },
                  ].map((row) => (
                    <li
                      key={row.label}
                      className="grid grid-cols-[56px_1fr_30px] items-center gap-2"
                    >
                      <span className="text-[11px] font-medium text-[var(--text)]">
                        {row.label}
                      </span>
                      <div className="h-2 rounded-full bg-[var(--card-2)] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.highlight ? 'bg-[#D4FF3F]' : 'bg-[#111111] dark:bg-white/60'
                          }`}
                          style={{ width: row.width }}
                        />
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-[var(--heading)] text-right">
                        {row.hrs}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="text-[1.15rem] font-bold text-[var(--heading)] mb-2">
                Automation Strategy
              </h3>
              <p className="text-[0.95rem] text-[var(--text)] leading-relaxed">
                We map out where AI delivers the highest ROI.
              </p>
            </div>
          </article>

          {/* 03 Build & Integrate */}
          <article className="rounded-[16px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-[18px]">
                <span className="text-[2.6rem] font-extrabold tracking-[-0.05em] leading-none text-[var(--heading)]">
                  03
                </span>
                <span className="px-3 py-1 rounded-full bg-[var(--card-2)] text-xs font-semibold text-[var(--heading)]">
                  Week 2–3
                </span>
              </div>

              <div className="mb-[22px] p-3.5 rounded-[14px] bg-[var(--surface)] text-[0.8rem]">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 font-medium text-[var(--heading)]">
                    <span className="w-4 h-4 rounded-full bg-[#12A150] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>CRM connected</span>
                  </li>
                  <li className="flex items-center gap-2 font-medium text-[var(--heading)]">
                    <span className="w-4 h-4 rounded-full bg-[#12A150] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Agent trained</span>
                  </li>
                  <li className="flex items-center gap-2 font-medium text-[var(--muted)]">
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    <span>Testing flows</span>
                  </li>
                </ul>
              </div>

              <h3 className="text-[1.15rem] font-bold text-[var(--heading)] mb-2">
                Build &amp; Integrate
              </h3>
              <p className="text-[0.95rem] text-[var(--text)] leading-relaxed">
                We build, test and connect your AI systems.
              </p>
            </div>
          </article>

          {/* 04 Launch & Optimize (Dark Variant .journey__step--4) */}
          <article className="rounded-[16px] bg-[#111111] dark:bg-[#191C16] text-white/75 border border-transparent dark:border-[#D4FF3F]/30 p-6 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-[18px]">
                <span className="text-[2.6rem] font-extrabold tracking-[-0.05em] leading-none text-white">
                  04
                </span>
                <span className="px-3 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-xs font-bold">
                  Week 4+
                </span>
              </div>

              <div className="mb-[22px] p-3.5 rounded-[14px] bg-white/[0.08] text-[0.8rem]">
                <div className="flex items-baseline justify-between mb-2">
                  <b className="text-[1.8rem] font-extrabold tracking-[-0.04em] leading-none text-white">
                    +62%
                  </b>
                  <span className="text-xs text-white/75">meetings booked</span>
                </div>
                <svg className="w-full h-9" viewBox="0 0 200 60" fill="none" aria-hidden="true">
                  <path
                    d="M0 55 L40 48 L80 50 L120 32 L160 22 L200 4"
                    stroke="#D4FF3F"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="text-[1.15rem] font-bold text-white mb-2">
                Launch &amp; Optimize
              </h3>
              <p className="text-[0.95rem] text-white/75 leading-relaxed">
                We monitor performance and keep improving results.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
