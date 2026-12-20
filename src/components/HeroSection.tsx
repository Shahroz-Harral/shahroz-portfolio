import React, { useState, useEffect, lazy, Suspense } from 'react';
import {
  ArrowRight,
  Bot,
  PhoneCall,
  Mail,
  Receipt,
  CheckCircle2,
  CalendarCheck,
  Cpu,
  UserCheck,
  Zap,
} from 'lucide-react';

const VaporType = lazy(() => import('./react-bits/VaporType/VaporType'));

export interface HeroSectionProps {
  onBookCallClick?: () => void;
}

const CONTROL_AGENTS = [
  {
    id: 'lead',
    name: 'Lead Agent',
    metric: '142 tasks today',
    dotClass: 'bg-[#12A150]',
    icon: UserCheck,
  },
  {
    id: 'support',
    name: 'Support Agent',
    metric: '89 tickets',
    dotClass: 'bg-[#12A150]',
    icon: Bot,
  },
  {
    id: 'invoice',
    name: 'Invoice Agent',
    metric: '36 invoices',
    dotClass: 'bg-[#FFB547]',
    icon: Receipt,
  },
  {
    id: 'voice',
    name: 'Voice Agent',
    metric: 'Idle',
    dotClass: 'bg-[var(--muted)]',
    icon: PhoneCall,
  },
];

