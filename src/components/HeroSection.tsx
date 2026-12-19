import React, { useState, useEffect, lazy, Suspense } from 'react';
import {
  ArrowRight,
  Bot,
  PhoneCall,
  Mail,
  Receipt,
  CheckCircle2,
  CalendarCheck,
  Sparkles,
  Cpu,
} from 'lucide-react';

const VaporType = lazy(() => import('./react-bits/VaporType/VaporType'));

export interface HeroSectionProps {
  onBookCallClick?: () => void;
}

const CONTROL_AGENTS = [
  {
    id: 'voice',
    name: 'Voice Receptionist',
    role: 'Inbound calls & booking',
    status: 'Online',
    icon: PhoneCall,
  },
  {
    id: 'chat',
    name: 'Meta & Web Bot',
    role: 'WhatsApp, IG & site chat',
    status: 'Active',
    icon: Bot,
  },
  {
    id: 'email',
    name: 'Email Triage Agent',
    role: 'Drafts & CRM tagging',
    status: 'Active',
    icon: Mail,
  },
  {
    id: 'finance',
    name: 'Finance Ops Agent',
    role: 'Invoicing & ledger sync',
    status: 'Idle',
    icon: Receipt,
  },
];

export function HeroSection({ onBookCallClick }: HeroSectionProps) {
  const [isDark, setIsDark] = useState(false);
  const [effectsMounted, setEffectsMounted] = useState(false);
  const [activeAgentId, setActiveAgentId] = useState<string>('voice');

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
    const id = requestAnimationFrame(() => setEffectsMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const activeAgent =
    CONTROL_AGENTS.find((a) => a.id === activeAgentId) ?? CONTROL_AGENTS[0];

  return (
    <section
      id="heroTrack"
      aria-label="Hero Section"
      className="relative w-full overflow-hidden bg-[var(--bg)] text-[var(--heading)] pt-28 sm:pt-32 lg:pt-36 pb-0 border-b border-[var(--line)]"
    >
      {/* Subtle 72px Automara-style grid background */}
      <div
        className="absolute inset-0 pointer-events-none automara-grid-bg"
        aria-hidden="true"
      />

      {/* Decorative Floating Parallax Micro-Cards (Desktop XL) */}
      <div className="hidden xl:block pointer-events-none" aria-hidden="true">
        {/* Top-left tilted workflow tiles */}
        <div className="absolute left-10 top-32 flex items-center gap-2.5 animate-floaty">
          <div className="w-12 h-12 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center -rotate-6">
            <Bot className="w-5 h-5 text-[var(--hl-text)]" />
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#D4FF3F] border border-[#111111]/15 shadow-sm flex items-center justify-center rotate-6">
            <PhoneCall className="w-5 h-5 text-[#111111]" />
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center -rotate-3">
            <CalendarCheck className="w-5 h-5 text-[var(--heading)]" />
          </div>
        </div>

        {/* Mid-left lead qualification preview card */}
        <div
          className="absolute left-8 top-64 w-56 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] p-3.5 shadow-[var(--shadow-card)] animate-floaty"
          style={{ animationDelay: '0.8s' }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-[var(--heading)]">
              Inbound Lead Qualified
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-bold">
              Ready
            </span>
          </div>
          <p className="text-[11px] text-[var(--muted)] mb-2.5">
            WhatsApp DM → CRM synced
          </p>
          <div className="h-1.5 w-full rounded-full bg-[var(--card-2)] overflow-hidden">
            <div className="h-full w-[92%] rounded-full bg-[#D4FF3F]" />
          </div>
        </div>

        {/* Top-right invoice/booking badge */}
        <div
          className="absolute right-10 top-36 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] px-4 py-3 shadow-[var(--shadow-card)] flex items-center gap-2.5 animate-floaty"
          style={{ animationDelay: '1.2s' }}
        >
          <span className="w-7 h-7 rounded-full bg-emerald-500/15 text-[var(--success)] flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </span>
          <div className="text-left">
            <div className="text-xs font-bold text-[var(--heading)]">Slot Booked · 24/7</div>
            <div className="text-[10px] font-mono text-[var(--muted)]">Calendar synced</div>
          </div>
        </div>

        {/* Mid-right electric lime AI core badge */}
        <div
          className="absolute right-14 top-72 w-16 h-16 rounded-full bg-[#D4FF3F] border-4 border-[#D4FF3F]/30 shadow-lg flex items-center justify-center animate-floaty"
          style={{ animationDelay: '1.6s' }}
        >
          <Cpu className="w-7 h-7 text-[#111111]" />
        </div>
      </div>

      {/* Main Centered Hero Copy + CTAs */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <span className="eyebrow eyebrow--center">
            AI AUTOMATION AGENCY FOR GROWING BUSINESSES
          </span>
        </div>

        {/* Keep MetricDevs' signature VaporType changing word animation */}
        <h1
          id="heroTitle"
          className="font-display text-[2.25rem] sm:text-5xl lg:text-[4.1rem] font-bold tracking-[-0.025em] leading-[1.12] text-[var(--heading)] mb-6 max-w-4xl mx-auto"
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

        <p className="max-w-[580px] mx-auto text-base sm:text-lg text-[var(--text)] leading-relaxed mb-8">
          We build custom AI receptionists, 24/7 chatbots, and connected workflows that capture leads, book appointments, and eliminate repetitive manual work.
        </p>

        {/* CTA Row + Caveat Doodle Annotation */}
        <div className="relative inline-flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mb-12 sm:mb-14">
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

          {/* Caveat handwritten callout */}
          <div
            className="hidden md:flex items-center gap-1.5 absolute -right-40 -top-4 rotate-[-6deg] pointer-events-none select-none"
            aria-hidden="true"
          >
            <svg
              className="w-8 h-6 text-[var(--hl-text)]"
              viewBox="0 0 40 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M36 4 C 22 2, 12 10, 4 22" />
              <path d="M3 14 L 4 22 L 12 20" />
            </svg>
            <span className="font-script text-xl font-semibold text-[var(--hl-text)] whitespace-nowrap">
              Free 30-min call
            </span>
          </div>
        </div>

        {/* ================================================================= */}
        {/* METRICDEVS CONTROL CENTER WINDOW (2-Column: Agents + Canvas)      */}
        {/* Live Activity scrolling feed intentionally omitted per request    */}
        {/* ================================================================= */}
        <div className="max-w-5xl mx-auto rounded-t-[28px] bg-[var(--surface)] border border-b-0 border-[var(--line-strong)] shadow-[var(--shadow-card)] overflow-hidden text-left">
          {/* Window Chrome Bar */}
          <div className="px-5 py-3.5 bg-[var(--card)] border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <span className="text-xs font-mono font-medium text-[var(--muted)]">
                MetricDevs Control Center · Lead &amp; Ops Orchestration
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--card-2)] border border-[var(--line)] text-[11px] font-mono font-semibold text-[var(--heading)]">
              <span className="w-2 h-2 rounded-full bg-[#12A150] animate-pulse" aria-hidden="true" />
              <span>System active</span>
            </div>
          </div>

          {/* 2-Column Body: Left Agent Selector + Center Workflow Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
            {/* Left Sidebar: YOUR AI AGENTS */}
            <div className="lg:col-span-4 p-5 bg-[var(--card)] border-b lg:border-b-0 lg:border-r border-[var(--line)] flex flex-col justify-between gap-4">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[var(--muted)] mb-3">
                  Your AI Agents
                </div>

                <div className="space-y-2">
                  {CONTROL_AGENTS.map((agent) => {
                    const Icon = agent.icon;
                    const isSelected = activeAgentId === agent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => setActiveAgentId(agent.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? 'bg-[var(--card-2)] border-[var(--line-strong)] shadow-2xs'
                            : 'bg-transparent border-transparent hover:bg-[var(--card-2)]/60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-[#D4FF3F] text-[#111111]'
                                : 'bg-[var(--card-2)] text-[var(--heading)]'
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[var(--heading)] truncate">
                              {agent.name}
                            </div>
                            <div className="text-[11px] text-[var(--muted)] truncate">
                              {agent.role}
                            </div>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--text)] shrink-0">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              agent.status === 'Idle' ? 'bg-[var(--muted)]' : 'bg-[#12A150]'
                            }`}
                          />
                          {agent.status}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#D4FF3F]/20 dark:bg-[#D4FF3F]/10 border border-[#D4FF3F]/50">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--heading)] font-semibold mb-1">
                  Human Oversight
                </div>
                <p className="text-xs text-[var(--text)] leading-snug">
                  Escalation &amp; approval rules enforced on every automated workflow.
                </p>
              </div>
            </div>

            {/* Center: Interactive Dot-Grid Workflow Canvas */}
            <div className="lg:col-span-8 p-6 sm:p-8 automara-dot-grid relative flex flex-col justify-between gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-bold shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeAgent.name} · Orchestrating</span>
                </span>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--muted)]">
                  Schema-validated routing
                </span>
              </div>

              {/* Connected Node Architecture */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center my-auto relative">
                {/* Node 1: Trigger */}
                <div className="p-4 rounded-2xl bg-[var(--card)] border border-[var(--line-strong)] shadow-sm">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)] mb-1">
                    01 · Trigger
                  </div>
                  <div className="text-sm font-bold text-[var(--heading)] mb-1">
                    Inbound Enquiry
                  </div>
                  <p className="text-xs text-[var(--text)]">
                    Phone call, WhatsApp DM, email, or web form
                  </p>
                </div>

                {/* Node 2: Central AI Agent */}
                <div className="p-4 rounded-2xl bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] border-2 border-[#D4FF3F] dark:border-[#111111] shadow-lg relative">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#D4FF3F] dark:text-[#111111]/80 font-bold">
                      02 · AI Orchestrator
                    </span>
                    <span className="flex gap-1" aria-hidden="true">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF3F] dark:bg-[#111111] animate-pulse" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF3F]/60 dark:bg-[#111111]/60 animate-pulse" />
                    </span>
                  </div>
                  <div className="text-sm font-bold mb-1">
                    {activeAgent.name}
                  </div>
                  <p className="text-xs opacity-80">
                    Qualifies intent, verifies policy &amp; checks live rules
                  </p>
                </div>

                {/* Node 3: Connected Outputs */}
                <div className="space-y-2.5">
                  {[
                    { label: 'Update CRM record', tag: 'Synced' },
                    { label: 'Book calendar slot', tag: 'Confirmed' },
                    { label: 'Human escalation ready', tag: 'Guarded' },
                  ].map((out) => (
                    <div
                      key={out.label}
                      className="px-3.5 py-2.5 rounded-xl bg-[var(--card)] border border-[var(--line-strong)] shadow-2xs flex items-center justify-between gap-2"
                    >
                      <span className="text-xs font-semibold text-[var(--heading)]">
                        {out.label}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[10px] font-bold">
                        {out.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subtle bottom flow status */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[var(--muted)] pt-2 border-t border-[var(--line)]">
                <span>Connected to Calendar, CRM, Email &amp; Internal Tools</span>
                <span className="text-[var(--hl-text)] font-semibold">Full code ownership</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
