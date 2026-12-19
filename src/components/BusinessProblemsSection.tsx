import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import problemLaptopImg from '../../assets/generated/problem-crm-laptop.webp';

const PAIN_SOLUTIONS = [
  {
    problem: 'Missed enquiries?',
    solution: 'Instant 24/7 AI answers across web chat, WhatsApp & phone.',
  },
  {
    problem: 'Manual bookings?',
    solution: 'Calendar-synced scheduling into Google & Outlook automatically.',
  },
  {
    problem: 'Repetitive tasks?',
    solution: 'Connected CRM, email triage & QuickBooks/Xero workflows.',
  },
];

export const BusinessProblemsSection: React.FC = () => {
  return (
    <section
      id="business-problems"
      aria-labelledby="business-problems-heading"
      className="relative w-full py-20 sm:py-24 lg:py-28 border-t border-black/[0.04] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Outcome-Led Problem Solving Copy */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F8EE] dark:bg-[#122A1E] border border-[#BCE8D3]/60 dark:border-emerald-500/25 mb-5">
              <span
                className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#111916] dark:text-[#E8F8F0]">
                BUSINESS PROBLEMS WE SOLVE
              </span>
            </div>

            <h2
              id="business-problems-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] leading-[1.12] mb-5"
            >
              Stop Losing Customers.
              <br />
              Start <span className="text-[#10B981] dark:text-[#34D399]">Automating.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#60645E] dark:text-[#9BA3A0] leading-relaxed mb-7 max-w-xl">
              Let practical AI handle repetitive customer conversations, bookings, and back-office updates while your team focuses on growing the business.
            </p>

            <ul className="space-y-3.5 mb-8">
              {PAIN_SOLUTIONS.map((item) => (
                <li
                  key={item.problem}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-[#2D312C] dark:text-[#D5DDD9]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#10B981] dark:text-[#34D399] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#111310] dark:text-white">
                      {item.problem}
                    </strong>{' '}
                    {item.solution}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#live-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111916] dark:bg-[#10B981] text-white dark:text-[#0A0E0C] text-xs sm:text-sm font-semibold hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-colors shadow-sm"
              >
                <span>See How It Works</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:underline"
              >
                <span>View full catalog</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Column: Bespoke Nano Banana Editorial Render */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden bg-[#F5FAF6] dark:bg-[#111714] border border-[#D3EBD7] dark:border-white/10 shadow-[0_18px_50px_-12px_rgba(16,185,129,0.14)] p-2 sm:p-3">
              <img
                src={problemLaptopImg}
                alt="MetricDevs AI Lead Pipeline dashboard on a laptop showing qualified leads and calendar bookings"
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[16/9] object-cover rounded-[18px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
