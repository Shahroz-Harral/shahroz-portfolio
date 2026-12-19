import React from 'react';
import {
  ArrowRight,
  Bot,
  GitBranch,
  MessageSquare,
  PhoneCall,
  Users,
  Code2,
  Check,
  Loader2,
  Sparkles,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenBookCall?: () => void;
  onOpenAria?: () => void;
}

const WAVE_HEIGHTS = [
  32, 65, 48, 88, 54, 96, 70, 42, 82, 60, 92, 46, 76, 38, 84, 58, 72, 44, 62, 34,
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenBookCall,
  onOpenAria,
}) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--line)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="eyebrow">WHAT WE DO</span>
            </div>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)]"
            >
              AI solutions built around your business
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:items-end gap-3">
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed lg:text-right">
              Every system is custom-engineered around your tools, rules, and customer journeys—never rigid cookie-cutter templates.
            </p>
            <a
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[var(--hl-text)] hover:underline"
            >
              <span>Full service catalog</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 6-Column Automara Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* 01 — CUSTOM AI AGENTS (span 2) */}
          <article className="lg:col-span-2 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs group">
            <div>
              {/* Mini UI Preview */}
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-4 mb-5 space-y-2.5">
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--line)] text-xs">
                  <span className="flex items-center gap-2 font-medium text-[var(--heading)]">
                    <span className="w-4 h-4 rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    Qualify inbound lead
                  </span>
                  <span className="text-[10px] font-mono text-[var(--success)]">Done</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--line)] text-xs">
                  <span className="flex items-center gap-2 font-medium text-[var(--heading)]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--hl-text)]" />
                    Update CRM &amp; notify
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-bold">
                    Running
                  </span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[var(--card)] border border-[var(--line)] text-xs opacity-70">
                  <span className="font-medium text-[var(--text)]">
                    Draft tailored follow-up
                  </span>
                  <span className="text-[10px] font-mono text-[var(--muted)]">Queued</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <Bot className="w-5 h-5 text-[var(--hl-text)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--heading)]">
                  Custom AI Agents
                </h3>
              </div>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                Purpose-built AI assistants that handle enquiries, triage emails, and execute internal tasks with human guardrails.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--muted)]">01</span>
              <a
                href="/contact?service=ai-assistants-chatbots"
                className="text-xs font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] inline-flex items-center gap-1 transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 02 — WORKFLOW AUTOMATION (span 2) */}
          <article className="lg:col-span-2 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs group">
            <div>
              {/* 4-Node Horizontal Flow Preview */}
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-4 mb-5 flex flex-col justify-center min-h-[148px]">
                <div className="grid grid-cols-4 gap-2 items-center text-center relative">
                  {[
                    { label: 'Trigger', active: false },
                    { label: 'AI Logic', active: true },
                    { label: 'Sync', active: false },
                    { label: 'Done', active: false },
                  ].map((node) => (
                    <div
                      key={node.label}
                      className={`py-3 px-1.5 rounded-xl border text-[11px] font-bold ${
                        node.active
                          ? 'bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] border-[#D4FF3F]'
                          : 'bg-[var(--card)] text-[var(--heading)] border-[var(--line)]'
                      }`}
                    >
                      {node.label}
                    </div>
                  ))}
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-[var(--card-2)] overflow-hidden relative">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#111111] via-[#D4FF3F] to-[#12A150]" />
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-[var(--muted)]">
                  <span>Email · Forms · Webhooks</span>
                  <span className="text-[var(--success)] font-semibold">Auto-synced</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <GitBranch className="w-5 h-5 text-[var(--hl-text)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--heading)]">
                  Workflow Automation
                </h3>
              </div>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                Connect your inbox, calendar, billing, and internal tools so repetitive back-office tasks run reliably without manual entry.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--muted)]">02</span>
              <a
                href="/contact?service=workflow-automation"
                className="text-xs font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] inline-flex items-center gap-1 transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 03 — AI CHATBOTS (span 2) */}
          <article className="lg:col-span-2 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs group">
            <div>
              {/* 3-Bubble Chat Preview */}
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-4 mb-5 space-y-2 text-xs min-h-[148px]">
                <div className="flex justify-end">
                  <span className="px-3 py-1.5 rounded-2xl rounded-tr-sm bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-medium">
                    Do you have slots tomorrow?
                  </span>
                </div>
                <div className="flex justify-start">
                  <span className="px-3 py-1.5 rounded-2xl rounded-tl-sm bg-[var(--card)] border border-[var(--line)] text-[var(--heading)]">
                    Yes! 10:00 AM or 2:30 PM work. Which suits you?
                  </span>
                </div>
                <div className="flex justify-end">
                  <span className="px-3 py-1.5 rounded-2xl rounded-tr-sm bg-[#D4FF3F] text-[#111111] font-semibold">
                    10:00 AM — booked ✓
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <MessageSquare className="w-5 h-5 text-[var(--hl-text)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--heading)]">
                  AI Chatbots
                </h3>
              </div>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                24/7 website, WhatsApp, Instagram, and Messenger assistants that answer FAQs, qualify visitors, and book appointments.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--muted)]">03</span>
              <a
                href="/contact?service=meta-messaging-bots"
                className="text-xs font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] inline-flex items-center gap-1 transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 04 — AI VOICE AGENTS (wide span 3) */}
          <article className="lg:col-span-3 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs group">
            <div>
              {/* 20-Bar Animated Audio Waveform Preview */}
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-end gap-1.5 h-12" aria-hidden="true">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className="w-1.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F]"
                      style={{
                        height: `${h}%`,
                        animation: `waveBounce ${1.1 + (i % 5) * 0.18}s ease-in-out infinite`,
                        animationDelay: `${i * 0.06}s`,
                      }}
                    />
                  ))}
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-mono font-bold shrink-0 w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#111111] animate-pulse" />
                  <span>00:42 · Booking confirmed</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <PhoneCall className="w-5 h-5 text-[var(--hl-text)]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[var(--heading)]">
                  AI Voice Agents
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-[var(--text)] leading-relaxed mb-5">
                Natural-sounding AI phone receptionists that answer incoming calls 24/7, qualify enquiries, sync with Google or Outlook Calendar, and transfer urgent calls to your team.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--muted)]">04</span>
              <a
                href="/contact?service=ai-voice-agents"
                className="text-xs font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] inline-flex items-center gap-1 transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 05 — CRM & SALES AUTOMATION (wide span 3) */}
          <article className="lg:col-span-3 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs group">
            <div>
              {/* 3 Scored Lead Rows */}
              <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] p-4 mb-6 space-y-2.5">
                {[
                  { name: 'Inbound Demo Request', score: 94, tag: 'Hot', highlight: true },
                  { name: 'WhatsApp Consultation', score: 86, tag: 'Hot', highlight: true },
                  { name: 'Email Pricing Enquiry', score: 68, tag: 'Warm', highlight: false },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="px-3.5 py-2 rounded-xl bg-[var(--card)] border border-[var(--line)] flex items-center justify-between gap-3"
                  >
                    <span className="text-xs font-semibold text-[var(--heading)] truncate">
                      {row.name}
                    </span>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="w-16 h-1.5 rounded-full bg-[var(--card-2)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#111111] dark:bg-[#D4FF3F]"
                          style={{ width: `${row.score}%` }}
                        />
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          row.highlight
                            ? 'bg-[#D4FF3F] text-[#111111]'
                            : 'bg-[var(--card-2)] text-[var(--text)]'
                        }`}
                      >
                        {row.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <Users className="w-5 h-5 text-[var(--hl-text)]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[var(--heading)]">
                  CRM &amp; Sales Automation
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-[var(--text)] leading-relaxed mb-5">
                Automatically capture leads from calls, forms, and social DMs, enrich records, trigger instant follow-ups, and keep your sales pipeline clean without manual updates.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--muted)]">05</span>
              <a
                href="/contact?service=general-strategy"
                className="text-xs font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] inline-flex items-center gap-1 transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* 06 — CUSTOM AI & SOFTWARE DEVELOPMENT (wide span 3) */}
          <article className="lg:col-span-3 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--line-strong)] transition-all shadow-2xs group">
            <div>
              {/* Monospace Code Preview */}
              <div className="rounded-2xl bg-[#111111] text-[#E5E5DF] p-4 mb-6 font-mono text-[11.5px] leading-relaxed overflow-x-auto border border-white/10">
                <div>
                  <span className="text-[#D4FF3F]">async function</span>{' '}
                  <span className="text-white">routeCustomerRequest</span>(payload) {'{'}
                </div>
                <div className="pl-4 text-[#A3A39A]">
                  const verified = schema.parse(payload);
                </div>
                <div className="pl-4">
                  <span className="text-[#D4FF3F]">if</span> (verified.needsHuman){' '}
                  <span className="text-[#34D399]">return escalateToTeam(verified);</span>
                </div>
                <div className="pl-4">
                  <span className="text-[#D4FF3F]">return</span> syncCrmAndCalendar(verified);
                </div>
                <div>{'}'}</div>
              </div>

              <div className="flex items-center gap-2.5 mb-2">
                <Code2 className="w-5 h-5 text-[var(--hl-text)]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[var(--heading)]">
                  Custom AI, Dashboards &amp; Software
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-[var(--text)] leading-relaxed mb-5">
                Modern websites, bespoke software, automated invoicing flows, and live executive dashboards where you can ask plain-English questions about your business data.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[var(--muted)]">06</span>
              <a
                href="/contact?service=websites-custom-software"
                className="text-xs font-semibold text-[var(--heading)] group-hover:text-[var(--hl-text)] inline-flex items-center gap-1 transition-colors"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* + — NOT SURE WHERE TO START? (wide contrast card span 3) */}
          <article className="lg:col-span-3 rounded-[20px] bg-[#111111] dark:bg-[#1A1C18] text-white border border-[#111111] dark:border-[#D4FF3F]/30 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#D4FF3F]/15 blur-2xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-bold mb-5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Custom Architecture</span>
              </span>
              <h3 className="font-display text-2xl sm:text-[28px] font-bold text-white mb-3 leading-snug">
                Not sure where to start?
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-7 max-w-md">
                Tell us which manual tasks slow your team down. We will map the highest-ROI automation opportunities in a free 30-minute strategy call.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {onOpenBookCall ? (
                  <button
                    type="button"
                    onClick={onOpenBookCall}
                    className="btn-x btn-x--lime"
                  >
                    <span>Book a Free Call</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <a href="/contact#book" className="btn-x btn-x--lime">
                    <span>Book a Free Call</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                )}

                {onOpenAria && (
                  <button
                    type="button"
                    onClick={onOpenAria}
                    className="px-4 py-2.5 rounded-full border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Ask Aria Advisor
                  </button>
                )}
              </div>
            </div>

            <div className="relative z-10 pt-5 mt-6 border-t border-white/15 flex items-center justify-between text-xs font-mono text-white/60">
              <span>+</span>
              <span>Custom quote after scope</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
