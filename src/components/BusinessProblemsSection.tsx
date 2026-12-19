import React from 'react';
import { PhoneOff, MessageCircleOff, Clock, DollarSign, Check } from 'lucide-react';

const PROBLEMS = [
  {
    icon: PhoneOff,
    title: 'Missed calls go to voicemail',
    detail: 'Prospects dial the next provider right away',
    posClass: 'md:top-0 md:left-[4%] md:-rotate-[4deg]',
  },
  {
    icon: MessageCircleOff,
    title: 'WhatsApp & IG DMs wait overnight',
    detail: 'High-intent social leads cool down by morning',
    posClass: 'md:top-[72px] md:right-[2%] md:rotate-[5deg]',
  },
  {
    icon: Clock,
    title: 'Slow replies to leads and customers',
    detail: 'Manual inbox triage and scheduling delays',
    posClass: 'md:top-[152px] md:left-[10%] md:rotate-[2deg]',
  },
  {
    icon: DollarSign,
    title: 'High costs for repetitive support tasks',
    detail: '60% of team time spent on the same questions',
    posClass: 'md:top-[238px] md:right-[8%] md:-rotate-[3deg]',
  },
];

const SOLUTIONS = [
  {
    title: '24/7 AI phone call answering',
    detail: 'Natural voice receptionists answer on the first ring and book slots.',
    badge: 'First ring',
  },
  {
    title: 'Instant WhatsApp, IG & web chat',
    detail: 'Knowledge-grounded assistants qualify prospects around the clock.',
    badge: '< 10 sec',
  },
  {
    title: 'Instant lead qualification & booking',
    detail: 'Syncs straight into Google or Outlook Calendar and your CRM.',
    badge: '24/7 live',
  },
  {
    title: 'Automated support & workflow ops',
    detail: 'Triage FAQs, stage email drafts, and escalate edge cases to staff.',
    badge: 'Auto-routed',
  },
];

export const BusinessProblemsSection: React.FC = () => {
  return (
    <section
      id="business-problems"
      aria-labelledby="business-problems-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--bg)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="eyebrow">THE BOTTLENECK</span>
            </div>
            <h2
              id="business-problems-heading"
              className="h2-automara text-[var(--heading)]"
            >
              Your team is losing hours to repetitive work.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-[17px] text-[var(--text)] leading-relaxed">
              Every unanswered call, slow DM reply, and manual follow-up leaks revenue. MetricDevs replaces scattered busywork with reliable, human-supervised AI systems.
            </p>
          </div>
        </div>

        {/* 2-Column Versus Comparison with Central "vs" Badge */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {/* Central Overlapping "vs" Circle */}
          <div
            className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-[76px] h-[76px] rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] border-4 border-[var(--bg)] items-center justify-center font-display italic font-bold text-xl shadow-lg pointer-events-none"
            aria-hidden="true"
          >
            vs
          </div>

          {/* LEFT: THE PROBLEM (Automara .versus__side--before + zig-zag overlapping .chaos__note cards) */}
          <div
            className="rounded-[20px] p-7 sm:p-10 lg:p-12 bg-[var(--surface)] border border-[var(--line)] min-h-[560px] flex flex-col justify-between relative overflow-hidden"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, transparent 0 14px, rgba(229, 72, 77, 0.035) 14px 28px)',
            }}
          >
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[var(--danger)] mb-2">
                The Problem
              </div>
              <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[var(--heading)] mb-7">
                Busywork piles up every single day
              </h3>
            </div>

            {/* Zig-Zag Overlapping Long Cards (.chaos) */}
            <div className="relative md:h-[330px] grid gap-3 md:block mt-2">
              {PROBLEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`md:absolute md:w-[min(340px,84%)] flex items-center gap-3.5 px-4 py-4 rounded-2xl bg-[var(--card-2)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] text-[0.9rem] transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.02] hover:z-20 cursor-default ${item.posClass}`}
                  >
                    <span className="w-9 h-9 rounded-xl bg-red-500/12 text-[var(--danger)] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--heading)] leading-snug">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--muted)] leading-snug mt-0.5">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: WITH METRICDEVS (No bottom footer line per request) */}
          <div className="rounded-[20px] p-7 sm:p-10 lg:p-12 bg-[#F5FCE1] dark:bg-[#161B0D] border border-[#D4FF3F]/60 dark:border-[#D4FF3F]/30 min-h-[560px] flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[var(--hl-text)] mb-2">
                With MetricDevs
              </div>
              <h3 className="font-display text-2xl sm:text-[28px] font-bold text-[var(--heading)] mb-7">
                We fix it with AI.
              </h3>

              <div className="space-y-3.5">
                {SOLUTIONS.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-[var(--card)]/90 dark:bg-[#1D2118] border border-[var(--line)] flex items-start justify-between gap-4 shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.6]" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[var(--heading)] mb-0.5">
                          {item.title}
                        </div>
                        <p className="text-xs text-[var(--text)] leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-mono font-bold whitespace-nowrap shrink-0">
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
