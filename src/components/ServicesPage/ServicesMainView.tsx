import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { SERVICES_LIST, type ServiceDefinition } from '../../data/servicesData';
import { StandardsBand } from '../StandardsBand';
import { ProcessSection } from '../ProcessSection';
import {
  ServiceGlyph,
  ScribbleWord,
  ServiceConsultationCta,
  ServicesBigMarquee,
} from './ServicesSharedPieces';

interface ServicesMainViewProps {
  onSelectService: (slug: string, e?: React.MouseEvent) => void;
  onOpenBookCall: () => void;
}

const JUMP_LINKS = [
  { id: 1, label: 'AI Agents' },
  { id: 2, label: 'Workflows' },
  { id: 3, label: 'Chatbots' },
  { id: 4, label: 'Voice' },
];

const HERO_AGENT_FEED = [
  'Lead qualified · 2s',
  'Meeting booked · 1s',
  'CRM note written · 1s',
  'Invoice matched · 3s',
  'Ticket triaged · 2s',
];

const HERO_WAVE_BARS = [38, 72, 54, 92, 64, 88, 46, 78, 58, 94, 48, 70];

export const ServicesMainView: React.FC<ServicesMainViewProps> = ({
  onSelectService,
  onOpenBookCall,
}) => {
  const [activeServiceId, setActiveServiceId] = useState<number>(1);
  const activeService: ServiceDefinition =
    SERVICES_LIST.find((s) => s.id === activeServiceId) ?? SERVICES_LIST[0];

  const handleJumpTo = (serviceId: number) => {
    setActiveServiceId(serviceId);
    const el = document.getElementById('services-directory');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* =====================================================================
          SECTION 1: FRAMED AUTOMARA SERVICES HERO (.pb2--svc)
         ===================================================================== */}
      <section className="pt-[88px] sm:pt-[96px] px-2 sm:px-4">
        <div className="relative max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] px-5 sm:px-10 lg:px-14 py-12 sm:py-16 overflow-hidden">
          {/* Background Watermark */}
          <div
            className="pointer-events-none select-none font-display font-extrabold text-[clamp(4rem,13vw,11rem)] leading-none tracking-[-0.04em] text-[var(--heading)] opacity-[0.045] absolute -bottom-5 left-6"
            aria-hidden="true"
          >
            SERVICES
          </div>

          <div className="relative z-10 max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div>
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold">
                  <li>
                    <a
                      href="/"
                      className="text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors"
                    >
                      Home
                    </a>
                  </li>
                  <li aria-hidden="true" className="opacity-40">
                    /
                  </li>
                  <li className="text-[var(--muted)]">Our Services</li>
                </ol>
              </nav>

              <h1 className="h1-automara text-[var(--heading)] mb-5 [text-wrap:balance]">
                AI services that{' '}
                <ScribbleWord>work</ScribbleWord> while you sleep
              </h1>

              <p className="text-base sm:text-[18px] text-[var(--text)] leading-relaxed max-w-[560px] mb-7">
                Nine services, one engineering team. We design, build, and run AI agents and workflows for businesses in Canada and worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-7">
                <a href="#services-directory" className="btn-x btn-x--accent">
                  <span>Explore Services</span>
                  <span className="btn-x__icon" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="btn-x btn-x--ghost"
                >
                  <span>Book a Free Call</span>
                  <span className="btn-x__icon" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>

              {/* Quick Jump Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-7">
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] mr-1">
                  Jump to:
                </span>
                {JUMP_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJumpTo(item.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      activeServiceId === item.id
                        ? 'bg-[#D4FF3F] text-[#111111] border-[#111111]/20'
                        : 'bg-[var(--card)] text-[var(--heading)] border-[var(--line-strong)] hover:border-[var(--heading)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href="#services-directory"
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--card-2)] text-[var(--heading)] hover:bg-[#D4FF3F] hover:text-[#111111] transition-colors"
                >
                  +5 more
                </a>
              </div>

              {/* Honest MetricDevs Highlights Row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[var(--heading)] pt-5 border-t border-[var(--line)]">
                <span>Canada &amp; Worldwide delivery</span>
                <span className="text-[var(--muted)]" aria-hidden="true">
                  ·
                </span>
                <span>30-day money-back guarantee</span>
                <span className="text-[var(--muted)]" aria-hidden="true">
                  ·
                </span>
                <span>2–4 wks to launch</span>
              </div>
            </div>

            {/* Right Multi-Card Service Collage (.svcol) */}
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
              {/* Spinning 9 Services Circular Badge */}
              <div
                className="hidden sm:flex absolute -top-5 -right-3 z-20 w-24 h-24 rounded-full bg-[#111111] text-[#D4FF3F] items-center justify-center shadow-lg border border-[#D4FF3F]/30 pointer-events-none"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-[88px] h-[88px] animate-orbit-spin-slow"
                >
                  <defs>
                    <path
                      id="hero-svc-circle"
                      d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text
                    fill="#D4FF3F"
                    fontSize="8.4"
                    fontWeight="800"
                    letterSpacing="1.6"
                    textLength="230"
                  >
                    <textPath href="#hero-svc-circle">
                      BUILT • RUN • IMPROVED • BY US •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute text-[10px] font-mono font-bold text-white text-center leading-tight">
                  9
                  <br />
                  services
                </span>
              </div>

              {/* Card 1: AI Agent Live Feed */}
              <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-4 shadow-[var(--shadow-card)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-bold text-[var(--heading)]">
                      AI Agent
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--success)] font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[var(--success)] animate-pulse" />
                      Working
                    </span>
                  </div>
                  <ul className="space-y-1.5 mb-3">
                    {HERO_AGENT_FEED.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-[11px] font-mono text-[var(--heading)] flex items-center gap-2"
                      >
                        <Check
                          className="w-3 h-3 text-[var(--success)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-[var(--line)] text-[11px] font-mono text-[var(--muted)]">
                  Live workflow simulation
                </div>
              </div>

              {/* Right Mini Stack: Voice + Global Chatbot + Flow */}
              <div className="flex flex-col gap-3.5 justify-between">
                {/* Card 2: Voice Agent Card */}
                <div className="rounded-[20px] bg-[#111111] dark:bg-[#171916] text-white border border-[#111111] dark:border-[#D4FF3F]/25 p-4 shadow-[var(--shadow-card)]">
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="font-bold text-white">Voice agent</span>
                    <span className="font-mono text-[#D4FF3F]">00:42</span>
                  </div>
                  <div className="flex items-center gap-1 h-7 mb-2.5" aria-hidden="true">
                    {HERO_WAVE_BARS.map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-full bg-[#D4FF3F]"
                        style={{
                          height: `${h}%`,
                          animation: `waveBounce ${0.85 + (i % 4) * 0.18}s ease-in-out infinite`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="text-[11.5px] text-white/75">
                    &ldquo;Booking a discovery slot…&rdquo; →{' '}
                    <span className="text-[#D4FF3F] font-semibold">
                      Confirmed
                    </span>
                  </div>
                </div>

                {/* Card 3: Global Chatbot Card */}
                <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-4 shadow-2xs space-y-2">
                  <div className="px-3 py-1.5 rounded-xl rounded-tl-sm bg-[var(--surface)] text-[11.5px] text-[var(--heading)]">
                    Do you work with clients in Canada?
                  </div>
                  <div className="px-3 py-1.5 rounded-xl rounded-tr-sm bg-[#D4FF3F] text-[#111111] text-[11.5px] font-semibold ml-auto w-fit">
                    Yes! Canada &amp; worldwide 24/7.
                  </div>
                </div>

                {/* Card 4: Form -> AI -> CRM Flow */}
                <div className="rounded-[18px] bg-[var(--card)] border border-[var(--line)] px-4 py-3 flex items-center justify-between text-xs font-mono font-bold text-[var(--heading)] shadow-2xs">
                  <span className="px-2 py-1 rounded-md bg-[var(--surface)]">
                    Form
                  </span>
                  <span className="text-[var(--muted)]">→</span>
                  <span className="px-2 py-1 rounded-md bg-[#D4FF3F] text-[#111111]">
                    AI
                  </span>
                  <span className="text-[var(--muted)]">→</span>
                  <span className="px-2 py-1 rounded-md bg-[var(--surface)]">
                    CRM
                  </span>
                  <span className="text-[var(--success)] text-[11px]">Synced</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: INTERACTIVE 9-SERVICE DIRECTORY (#services-directory)
         ===================================================================== */}
      <section
        id="services-directory"
        aria-labelledby="services-directory-heading"
        className="w-full py-20 sm:py-28 bg-[var(--bg)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <div className="mb-4">
                <span className="eyebrow">WHAT WE DO</span>
              </div>
              <h2
                id="services-directory-heading"
                className="h2-automara text-[var(--heading)]"
              >
                Nine services, one goal: fewer busy hours{' '}
                <span className="font-script text-[1.6rem] sm:text-[2rem] font-normal text-[var(--hl-text)] inline-block ml-1">
                  hover to preview
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[var(--text)] leading-relaxed lg:text-right">
                Pick one to start, or combine several. Click any service to open its full breakdown, workflow diagram, and FAQ.
              </p>
            </div>
          </div>

          {/* 2-Column Interactive Directory + Sticky Preview Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 xl:gap-14 items-start">
            {/* Left 01–09 Rows */}
            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {SERVICES_LIST.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <a
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onMouseEnter={() => setActiveServiceId(service.id)}
                    onFocus={() => setActiveServiceId(service.id)}
                    onClick={(e) => onSelectService(service.slug, e)}
                    className={`group grid grid-cols-[44px_1fr_auto_44px] items-center gap-3 sm:gap-5 py-5 px-3 sm:px-4 transition-colors rounded-xl ${
                      isActive
                        ? 'bg-[var(--surface)]'
                        : 'hover:bg-[var(--surface)]/70'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-extrabold ${
                        isActive ? 'text-[var(--hl-text)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {service.num}
                    </span>

                    <div className="min-w-0">
                      <h3 className="h3-automara text-[var(--heading)] group-hover:text-[var(--hl-text)] transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text)] truncate sm:whitespace-normal mt-0.5">
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5">
                      {service.pills.map((pill) => (
                        <span
                          key={pill}
                          className="px-2.5 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-[11px] font-mono font-semibold text-[var(--heading)]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                        isActive
                          ? 'bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] border-transparent translate-x-0.5'
                          : 'bg-[var(--card)] text-[var(--heading)] border-[var(--line-strong)] group-hover:bg-[#D4FF3F] group-hover:text-[#111111]'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Right Sticky Preview Card */}
            <aside className="lg:sticky lg:top-28 rounded-[24px] bg-[var(--surface)] border border-[var(--line)] p-6 sm:p-7 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-xs font-bold text-[var(--hl-text)]">
                  {activeService.num} / 09
                </span>
                <span className="w-11 h-11 rounded-2xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shadow-2xs">
                  <ServiceGlyph iconKey={activeService.iconKey} className="w-5 h-5" />
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-2">
                {activeService.name}
              </h3>
              <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                {activeService.previewSummary}
              </p>

              {/* 3-Row Simulated Live Log */}
              <div className="space-y-2 mb-5">
                {activeService.previewLog.map((log) => (
                  <div
                    key={log.label}
                    className="px-3.5 py-2.5 rounded-xl bg-[var(--card)] border border-[var(--line)] flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-[var(--heading)]">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          log.status === 'active'
                            ? 'bg-[#D4FF3F] border border-[#111111]/40 animate-pulse'
                            : 'bg-[var(--success)]'
                        }`}
                      />
                      {log.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)] shrink-0">
                      {log.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Highlight Result Strip */}
              <div className="rounded-2xl bg-[#111111] dark:bg-[#171916] text-white p-4 mb-5 flex items-center justify-between gap-3">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-[#D4FF3F]">
                  {activeService.previewHighlightStat}
                </span>
                <span className="text-xs text-white/75 text-right">
                  {activeService.previewHighlightLabel}
                </span>
              </div>

              {/* Deliverable Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {activeService.previewTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[var(--card)] border border-[var(--line)] text-xs font-semibold text-[var(--heading)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={`/services/${activeService.slug}`}
                onClick={(e) => onSelectService(activeService.slug, e)}
                className="btn-x btn-x--accent w-full justify-between"
              >
                <span>Open {activeService.shortName} Page</span>
                <span className="btn-x__icon" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: WHY METRICDEVS (4 PROMISES + 30-DAY GUARANTEE + VS STRIP)
         ===================================================================== */}
      <section
        id="why-services"
        aria-labelledby="why-services-heading"
        className="w-full py-20 sm:py-28 bg-[var(--surface)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-4">
              <span className="eyebrow eyebrow--center">WHY METRICDEVS</span>
            </div>
            <h2
              id="why-services-heading"
              className="h2-automara text-[var(--heading)] mb-4"
            >
              Why our AI solutions actually{' '}
              <span className="text-[var(--hl-text)]">work</span>{' '}
              <span className="font-script text-[1.6rem] sm:text-[2rem] font-normal text-[var(--hl-text)]">
                four promises
              </span>
            </h2>
            <p className="text-base sm:text-[17px] text-[var(--text)] leading-relaxed">
              Most AI projects stall in demos. Ours go live cleanly, stay monitored, and stay owned by you.
            </p>
          </div>

          {/* 4 Promise Cards (.whyx) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {/* 01 — Built around your process */}
            <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-xs font-mono font-bold text-[var(--heading)]">
                    01
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 mb-5 text-xs font-mono space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 rounded bg-[var(--card)] border border-[var(--line)]">
                      Your CRM
                    </span>
                    <span className="text-[var(--hl-text)]">→</span>
                    <span className="px-2 py-1 rounded bg-[#D4FF3F] text-[#111111] font-bold">
                      Your agent
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
                    <span className="px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--line)]">
                      Your inbox
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--line)]">
                      Your rules
                    </span>
                  </div>
                </div>
                <h3 className="h3-automara text-[var(--heading)] mb-2">
                  Built around your process
                </h3>
                <p className="text-sm text-[var(--text)] leading-relaxed mb-4">
                  Wired into your real tools and approval rules from day one.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--line)] text-xs font-mono font-semibold text-[var(--muted)]">
                Zero off-the-shelf templates
              </div>
            </article>

            {/* 02 — Live in 2–4 weeks (Electric Lime Highlight Card) */}
            <article className="rounded-[20px] bg-[#D4FF3F] text-[#111111] border border-[#111111]/15 p-6 shadow-[var(--shadow-card)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#111111] text-[#D4FF3F] text-xs font-mono font-bold">
                    02
                  </span>
                </div>
                <div className="rounded-xl bg-white/80 border border-[#111111]/15 p-3.5 mb-5">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#111111] mb-2">
                    <span>W1</span>
                    <span>W2</span>
                    <span>W3</span>
                    <span className="px-1.5 py-0.5 rounded bg-[#111111] text-[#D4FF3F]">
                      Live
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#111111]/15 overflow-hidden">
                    <div className="h-full w-4/5 rounded-full bg-[#111111]" />
                  </div>
                </div>
                <h3 className="h3-automara text-[#111111] mb-2">
                  Live in 2–4 weeks
                </h3>
                <p className="text-sm text-[#111111]/80 leading-relaxed mb-4">
                  Focused build sprints get your core workflows live quickly instead of dragging on for quarters.
                </p>
              </div>
              <div className="pt-3 border-t border-[#111111]/15 text-xs font-mono font-bold text-[#111111]">
                Sprint delivery: 2–4 weeks
              </div>
            </article>

            {/* 03 — 30-day guarantee (Explicitly Confirmed by User) */}
            <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-xs font-mono font-bold text-[var(--heading)]">
                    03
                  </span>
                </div>
                <div className="flex justify-center my-2 mb-5">
                  <div className="w-24 h-24 rounded-full bg-[#D4FF3F]/20 border-2 border-dashed border-[var(--hl-text)] flex flex-col items-center justify-center text-center p-2">
                    <span className="font-display text-lg font-extrabold leading-none text-[var(--heading)]">
                      30 days
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-[var(--muted)] mt-1">
                      guarantee
                    </span>
                  </div>
                </div>
                <h3 className="h3-automara text-[var(--heading)] mb-2">
                  30-day guarantee
                </h3>
                <p className="text-sm text-[var(--text)] leading-relaxed mb-4">
                  If the system doesn&apos;t perform as agreed in your scope, you get a full refund.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--line)] text-xs font-mono font-semibold text-[var(--muted)]">
                Full refund, no questions
              </div>
            </article>

            {/* 04 — Watched 24/7 */}
            <article className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 shadow-[var(--shadow-card)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-xs font-mono font-bold text-[var(--heading)]">
                    04
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[var(--success)]">
                    24/7 Active
                  </span>
                </div>
                <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 mb-5">
                  <div className="flex gap-1 h-7 mb-2" aria-hidden="true">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-sm ${
                          i === 11 ? 'bg-[#F5A524]' : 'bg-[#12A150]'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-[var(--muted)]">
                    <span>00:00</span>
                    <span>12:00</span>
                    <span>Now</span>
                  </div>
                </div>
                <h3 className="h3-automara text-[var(--heading)] mb-2">
                  Watched 24/7
                </h3>
                <p className="text-sm text-[var(--text)] leading-relaxed mb-4">
                  Structured logs, fallback paths, and ongoing support keep edge cases handled.
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--line)] text-xs font-mono font-semibold text-[var(--muted)]">
                Continuous health checks
              </div>
            </article>
          </div>

          {/* Dark Comparison Banner (.wvs) */}
          <div className="rounded-[26px] sm:rounded-[28px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 text-white p-6 sm:p-8 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_56px_1fr_auto] gap-6 lg:gap-7 items-center">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5">
                Typical AI project
              </div>
              <ul className="space-y-1.5 text-sm text-white/75">
                <li>• 3–6 months before anything works</li>
                <li>• Generic tool you have to adapt to</li>
                <li>• You maintain brittle scripts after launch</li>
              </ul>
            </div>

            <div className="flex items-center justify-center">
              <span className="w-11 h-11 rounded-full bg-white/10 border border-white/15 font-mono text-xs font-bold text-[#D4FF3F] flex items-center justify-center">
                VS
              </span>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#D4FF3F] mb-2.5">
                With MetricDevs
              </div>
              <ul className="space-y-1.5 text-sm text-white">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4FF3F] shrink-0" />
                  <span>First system live in 2–4 weeks</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4FF3F] shrink-0" />
                  <span>Built around your exact tools &amp; rules</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4FF3F] shrink-0" />
                  <span>100% code ownership &amp; ongoing monitoring</span>
                </li>
              </ul>
            </div>

            <div className="lg:justify-self-end">
              <a
                href="/contact"
                className="btn-x btn-x--lime w-full sm:w-auto justify-center"
              >
                <span>Talk to Us</span>
                <span className="btn-x__icon" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: FULL-WIDTH STANDARDS BAND (Requested Landing Page Match)
          24/7 Always-On Coverage | 2-4w Sprint Delivery | 100% Code Ownership | Human+ Oversight Built-In
         ===================================================================== */}
      <StandardsBand />

      {/* =====================================================================
          SECTION 5: OUR PROCESS (Four Steps to Automation)
         ===================================================================== */}
      <ProcessSection />

      {/* =====================================================================
          SECTION 6: CONSULTATION CTA CARD + MARQUEE
         ===================================================================== */}
      <ServiceConsultationCta
        watermark="HELP?"
        heading="Not sure which service you need?"
        onOpenBookCall={onOpenBookCall}
      />

      <ServicesBigMarquee onOpenBookCall={onOpenBookCall} />
    </>
  );
};
