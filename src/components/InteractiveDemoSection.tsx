import React, { useState, useEffect } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  CalendarCheck,
  Mail,
  Users,
  ShieldCheck,
  Send,
} from 'lucide-react';

interface DemoMessage {
  sender: 'user' | 'ai';
  text: string;
}

const SCRIPTED_SEQUENCE: DemoMessage[] = [
  {
    sender: 'user',
    text: 'Hi! We miss inbound calls and WhatsApp messages after 5 PM. Can you automate lead qualification and booking?',
  },
  {
    sender: 'ai',
    text: 'Yes—we build 24/7 AI voice receptionists and WhatsApp/web assistants grounded in your business rules. What calendar and CRM tools do you currently use?',
  },
  {
    sender: 'user',
    text: 'Google Calendar and our sales CRM. How fast can we get started?',
  },
  {
    sender: 'ai',
    text: 'Typical rollout takes 2–4 weeks with human escalation built in. I have reserved a 30-min Strategy Call slot and logged your stack notes for our team!',
  },
];

interface InteractiveDemoSectionProps {
  onOpenBookCall?: () => void;
}

export const InteractiveDemoSection: React.FC<InteractiveDemoSectionProps> = ({
  onOpenBookCall,
}) => {
  const [visibleCount, setVisibleCount] = useState<number>(4);
  const [customMessages, setCustomMessages] = useState<DemoMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [isReplaying, setIsReplaying] = useState(false);

  useEffect(() => {
    if (!isReplaying) return;
    if (visibleCount >= SCRIPTED_SEQUENCE.length) {
      setIsReplaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isReplaying, visibleCount]);

  const handleReplay = () => {
    setCustomMessages([]);
    setVisibleCount(1);
    setIsReplaying(true);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    const reply =
      'Great question! MetricDevs connects AI voice, chat, and workflow automations to your calendar, CRM, and finance tools with explicit human approval gates. Book a free call to map your architecture.';
    setCustomMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'ai', text: reply },
    ]);
    setChatInput('');
  };

  const displayedMessages = [
    ...SCRIPTED_SEQUENCE.slice(0, visibleCount),
    ...customMessages,
  ];

  const crmDone = visibleCount >= 2 || customMessages.length > 0;
  const calendarDone = visibleCount >= 4 || customMessages.length > 0;
  const emailDone = visibleCount >= 4;
  const oversightDone = visibleCount >= 3;

  return (
    <section
      id="demo"
      aria-labelledby="demo-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--bg)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Single-column above Automara Demo App Frame) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="mb-4">
            <span className="eyebrow eyebrow--center">SEE IT IN ACTION</span>
          </div>
          <h2
            id="demo-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)] mb-4"
          >
            Meet your new AI team member
          </h2>
          <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed mb-6">
            Watch how MetricDevs qualifies an inbound enquiry in real time while triggering structured CRM, calendar, and human-oversight actions in parallel.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReplay}
              className="btn-x btn-x--accent"
            >
              <span>Replay Live Demo</span>
              <span className="btn-x__icon" aria-hidden="true">
                <RotateCcw className="w-4 h-4" />
              </span>
            </button>
            {onOpenBookCall && (
              <button
                type="button"
                onClick={onOpenBookCall}
                className="px-5 py-3 rounded-full border border-[var(--line-strong)] text-xs sm:text-sm font-semibold text-[var(--heading)] hover:bg-[var(--card-2)] transition-colors cursor-pointer"
              >
                Build This For My Team →
              </button>
            )}
          </div>
        </div>

        {/* Automara Demo App Window (Chat + Agent Actions) */}
        <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--line-strong)] p-3 sm:p-4 shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
            {/* Left: Live Chat Frame */}
            <div className="lg:col-span-7 rounded-[18px] bg-[var(--card)] border border-[var(--line)] p-5 flex flex-col justify-between min-h-[390px]">
              <div>
                {/* Agent Status Bar */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[var(--line)]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-[#D4FF3F] text-[#111111] font-bold text-xs flex items-center justify-center">
                      M
                    </span>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[var(--heading)]">
                        MetricDevs AI Assistant
                      </div>
                      <div className="text-[11px] font-mono text-[var(--success)] flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)] animate-pulse" />
                        Online now
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[var(--card-2)] text-[10px] font-mono text-[var(--muted)]">
                    24/7 Active
                  </span>
                </div>

                {/* Chat Transcript */}
                <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1" aria-live="polite">
                  {displayedMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] font-medium rounded-tr-sm'
                            : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--heading)] rounded-tl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isReplaying && (
                    <div className="flex justify-start">
                      <div className="px-3.5 py-2 rounded-2xl bg-[var(--surface)] border border-[var(--line)] inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] animate-bounce [animation-delay:0.3s]" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive Input */}
              <form onSubmit={handleSendCustom} className="mt-4 pt-3 border-t border-[var(--line)] flex gap-2">
                <input
                  id="automara-demo-chat-input"
                  name="demoMessage"
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Try typing a question about your workflow..."
                  aria-label="Send a message in the AI demo"
                  className="flex-1 px-4 py-2 rounded-full text-xs bg-[var(--surface)] border border-[var(--line)] text-[var(--heading)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[#D4FF3F]"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 transition-transform"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Right: Agent Actions Stack */}
            <div className="lg:col-span-5 rounded-[18px] bg-[var(--card)] border border-[var(--line)] p-5 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[var(--muted)] mb-4">
                  Agent Actions
                </div>

                <div className="space-y-3">
                  {[
                    {
                      icon: Users,
                      title: 'CRM: Lead created & scored',
                      detail: 'Captured channel, intent & software stack',
                      done: crmDone,
                    },
                    {
                      icon: CalendarCheck,
                      title: 'Calendar: Demo slot booked',
                      detail: 'Real-time availability confirmed',
                      done: calendarDone,
                    },
                    {
                      icon: Mail,
                      title: 'Email: Confirmation sent',
                      detail: 'Calendar invite & prep notes delivered',
                      done: emailDone,
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Human Oversight: Ready',
                      detail: 'Transcript logged for team review',
                      done: oversightDone,
                    },
                  ].map((act) => {
                    const Icon = act.icon;
                    return (
                      <div
                        key={act.title}
                        data-done={act.done ? 'true' : 'false'}
                        className={`p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3 ${
                          act.done
                            ? 'bg-emerald-500/[0.06] dark:bg-[#D4FF3F]/[0.08] border-emerald-500/40 dark:border-[#D4FF3F]/45'
                            : 'bg-[var(--surface)] border-[var(--line)] opacity-55'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            act.done
                              ? 'bg-[#D4FF3F] text-[#111111]'
                              : 'bg-[var(--card-2)] text-[var(--muted)]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[var(--heading)]">
                              {act.title}
                            </span>
                            {act.done && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] shrink-0" aria-hidden="true" />
                            )}
                          </div>
                          <p className="text-[11px] text-[var(--text)] mt-0.5">
                            {act.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--line)] flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
                <span>Sync latency</span>
                <span className="text-[var(--hl-text)] font-semibold">Real-time webhook</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