export function HeroSection({ onBookCallClick }: HeroSectionProps) {
  const [isDark, setIsDark] = useState(false);
  const [effectsMounted, setEffectsMounted] = useState(false);
  const [activeAgentId, setActiveAgentId] = useState<string>('lead');

  useEffect(() => {
    const root = document.documentElement;
    setIsDark(root.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(root.classList.contains('dark'));
    });
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Defer WebGL / Three.js (~535 KB) until after initial paint & browser idle
    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const mountEffects = () => {
      if (!cancelled) setEffectsMounted(true);
    };

    const schedule = () => {
      const win = window as Window & {
        requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(mountEffects, { timeout: 2000 });
      } else {
        timeoutId = globalThis.setTimeout(mountEffects, 1200) as unknown as number;
      }
    };

    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  const activeAgent =
    CONTROL_AGENTS.find((a) => a.id === activeAgentId) ?? CONTROL_AGENTS[0];

  return (
    <section
      id="heroTrack"
      aria-label="Hero Section"
      className="relative w-full overflow-hidden bg-[var(--bg)] text-[var(--heading)] pt-28 sm:pt-32 lg:pt-36 pb-0 border-b border-[var(--line)]"
    >
      {/* Subtle 72px Automara grid background */}
      <div
        className="absolute inset-0 pointer-events-none automara-grid-bg"
        aria-hidden="true"
      />

      {/* Decorative Floating Parallax Micro-Cards (Desktop XL) */}
      <div className="hidden xl:block pointer-events-none" aria-hidden="true">
        <div className="absolute left-10 top-32 flex items-center gap-2.5 animate-floaty">
          <div className="w-[54px] h-[54px] rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center -rotate-6">
            <Bot className="w-5 h-5 text-[var(--hl-text)]" />
          </div>
          <div className="w-[54px] h-[54px] rounded-2xl bg-[#D4FF3F] border border-[#111111]/15 shadow-sm flex items-center justify-center rotate-6">
            <PhoneCall className="w-5 h-5 text-[#111111]" />
          </div>
          <div className="w-[54px] h-[54px] rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center -rotate-3">
            <CalendarCheck className="w-5 h-5 text-[var(--heading)]" />
          </div>
        </div>

        <div
          className="absolute left-8 top-64 w-56 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] p-3.5 shadow-[var(--shadow-card)] animate-floaty"
          style={{ animationDelay: '0.8s' }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-bold text-[var(--heading)]">
              New lead scored
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-bold">
              Hot
            </span>
          </div>
          <p className="text-[11px] text-[var(--muted)] mb-2.5">
            Score 92/100 · Calendar booked
          </p>
          <div className="h-1.5 w-full rounded-full bg-[var(--card-2)] overflow-hidden">
            <div className="h-full w-[92%] rounded-full bg-[#D4FF3F]" />
          </div>
        </div>

        <div
          className="absolute right-10 top-36 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] px-4 py-3 shadow-[var(--shadow-card)] flex items-center gap-2.5 animate-floaty"
          style={{ animationDelay: '1.2s' }}
        >
          <span className="w-7 h-7 rounded-full bg-emerald-500/15 text-[var(--success)] flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </span>
          <div className="text-left">
            <div className="text-xs font-bold text-[var(--heading)]">Invoice #2231 sent</div>
            <div className="text-[10px] font-mono text-[var(--muted)]">Synced automatically</div>
          </div>
        </div>

        <div
          className="absolute right-14 top-72 w-16 h-16 rounded-full bg-[#D4FF3F] border-4 border-[#D4FF3F]/30 shadow-lg flex items-center justify-center animate-floaty"
          style={{ animationDelay: '1.6s' }}
        >
          <Cpu className="w-7 h-7 text-[#111111]" />
        </div>
      </div>

      {/* Main Centered Hero Copy + CTAs */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <span className="eyebrow eyebrow--center">
            AI AUTOMATION AGENCY FOR GROWING BUSINESSES
          </span>
        </div>

        {/* Automara H1 Scale + Preserved VaporType Rotating Word Animation */}
        <h1
          id="heroTitle"
          className="h1-automara text-[var(--heading)] mb-6 max-w-4xl mx-auto"
        >
          <span>We make your business more </span>
          <span className="inline-block sm:whitespace-nowrap align-baseline text-[var(--hl-text)]">
            {effectsMounted ? (
              <Suspense fallback={<span>efficient.</span>}>
                <VaporType
                  words={[
                    'efficient.',
                    'responsive.',
                    'consistent.',
                    'scalable.',
                    'productive.',
                  ]}
                  as="span"
                  align="start"
                  color="currentColor"
                  vaporColor={isDark ? '#D4FF3F' : '#6A8F00'}
                  density={1.2}
                  particleSize={1.2}
                  spread={1.2}
                  rise={1}
                  turbulence={0.8}
                  diffusion={0.35}
                  grain={1}
                  sweep="left"
                  stagger={0.8}
                  condense={1.8}
                  hold={2.4}
                  dissolve={2}
                  overlap={0.6}
                  loop={true}
                  startOnView={true}
                  interactive={true}
                  breath={1}
                  breathRadius={0.8}
                  recovery={1.2}
                  clickAdvance={true}
                  pauseOnHover={true}
                  area="parent"
                  className="align-baseline"
                />
              </Suspense>
            ) : (
              <span>efficient.</span>
            )}
          </span>
        </h1>

        <p className="max-w-[560px] mx-auto text-[1.08rem] sm:text-[1.15rem] text-[var(--text)] leading-relaxed mb-8">
          We build custom AI agents, 24/7 voice &amp; messaging assistants, and automated workflows that capture leads and remove repetitive manual work.
        </p>

        {/* CTA Row + Caveat Doodle */}
        <div className="relative inline-flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-16 sm:mb-20">
          <button
            type="button"
            onClick={onBookCallClick}
            className="btn-x btn-x--accent"
            id="btnStartNow"
          >
            <span>Book a Free Strategy Call</span>
            <span className="btn-x__icon" aria-hidden="true">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          <a
            href="/services"
            className="btn-x btn-x--ghost"
            id="btnExploreSolutionsHero"
          >
            <span>Explore Services</span>
            <span className="btn-x__icon" aria-hidden="true">
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>

          <div
            className="hidden md:flex items-center gap-1.5 absolute -left-40 -top-4 rotate-[6deg] pointer-events-none select-none"
            aria-hidden="true"
          >
            <span className="font-script text-[1.35rem] font-semibold text-[var(--hl-text)] whitespace-nowrap">
              Free 30-min call
            </span>
            <svg
              className="w-8 h-6 text-[var(--hl-text)]"
              viewBox="0 0 40 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 4 C 18 2, 28 10, 36 22" />
              <path d="M37 14 L 36 22 L 28 20" />
            </svg>
          </div>
        </div>

        {/* ================================================================= */}
        {/* METRICDEVS CONTROL CENTER (Exact Automara11 .console, 2-Column)   */}
        {/* ================================================================= */}
        <div className="max-w-[1280px] mx-auto rounded-t-[28px] bg-[var(--surface)] border border-b-0 border-[var(--line-strong)] shadow-[var(--shadow-card)] overflow-hidden text-left">
          {/* Top Bar (.console__bar, height 62px) */}
          <div className="min-h-[62px] px-5 py-3.5 bg-[var(--surface)] border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-[#E3E3DB] dark:bg-white/15" />
                <span className="w-3 h-3 rounded-full bg-[#E3E3DB] dark:bg-white/15" />
                <span className="w-3 h-3 rounded-full bg-[#E3E3DB] dark:bg-white/15" />
              </div>
              <span className="text-[0.88rem] font-medium text-[var(--heading)]">
                MetricDevs Control Center · Lead &amp; Ops Orchestration
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-xs font-medium text-[var(--heading)]">
              <span className="w-2 h-2 rounded-full bg-[#12A150] animate-pulse" aria-hidden="true" />
              <span>Workflow running</span>
            </div>
          </div>

          {/* 2-Column Body: 240px Left Agents + 1fr Center Canvas (No Live Activity feed) */}
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] min-h-[520px]">
            {/* Left Sidebar (.console__side) */}
            <div className="px-3.5 py-5 bg-[var(--surface)] border-b lg:border-b-0 lg:border-r border-[var(--line)] flex flex-col justify-between">
              <div>
                <div className="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--muted)] mx-2 mb-3">
                  YOUR AI AGENTS
                </div>

                <div className="space-y-1.5">
                  {CONTROL_AGENTS.map((agent) => {
                    const Icon = agent.icon;
                    const isSelected = activeAgentId === agent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => setActiveAgentId(agent.id)}
                        className={`w-full text-left flex items-center gap-3 p-2.5 rounded-xl text-[0.88rem] transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--card-2)]'
                            : 'hover:bg-[var(--card-2)]/60'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111]'
                              : 'bg-[var(--card)] border border-[var(--line)] text-[var(--heading)]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-[var(--heading)] leading-tight truncate">
                            {agent.name}
                          </div>
                          <small className="block text-[0.75rem] text-[var(--muted)] leading-tight mt-0.5">
                            {agent.metric}
                          </small>
                        </div>
                        <span className={`w-2 h-2 rounded-full ml-auto shrink-0 ${agent.dotClass}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Usage Stat Card (.console__usage) */}
              <div className="mt-6 mx-2 p-4 rounded-[14px] bg-[var(--card)] border border-[var(--line)] text-[0.8rem]">
                <div className="text-[var(--text)] mb-1">Hours saved this month</div>
                <strong className="block text-[1.6rem] font-bold tracking-tight text-[var(--heading)] leading-none">
                  128 hrs
                </strong>
                <div className="h-1.5 mt-2.5 rounded-full bg-[var(--card-2)] overflow-hidden">
                  <span className="block h-full w-[72%] rounded-full bg-[#111111] dark:bg-[#D4FF3F]" />
                </div>
              </div>
            </div>

            {/* Center Workflow Canvas (.canvas) */}
            <div className="relative bg-[var(--card)] automara-dot-grid min-h-[460px] md:min-h-[520px] p-6 overflow-hidden">
              {/* Desktop Absolute Node Graph + Cubic Bezier SVG Connectors */}
              <div className="hidden md:block relative w-full h-[472px]">
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 1000 560"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="heroPulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={isDark ? '#D4FF3F' : '#111111'} stopOpacity="0.2" />
                      <stop offset="50%" stopColor="#9BC400" />
                      <stop offset="100%" stopColor="#D4FF3F" />
                    </linearGradient>
                  </defs>

                  {/* Base Bezier Lines */}
                  <path d="M200 123 C 200 260, 500 160, 500 280" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
                  <path d="M500 280 C 500 160, 800 250, 800 112" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
                  <path d="M500 280 C 500 400, 220 330, 220 459" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
                  <path d="M500 280 C 500 400, 780 330, 780 448" fill="none" stroke="var(--line-strong)" strokeWidth="2" />

                  {/* Animated Gradient Pulse Overlays */}
                  <path d="M200 123 C 200 260, 500 160, 500 280" fill="none" stroke="url(#heroPulseGrad)" strokeWidth="3" className="animate-canvas-pulse" />
                  <path d="M500 280 C 500 160, 800 250, 800 112" fill="none" stroke="url(#heroPulseGrad)" strokeWidth="3" className="animate-canvas-pulse" style={{ animationDelay: '-1s' }} />
                  <path d="M500 280 C 500 400, 220 330, 220 459" fill="none" stroke="url(#heroPulseGrad)" strokeWidth="3" className="animate-canvas-pulse" style={{ animationDelay: '-2s' }} />
                  <path d="M500 280 C 500 400, 780 330, 780 448" fill="none" stroke="url(#heroPulseGrad)" strokeWidth="3" className="animate-canvas-pulse" />
                </svg>

                {/* Node 1: Trigger (top 22%, left 20%) */}
                <div className="absolute top-[22%] left-[20%] -translate-x-1/2 -translate-y-1/2 w-[210px] p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] text-[0.8rem] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--heading)]">New lead form</div>
                    <div className="text-[0.74rem] text-[var(--muted)]">Trigger · just now</div>
                  </div>
                </div>

                {/* Node 2: Central AI Agent (top 50%, left 50%, width 240px, 2px solid ink) */}
                <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[240px] p-4 rounded-2xl bg-[var(--card)] border-2 border-[#111111] dark:border-[#D4FF3F] shadow-[var(--shadow-card)] text-[0.8rem] z-10">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="font-bold text-[var(--heading)]">
                      {activeAgent.name} · Qualify
                    </div>
                  </div>
                  <div className="space-y-1.5 mb-2.5" aria-hidden="true">
                    <div className="h-1 w-[40%] rounded-full bg-[var(--heading)] animate-think-bar" />
                    <div className="h-1 w-[25%] rounded-full bg-[#D4FF3F] animate-think-bar" style={{ animationDelay: '0.25s' }} />
                    <div className="h-1 w-[20%] rounded-full bg-[var(--muted)] animate-think-bar" style={{ animationDelay: '0.5s' }} />
                  </div>
                  <div className="text-[0.74rem] font-mono text-[var(--hl-text)] font-semibold">
                    Score: 92/100 · 3 sec
                  </div>
                </div>

                {/* Node 3: Update CRM (top 20%, left 80%) */}
                <div className="absolute top-[20%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-[210px] p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] text-[0.8rem] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--heading)]">Update CRM</div>
                    <div className="text-[0.74rem] text-[var(--success)] font-medium">Deal created · ✓</div>
                  </div>
                </div>

                {/* Node 4: Send follow-up (top 82%, left 22%) */}
                <div className="absolute top-[82%] left-[22%] -translate-x-1/2 -translate-y-1/2 w-[210px] p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] text-[0.8rem] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--heading)]">Send follow-up</div>
                    <div className="text-[0.74rem] text-[var(--success)] font-medium">Personalized · ✓</div>
                  </div>
                </div>

                {/* Node 5: Book meeting (top 80%, left 78%) */}
                <div className="absolute top-[80%] left-[78%] -translate-x-1/2 -translate-y-1/2 w-[210px] p-3.5 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] text-[0.8rem] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--heading)]">Book meeting</div>
                    <div className="text-[0.74rem] text-[var(--success)] font-medium">Tue · 3:00 PM · ✓</div>
                  </div>
                </div>
              </div>

              {/* Mobile Stacked Fallback (< 768px) */}
              <div className="md:hidden space-y-3">
                {[
                  { title: 'New lead form', sub: 'Trigger · just now', highlight: false },
                  { title: `${activeAgent.name} · Qualify`, sub: 'Score: 92/100 · 3 sec', highlight: true },
                  { title: 'Update CRM', sub: 'Deal created · ✓', highlight: false },
                  { title: 'Send follow-up', sub: 'Personalized · ✓', highlight: false },
                  { title: 'Book meeting', sub: 'Tue · 3:00 PM · ✓', highlight: false },
                ].map((n) => (
                  <div
                    key={n.title}
                    className={`p-3.5 rounded-2xl border text-xs ${
                      n.highlight
                        ? 'bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] border-[#D4FF3F]'
                        : 'bg-[var(--card)] border-[var(--line-strong)] text-[var(--heading)]'
                    }`}
                  >
                    <div className="font-bold">{n.title}</div>
                    <div className="text-[11px] opacity-75">{n.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
