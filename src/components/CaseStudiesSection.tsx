import React from 'react';
import { ArrowRight, Layers, ShieldCheck } from 'lucide-react';

const SUPPORTING_ARCHITECTURES = [
  {
    badge: 'Reference Architecture',
    title: '24/7 Meta & Website Lead Qualification Engine',
    sector: 'Service Businesses & Agencies',
    detail:
      'Unified WhatsApp, Instagram DM, and website chat assistants grounded in verified service docs, pushing qualified leads straight into your CRM.',
    href: '/blog/whatsapp-instagram-website-ai-chatbots-crm-pipeline',
    cta: 'Read Meta Bot Playbook',
  },
  {
    badge: 'Reference Architecture',
    title: 'Automated Invoice Capture & Finance Ops Sync',
    sector: 'Operations & Finance Teams',
    detail:
      'Multimodal line-item extraction paired with deterministic sum checks, anomaly approval gates, and clean accounting ledger synchronization.',
    href: '/blog/automated-invoicing-financial-ops-ledger-sync',
    cta: 'Read Finance Ops Playbook',
  },
];

export const CaseStudiesSection: React.FC = () => {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative w-full py-20 sm:py-24 bg-[var(--bg)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Automara-Style Dark Split Spotlight Card */}
        <article className="rounded-[24px] bg-[#111111] dark:bg-[#171916] text-white border border-white/10 p-7 sm:p-10 lg:p-12 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-semibold text-[#D4FF3F] mb-5">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pilot Prototype · Healthcare &amp; Intake</span>
              </div>

              <h2
                id="case-studies-heading"
                className="font-display text-2xl sm:text-3xl lg:text-[2.45rem] font-bold tracking-tight leading-[1.16] mb-5"
              >
                ASD Center &amp; Bright Minds:{' '}
                <span className="relative inline-block text-[#D4FF3F]">
                  24/7 intake
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-3 text-[#D4FF3F]"
                    viewBox="0 0 180 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10 C 45 2, 130 2, 177 9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                &amp; scheduling assistant
              </h2>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6 max-w-xl">
                Built as an interactive Vercel pilot prototype so families reaching out after hours can get general clinic questions answered and book initial assessment slots directly into coordinator calendars—with strict non-diagnostic guardrails.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#demo" className="btn-x btn-x--lime">
                  <span>Try Live Demo</span>
                  <span className="btn-x__icon" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/70">
                  <ShieldCheck className="w-4 h-4 text-[#D4FF3F]" aria-hidden="true" />
                  Non-diagnostic intake scope
                </span>
              </div>
            </div>

            {/* Right Before/After Architecture Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] bg-white text-[#111111] p-6 shadow-2xl space-y-4">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#55554F]">
                  Pilot Workflow Comparison
                </div>
                {[
                  { label: 'After-hours enquiries', before: 'Voicemail wait', after: '24/7 response' },
                  { label: 'Appointment booking', before: 'Manual callbacks', after: 'Calendar-synced' },
                  { label: 'Clinical boundaries', before: 'Unstructured', after: 'Intake-only rules' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="p-3.5 rounded-xl bg-[#F5F5F0] border border-black/[0.06] flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#111111]">{row.label}</div>
                      <div className="text-[11px] text-[#8C8C84] line-through">{row.before}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-bold whitespace-nowrap">
                      {row.after}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Supporting Reference Architectures */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SUPPORTING_ARCHITECTURES.map((arch) => (
            <article
              key={arch.title}
              className="rounded-[20px] bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-mono font-bold uppercase tracking-wider">
                    {arch.badge}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--muted)]">{arch.sector}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--heading)] mb-2">
                  {arch.title}
                </h3>
                <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                  {arch.detail}
                </p>
              </div>
              <a
                href={arch.href}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--hl-text)] hover:underline w-fit"
              >
                <span>{arch.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
