import React from 'react';
import { ArrowRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';

interface CaseStudyCard {
  badge: string;
  title: string;
  sector: string;
  problem: string;
  architecture: string;
  outcome: string;
  actionLabel: string;
  actionHref: string;
}

const CASE_STUDIES: CaseStudyCard[] = [
  {
    badge: 'Pilot Prototype',
    title: 'ASD Center & Bright Minds Intake Assistant',
    sector: 'Healthcare & Neurodevelopmental Care',
    problem:
      'Parents calling or messaging clinics after hours for initial assessments faced delayed callbacks and manual intake scheduling.',
    architecture:
      'Built an interactive conversational intake assistant and scheduling workflow (hosted on Vercel preview) with strict non-diagnostic guardrails and coordinator calendar handoff.',
    outcome:
      'Demonstrates 24/7 parent FAQ resolution, structured intake capture, and automatic appointment slot booking with human review.',
    actionLabel: 'Test Clinic Simulator',
    actionHref: '#live-demo',
  },
  {
    badge: 'Reference Architecture',
    title: '24/7 Meta & Website Lead Qualification Engine',
    sector: 'Service Businesses & Agencies',
    problem:
      'Inbound WhatsApp, Instagram DMs, and website chat enquiries sat unaddressed overnight, causing high-intent leads to book competitors.',
    architecture:
      'Unified Meta Cloud API + RAG knowledge grounding over verified service docs, feeding structured qualification fields straight into HubSpot/Pipedrive.',
    outcome:
      'Instant first response around the clock with clean CRM records and warm human takeover whenever a sales rep steps in.',
    actionLabel: 'Read Meta Bot Playbook',
    actionHref: '/blog/whatsapp-instagram-website-ai-chatbots-crm-pipeline',
  },
  {
    badge: 'Reference Architecture',
    title: 'Automated Invoice Capture & Ledger Sync',
    sector: 'Operations & Finance Teams',
    problem:
      'Manual PDF re-keying and spreadsheet line-item reconciliation between vendor emails and QuickBooks/Xero slowed down weekly close cycles.',
    architecture:
      'Multimodal line-item extraction paired with deterministic sum/PO validation, anomaly approval pauses, and official QuickBooks/Xero API sync.',
    outcome:
      'Eliminates repetitive manual entry while keeping finance leads in control of every price variance or high-value bill.',
    actionLabel: 'Read Finance Ops Playbook',
    actionHref: '/blog/automated-invoicing-financial-ops-quickbooks-xero',
  },
];

export const CaseStudiesSection: React.FC = () => {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative w-full py-20 sm:py-24 border-t border-black/[0.04] dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F8EE] dark:bg-[#122A1E] border border-[#BCE8D3]/60 dark:border-emerald-500/25 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#111916] dark:text-[#E8F8F0]">
              PRACTICAL BUILDS &amp; PILOTS
            </span>
          </div>
          <h2
            id="case-studies-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] leading-[1.14] mb-4"
          >
            Built for real workflows, not hype.
          </h2>
          <p className="text-sm sm:text-base text-[#60645E] dark:text-[#9BA3A0] leading-relaxed">
            Transparent examples of our pilot prototypes and production-ready architectures—with a clear distinction between interactive previews and live client deployments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.title}
              className="frosted-card p-6 sm:p-7 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/20 text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-800 dark:text-[#34D399] whitespace-nowrap">
                    <Layers className="w-3 h-3" aria-hidden="true" />
                    <span>{study.badge}</span>
                  </span>
                </div>

                <p className="text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0] mb-1.5">
                  {study.sector}
                </p>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#111310] dark:text-[#F3F5F4] mb-4 leading-snug">
                  {study.title}
                </h3>

                <dl className="space-y-3 text-xs sm:text-[13.5px] leading-relaxed">
                  <div>
                    <dt className="font-mono font-semibold uppercase tracking-wider text-[10px] text-[#60645E] dark:text-[#9BA3A0] mb-0.5">
                      Problem
                    </dt>
                    <dd className="text-[#454944] dark:text-[#B4BCB8]">{study.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold uppercase tracking-wider text-[10px] text-[#60645E] dark:text-[#9BA3A0] mb-0.5">
                      System Built
                    </dt>
                    <dd className="text-[#454944] dark:text-[#B4BCB8]">{study.architecture}</dd>
                  </div>
                  <div>
                    <dt className="font-mono font-semibold uppercase tracking-wider text-[10px] text-emerald-800 dark:text-[#34D399] mb-0.5">
                      Practical Value
                    </dt>
                    <dd className="text-[#111310] dark:text-[#E2E8F0] font-medium">{study.outcome}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#60645E] dark:text-[#9BA3A0]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
                  <span>Human oversight ready</span>
                </span>
                <a
                  href={study.actionHref}
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:underline"
                >
                  <span>{study.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
