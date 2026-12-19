import React from 'react';
import { ShieldAlert, UserCheck, Lock, FileCheck, PlugZap } from 'lucide-react';

const OVERSIGHT_PILLARS = [
  {
    icon: UserCheck,
    title: 'Instant Human Handoff',
    description:
      'Whenever a caller or chat visitor asks for a specialist, expresses urgency, or hits a low-confidence topic, the system transfers cleanly to your staff with a full summary.',
  },
  {
    icon: FileCheck,
    title: 'Approval Gates Before Action',
    description:
      'Client emails can stage as ready-to-send drafts, and invoice or CRM mutations pause for explicit team approval whenever dollar or variance thresholds trigger.',
  },
  {
    icon: ShieldAlert,
    title: 'Non-Diagnostic Clinic Guardrails',
    description:
      'Healthcare assistants are scoped strictly to scheduling, intake forms, and administrative FAQs—never providing clinical diagnoses or medical advice.',
  },
  {
    icon: Lock,
    title: 'Data Privacy & Full Ownership',
    description:
      'Zero-data-retention APIs or private VPC hosting, strict schema validation on every tool call, and 100% source-code ownership in your infrastructure.',
  },
];

const INTEGRATIONS = [
  'Google Calendar',
  'Microsoft Outlook',
  'WhatsApp Business API',
  'Instagram & Messenger',
  'HubSpot & Pipedrive',
  'Accounting & Finance Platforms',
  'Payment & Billing APIs',
  'Gmail & Slack',
];

export const HumanOversightSection: React.FC = () => {
  return (
    <section
      id="human-oversight"
      aria-labelledby="oversight-heading"
      className="relative w-full py-20 sm:py-24 border-t border-black/[0.04] dark:border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white dark:bg-[#111714] border border-black/[0.08] dark:border-white/[0.08] p-7 sm:p-10 lg:p-12 shadow-sm">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F8EE] dark:bg-[#122A1E] border border-[#BCE8D3]/60 dark:border-emerald-500/25 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#111916] dark:text-[#E8F8F0]">
                AI WITH HUMAN OVERSIGHT
              </span>
            </div>
            <h2
              id="oversight-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] mb-3"
            >
              Automation you control—never an unchecked black box.
            </h2>
            <p className="text-sm sm:text-base text-[#60645E] dark:text-[#9BA3A0] leading-relaxed">
              Business owners should never have to give an AI unrestricted access to customers or finances. Every MetricDevs system ships with clear escalation paths, approval rules, and audit logs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {OVERSIGHT_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-[#FAFCFA] dark:bg-[#0D120F] border border-black/[0.06] dark:border-white/[0.08] flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E5F8EE] dark:bg-[#122A1E] border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-emerald-700 dark:text-[#34D399]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#111310] dark:text-[#F3F5F4] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#60645E] dark:text-[#9BA3A0]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Integrations Strip */}
          <div className="pt-7 border-t border-black/[0.06] dark:border-white/[0.08]">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#60645E] dark:text-[#9BA3A0] mb-4">
              <PlugZap className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
              <span>Plugs into the software your team already runs</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {INTEGRATIONS.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 rounded-full text-xs font-mono font-medium bg-[#F4F5F2] dark:bg-[#17201B] border border-black/[0.06] dark:border-white/10 text-[#111310] dark:text-[#E2E8F0]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
