import React from 'react';
import { Plus, ArrowRight } from 'lucide-react';

interface FaqEntry {
  num: string;
  question: string;
  answer: string;
}

const HOME_FAQS: FaqEntry[] = [
  {
    num: '01',
    question: 'What does MetricDevs build and how is custom pricing determined?',
    answer:
      'We build AI voice receptionists, website and Meta (WhatsApp, Instagram, Messenger) chatbots, workflow and finance automations, executive dashboards, and custom software. Pricing is scoped transparently after a free 30-minute discovery call based on your integrations and workflow complexity.',
  },
  {
    num: '02',
    question: 'Can AI connect with our existing calendar, CRM, and finance tools?',
    answer:
      'Yes. We integrate directly via official APIs and webhooks across CRM & sales platforms, Google/Outlook calendars, email & Meta messaging, payments & finance systems, and internal databases.',
  },
  {
    num: '03',
    question: 'How do you keep AI accurate and prevent unwanted responses?',
    answer:
      'We combine Retrieval-Augmented Generation (RAG) grounded in your approved documentation, strict JSON schema validation on tool calls, and explicit human-in-the-loop escalation or draft-before-send approval gates.',
  },
  {
    num: '04',
    question: 'How long does it take to launch our first automation?',
    answer:
      'Focused AI assistants, voice receptionists, and workflow pipelines typically go live within 2 to 4 weeks, starting with an architecture audit in week one and stress-testing against real edge cases before launch.',
  },
  {
    num: '05',
    question: 'Do we own the code and automations once they are built?',
    answer:
      'Yes—100%. Every workflow, integration, and custom application is deployed inside your own accounts with full documentation and team handoff training, with zero proprietary lock-in.',
  },
];

interface HomeFaqSectionProps {
  onOpenAria?: () => void;
}

export const HomeFaqSection: React.FC<HomeFaqSectionProps> = ({ onOpenAria }) => {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--line)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <div className="mb-4">
              <span className="eyebrow">FAQ</span>
            </div>
            <h2
              id="home-faq-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)] mb-4"
            >
              Frequently asked questions
            </h2>
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed mb-8">
              Clear answers on implementation timelines, custom pricing, integrations, and human oversight.
            </p>

            {/* Still Have Questions Card */}
            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex -space-x-2" aria-hidden="true">
                  <span className="w-9 h-9 rounded-full bg-[#D4FF3F] text-[#111111] font-bold text-xs flex items-center justify-center border-2 border-[var(--card)]">
                    MD
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#B8A6FF] text-[#111111] font-bold text-xs flex items-center justify-center border-2 border-[var(--card)]">
                    AI
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#8EE3FF] text-[#111111] font-bold text-xs flex items-center justify-center border-2 border-[var(--card)]">
                    EN
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[var(--success)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
                  Online now
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-[var(--heading)] mb-1.5">
                Still have questions?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text)] leading-relaxed mb-5">
                Ask Aria our Architecture Advisor right away, or send us your workflow details for custom pricing.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {onOpenAria ? (
                  <button
                    type="button"
                    onClick={onOpenAria}
                    className="btn-x btn-x--accent"
                  >
                    <span>Ask a Question</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <a href="/contact" className="btn-x btn-x--accent">
                    <span>Contact Us</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Native <details> Accordion with Dark Active Inversion */}
          <div className="lg:col-span-7 space-y-3">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={faq.num}
                open={idx === 0}
                className="group rounded-[18px] bg-[var(--card)] border border-[var(--line)] open:bg-[#111111] dark:open:bg-[#1F2418] open:text-white open:border-[#111111] dark:open:border-[#D4FF3F]/40 transition-colors shadow-2xs"
              >
                <summary className="automara-faq-summary p-5 sm:p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-xs font-mono font-bold text-[var(--muted)] group-open:text-[#D4FF3F] shrink-0">
                      {faq.num}
                    </span>
                    <span className="font-display text-base sm:text-[17px] font-bold text-[var(--heading)] group-open:text-white leading-snug">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className="w-8 h-8 rounded-full bg-[var(--card-2)] group-open:bg-[#D4FF3F] text-[var(--heading)] group-open:text-[#111111] flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </summary>

                <div className="px-5 sm:px-6 pb-6 pl-14 text-sm leading-relaxed text-[var(--text)] group-open:text-white/80">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
