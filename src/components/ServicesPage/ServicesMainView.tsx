import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Mic,
  MessageSquare,
  FileText,
  Users,
  X,
  Clock,
  ShieldCheck,
  HeartPulse,
  Wrench,
} from 'lucide-react';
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
  { id: 1, label: 'AI Agents', iconKey: 'agents' as const },
  { id: 2, label: 'Workflows', iconKey: 'workflow' as const },
  { id: 3, label: 'Chatbots', iconKey: 'chatbots' as const },
  { id: 4, label: 'Voice', iconKey: 'voice' as const },
];

const HERO_AGENT_FEED = [
  { label: 'Lead qualified', time: '2s' },
  { label: 'Meeting booked', time: '1s' },
  { label: 'CRM note written', time: '1s' },
  { label: 'Invoice matched', time: '3s' },
  { label: 'Ticket triaged', time: '2s' },
  { label: 'Follow-up drafted', time: '2s' },
];

const HERO_WAVE_BARS = [42, 78, 56, 94, 66, 90, 48, 82, 60, 96, 52, 74, 44, 68];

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
      <section className="pt-[74px] sm:pt-[82px] px-2 sm:px-4">
        <div className="relative max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] px-5 sm:px-10 lg:px-16 pt-8 sm:pt-11 pb-11 sm:pb-14 overflow-hidden isolate">
          {/* Background Watermark (.pb2__word) */}
          <div
            className="pointer-events-none select-none font-display font-extrabold text-[clamp(4.5rem,14vw,13rem)] leading-[0.9] tracking-[-0.05em] text-[var(--heading)] opacity-[0.045] absolute -bottom-6 inset-x-0 text-center whitespace-nowrap -z-10"
            aria-hidden="true"
          >
            SERVICES
          </div>

          <div className="relative z-10 max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-8 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div>
              <nav aria-label="Breadcrumb" className="mb-4">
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

              <h1 className="font-display text-[clamp(2.4rem,4.3vw,4.05rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--heading)] mb-4">
                AI services that <ScribbleWord drawn>work</ScribbleWord>
                <br className="hidden sm:inline" /> while you sleep
              </h1>

              <p className="text-base sm:text-[17.5px] text-[var(--text)] leading-relaxed max-w-[540px] mb-6">
                Nine services, one engineering team. We design, build, and run AI agents and workflows for businesses in Canada and worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-6">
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

              {/* Quick Jump Pills (.svjump) */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-xs font-medium text-[var(--muted)] mr-1">
                  Jump to:
                </span>
                {JUMP_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJumpTo(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      activeServiceId === item.id
                        ? 'bg-[#D4FF3F] text-[#111111] border-[#111111]/20 shadow-2xs'
                        : 'bg-[var(--card)] text-[var(--heading)] border-[var(--line-strong)] hover:border-[var(--heading)]'
                    }`}
                  >
                    <ServiceGlyph iconKey={item.iconKey} className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                ))}
                <a
                  href="#services-directory"
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-dashed border-[var(--line-strong)] bg-transparent text-[var(--heading)] hover:bg-[#D4FF3F] hover:text-[#111111] transition-colors"
                >
                  +5 more
                </a>
              </div>

              {/* Horizontal Clean Stats Row (.svstats) */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-[520px] pt-1">
                <div className="pr-3 sm:pr-5 border-r border-[var(--line-strong)]">
                  <b className="block font-display text-lg sm:text-[1.45rem] font-extrabold tracking-tight text-[var(--heading)] leading-tight">
                    Global
                  </b>
                  <span className="text-[11px] sm:text-xs text-[var(--muted)]">
                    Canada &amp; worldwide
                  </span>
                </div>
                <div className="pr-3 sm:pr-5 border-r border-[var(--line-strong)]">
                  <b className="block font-display text-lg sm:text-[1.45rem] font-extrabold tracking-tight text-[var(--heading)] leading-tight">
                    30-day
                  </b>
                  <span className="text-[11px] sm:text-xs text-[var(--muted)]">
                    Money-back guarantee
                  </span>
                </div>
                <div>
                  <b className="block font-display text-lg sm:text-[1.45rem] font-extrabold tracking-tight text-[var(--heading)] leading-tight">
                    2–4 wks
                  </b>
                  <span className="text-[11px] sm:text-xs text-[var(--muted)]">
                    To launch
                  </span>
                </div>
              </div>
            </div>

            {/* Right Automara-Exact Tilted Animated Collage (.pbv--svcol) */}
            <div
              className="relative w-full max-w-[490px] mx-auto py-3"
              aria-hidden="true"
            >
              {/* Overlapping Rotating 9 Services Circular Badge */}
              <div className="hidden sm:grid place-content-center absolute -top-7 -right-5 z-20 w-[108px] h-[108px] rounded-full border-4 border-[var(--surface)] bg-[#111111] text-[#D4FF3F] text-center shadow-xl pointer-events-none">
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 w-full h-full animate-orbit-spin-slow"
                >
                  <defs>
                    <path
                      id="svcHeroRing"
                      d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="700"
                    letterSpacing="2.1"
                    textLength="265"
                  >
                    <textPath href="#svcHeroRing">
                      BUILT • RUN • IMPROVED • BY US •
                    </textPath>
                  </text>
                </svg>
                <b className="font-display text-[1.9rem] font-extrabold leading-none tracking-tight">
                  9
                </b>
                <small className="text-[10px] text-white/90 font-semibold mt-0.5">
                  services
                </small>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr] gap-3.5 items-start">
                {/* 1. AI AGENT DARK CARD (Left Tall, tilted -2deg, compact height & seamless scroll loop) */}
                <div className="sm:row-span-2 sm:self-stretch flex flex-col p-3.5 rounded-[22px] bg-[#111111] text-white/70 shadow-[0_24px_50px_-28px_rgba(17,17,17,0.45)] sm:-rotate-2 animate-pb-float">
                  <div className="flex items-center gap-2 mb-2.5 text-xs shrink-0">
                    <span className="w-[30px] h-[30px] rounded-[9px] bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                      <Cpu className="w-4 h-4" />
                    </span>
                    <b className="text-white font-bold">AI Agent</b>
                    <em className="ml-auto inline-flex items-center gap-1.5 text-[11px] not-italic font-bold text-[#D4FF3F]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4FF3F] animate-pulse" />
                      Working
                    </em>
                  </div>

                  {/* Seamless Masked Scrolling Activity Log (.svcol__log — zero bottom gap) */}
                  <div className="flex-1 min-h-[120px] sm:h-0 overflow-hidden svcol-log-mask">
                    <ul className="animate-scroll-up">
                      {[...HERO_AGENT_FEED, ...HERO_AGENT_FEED].map((row, idx) => (
                        <li
                          key={`${row.label}-${idx}`}
                          className="flex items-center gap-2 px-2.5 py-1.5 rounded-[10px] bg-white/[0.07] text-white text-[11.5px] font-semibold shrink-0"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#D4FF3F]/20 text-[#D4FF3F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span className="truncate">{row.label}</span>
                          <b className="ml-auto text-white/45 font-mono text-[10.5px]">
                            {row.time}
                          </b>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-white/15 shrink-0">
                    <b className="block font-display text-[1.6rem] font-extrabold tracking-tight leading-none text-[#D4FF3F] mb-1">
                      24/7
                    </b>
                    <span className="text-[11px] text-white/70">
                      Always-on execution
                    </span>
                  </div>
                </div>

                {/* 2. VOICE AGENT ELECTRIC LIME CARD (Top-Right, tilted +3deg) */}
                <div
                  className="p-3.5 rounded-[22px] bg-[#D4FF3F] text-[#111111] shadow-[0_24px_50px_-28px_rgba(17,17,17,0.3)] sm:rotate-[3deg] animate-pb-float"
                  style={{ animationDelay: '-2s' }}
                >
                  <div className="flex items-center gap-2 mb-2.5 text-xs">
                    <span className="w-[30px] h-[30px] rounded-[9px] bg-[#111111] text-[#D4FF3F] flex items-center justify-center shrink-0">
                      <Mic className="w-4 h-4" />
                    </span>
                    <b className="font-bold">Voice agent</b>
                    <em className="ml-auto not-italic font-mono text-[11px] font-bold">
                      00:42
                    </em>
                  </div>

                  <div className="flex items-center gap-[3px] h-8 mb-2">
                    {HERO_WAVE_BARS.map((h, i) => (
                      <i
                        key={i}
                        className="flex-1 rounded-[3px] bg-[#111111]"
                        style={{
                          height: `${h}%`,
                          animation: `waveBar 1.1s ease-in-out ${
                            i % 4 === 0 ? -0.85 : i % 3 === 0 ? -0.3 : -0.6
                          }s infinite`,
                        }}
                      />
                    ))}
                  </div>

                  <small className="block text-[11.5px] font-semibold text-[#111111]/85">
                    Booking a discovery slot…
                  </small>

                  <span className="inline-flex items-center gap-1.5 mt-2.5 px-2.5 py-1.5 rounded-full bg-[#111111] text-white text-[11px] font-bold">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#D4FF3F] text-[#111111] inline-flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    Booked · Calendar synced
                  </span>
                </div>

                {/* 3. CHATBOT WHITE CARD (Mid-Right, tilted -1deg, compact height — no blank gap below dots) */}
                <div
                  className="self-start p-3.5 rounded-[22px] bg-[var(--card)] border border-[var(--line)] shadow-[0_24px_50px_-28px_rgba(17,17,17,0.3)] sm:-rotate-1 animate-pb-float"
                  style={{ animationDelay: '-4s' }}
                >
                  <div className="flex items-center gap-2 mb-2.5 text-xs">
                    <span className="w-[30px] h-[30px] rounded-[9px] bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </span>
                    <b className="font-bold text-[var(--heading)]">Chatbot</b>
                  </div>

                  <p className="w-fit max-w-[92%] ml-auto mb-1.5 px-2.5 py-1.5 rounded-[12px_4px_12px_12px] bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] text-[11.5px] leading-snug">
                    Do you serve Canada?
                  </p>
                  <p className="w-fit max-w-[94%] mb-1.5 px-2.5 py-1.5 rounded-[4px_12px_12px_12px] bg-[var(--card-2)] text-[var(--heading)] text-[11.5px] leading-snug whitespace-nowrap">
                    Yes — Canada &amp; worldwide.
                  </p>

                  <span className="inline-flex gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--card-2)]">
                    <i className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] svcol-typing-dot" />
                    <i
                      className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] svcol-typing-dot"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <i
                      className="w-1.5 h-1.5 rounded-full bg-[var(--muted)] svcol-typing-dot"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </span>
                </div>

                {/* 4. FLOW BAR (Bottom full span, tilted +1deg, animated dashed pipe) */}
                <div
                  className="sm:col-span-2 flex items-center gap-2 px-3.5 py-3 rounded-[18px] bg-[var(--card)] border border-[var(--line)] shadow-[0_24px_50px_-28px_rgba(17,17,17,0.3)] sm:rotate-1 animate-pb-float"
                  style={{ animationDelay: '-1s' }}
                >
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[var(--card-2)] text-[var(--heading)] text-[11.5px] font-bold shrink-0">
                    <FileText className="w-3.5 h-3.5" />
                    Form
                  </span>
                  <span className="flex-1 svcol-pipe-dash" />
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] text-[11.5px] font-bold shrink-0">
                    <Cpu className="w-3.5 h-3.5" />
                    AI
                  </span>
                  <span className="flex-1 svcol-pipe-dash" />
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[var(--card-2)] text-[var(--heading)] text-[11.5px] font-bold shrink-0">
                    <Users className="w-3.5 h-3.5" />
                    CRM
                  </span>
                  <em className="ml-1 inline-flex items-center gap-1 text-[var(--success)] text-[11.5px] font-bold not-italic shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                    Synced
                  </em>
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
          <div className="reveal grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-8 items-end mb-12 sm:mb-14">
            <div>
              <div className="mb-4">
                <span className="eyebrow">WHAT WE DO</span>
              </div>
              <h2
                id="services-directory-heading"
                className="h2-automara text-[var(--heading)] max-w-[780px]"
              >
                Nine services, one goal:{' '}
                <span className="text-[var(--hl-text)]">fewer busy hours</span>
                <span className="head-note" aria-hidden="true">
                  hover to preview
                  <svg viewBox="0 0 60 40">
                    <path d="M4 6 C 24 6, 42 14, 52 32" />
                    <path d="M42 29 L52 33 L55 22" />
                  </svg>
                </span>
              </h2>
            </div>
            <div>
              <p className="text-base text-[var(--text)] leading-relaxed lg:max-w-[420px] lg:ml-auto">
                Pick one to start, or combine them. Every service is designed, built, and looked after by our engineering team.
              </p>
            </div>
          </div>

          {/* 2-Column Interactive Directory + Electric Lime Sticky Preview Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.82fr] gap-10 xl:gap-14 items-start">
            {/* Left 01–09 Rows (.sindex__list) */}
            <div className="border-t border-[var(--line)]">
              {SERVICES_LIST.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <a
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onMouseEnter={() => setActiveServiceId(service.id)}
                    onFocus={() => setActiveServiceId(service.id)}
                    onClick={(e) => onSelectService(service.slug, e)}
                    className={`group grid grid-cols-[44px_1fr_auto_48px] items-center gap-3 sm:gap-5 px-4 sm:px-5 py-5 transition-all duration-300 ${
                      isActive
                        ? 'rounded-[22px] bg-[#111111] dark:bg-[#191C17] border-b border-transparent my-1 shadow-lg'
                        : 'border-b border-[var(--line)] hover:bg-[var(--surface)]/65'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-extrabold ${
                        isActive ? 'text-[#D4FF3F]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {service.num}
                    </span>

                    <div className="min-w-0">
                      <h3
                        className={`text-lg sm:text-[1.25rem] font-bold tracking-tight transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-[var(--heading)] group-hover:text-[var(--hl-text)]'
                        }`}
                      >
                        {service.name}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm truncate sm:whitespace-normal mt-0.5 transition-all ${
                          isActive ? 'text-white/70' : 'text-[var(--text)]'
                        }`}
                      >
                        {service.shortDesc}
                      </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-1.5">
                      {service.pills.map((pill) => (
                        <span
                          key={pill}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            isActive
                              ? 'bg-white/10 text-white'
                              : 'bg-[var(--card-2)] text-[var(--heading)]'
                          }`}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? 'bg-[#D4FF3F] text-[#111111] border-[#D4FF3F] rotate-45'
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

            {/* Right Sticky Electric Lime Preview Card (.sindex__view + .sindex__panel) */}
            <aside className="lg:sticky lg:top-28 grid gap-4">
              <div className="rounded-[28px] bg-[#D4FF3F] text-[#111111] p-6 sm:p-8 shadow-[var(--shadow-card)]">
                <div className="flex items-start justify-between mb-6">
                  <span className="w-14 h-14 rounded-[18px] bg-[#111111] text-[#D4FF3F] flex items-center justify-center -rotate-6 shadow-md">
                    <ServiceGlyph iconKey={activeService.iconKey} className="w-6 h-6" />
                  </span>
                  <span className="font-mono text-xs font-extrabold text-[#111111]/75">
                    {activeService.num} / 09
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[#111111] tracking-tight mb-2">
                  {activeService.name}
                </h3>
                <p className="text-sm text-[#111111]/80 leading-relaxed mb-5">
                  {activeService.previewSummary}
                </p>

                {/* White Log Container with staggered sindexTick items */}
                <ul
                  key={activeService.slug}
                  className="grid gap-1.5 mb-5 p-3 rounded-[18px] bg-white text-[#111111] shadow-2xs"
                >
                  {activeService.previewLog.map((log, idx) => (
                    <li
                      key={log.label}
                      style={{ animationDelay: `${idx * 0.16}s` }}
                      className={`sindex-tick-item px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold ${
                        idx === 2 ? 'bg-[#F5F5F0]' : 'bg-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-[#12A150]/15 text-[#12A150] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        {log.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#8C8C84] shrink-0">
                        {log.time}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Result Stat */}
                <div className="flex items-baseline gap-3 mb-5">
                  <b className="font-display text-3xl sm:text-[2.4rem] font-extrabold tracking-tight text-[#111111] leading-none shrink-0">
                    {activeService.previewHighlightStat}
                  </b>
                  <span className="text-xs font-semibold text-[#111111]/80 leading-snug">
                    {activeService.previewHighlightLabel}
                  </span>
                </div>

                {/* Deliverable Black Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {activeService.previewTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#111111] text-white text-xs font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`/services/${activeService.slug}`}
                onClick={(e) => onSelectService(activeService.slug, e)}
                className="btn-x btn-x--accent w-full justify-between"
              >
                <span>See {activeService.shortName} Details</span>
                <span className="btn-x__icon" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: WHY METRICDEVS (4 PROMISES .whyx + DARK COMPARISON .wvs)
         ===================================================================== */}
      <section
        id="why-services"
        aria-labelledby="why-services-heading"
        className="w-full py-20 sm:py-28 bg-[var(--surface)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-4">
              <span className="eyebrow eyebrow--center">WHY METRICDEVS</span>
            </div>
            <h2
              id="why-services-heading"
              className="h2-automara text-[var(--heading)] mb-4"
            >
              Why our AI solutions actually{' '}
              <span className="text-[var(--hl-text)]">work</span>{' '}
              <span className="font-mono italic text-sm sm:text-base font-bold tracking-tight text-[var(--hl-text)] inline-block -rotate-2">
                four promises ↗
              </span>
            </h2>
            <p className="text-base sm:text-[17px] text-[var(--text)] leading-relaxed">
              Most AI projects stall. Ours go live cleanly, stay monitored, and stay owned by you.
            </p>
          </div>

          {/* 4 Promise Cards (.whyx) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* 01 — Built around your process */}
            <article className="reveal relative flex flex-col p-3.5 pb-6 rounded-[26px] bg-[var(--card)] border border-[var(--line)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]">
              <div className="relative h-[170px] mb-5 rounded-[18px] bg-[var(--surface)] automara-dot-grid overflow-hidden flex items-center justify-between px-4">
                <div className="space-y-1.5 relative z-10">
                  {['Your CRM', 'Your inbox', 'Your rules'].map((label) => (
                    <div
                      key={label}
                      className="px-2.5 py-1 rounded-lg bg-[var(--card)] border border-[var(--line)] text-[11px] font-semibold text-[var(--heading)] shadow-2xs"
                    >
                      {label}
                    </div>
                  ))}
                </div>

                {/* Animated Dashed Curved Connector SVG */}
                <svg
                  viewBox="0 0 80 100"
                  className="w-16 h-24 text-[var(--heading)] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 20 C 38 20, 42 50, 78 50"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="whyx-wire-dash"
                  />
                  <path
                    d="M2 50 L 78 50"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="whyx-wire-dash"
                  />
                  <path
                    d="M2 80 C 38 80, 42 50, 78 50"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="whyx-wire-dash"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#111111] text-[#D4FF3F] flex items-center justify-center whyx-agent-pulse">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-[var(--heading)]">
                    Your agent
                  </span>
                </div>
              </div>

              <span className="whyx-hollow-num font-display text-[2.4rem] font-extrabold leading-none tracking-tighter absolute top-[194px] right-5 pointer-events-none select-none">
                01
              </span>

              <div className="px-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[1.15rem] font-bold text-[var(--heading)] mb-2 pr-10">
                    Built around your process
                  </h3>
                  <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                    We shape the AI to how your team already works, not rigid templates.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-semibold text-[var(--heading)] w-fit">
                  <Wrench className="w-3.5 h-3.5 text-[var(--hl-text)]" aria-hidden="true" />
                  Zero generic templates
                </span>
              </div>
            </article>

            {/* 02 — Live in 2–4 weeks (Electric Lime Highlight Card) */}
            <article className="reveal d-1 relative flex flex-col p-3.5 pb-6 rounded-[26px] bg-[#D4FF3F] text-[#111111] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]">
              <div className="relative h-[170px] mb-5 rounded-[18px] bg-white/50 automara-dot-grid overflow-hidden flex flex-col justify-center px-5">
                <div className="relative pt-7">
                  <span className="whyx-live-flag absolute top-0 left-[68%] -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#111111] text-[#D4FF3F] text-[10px] font-mono font-bold shadow-sm">
                    Live
                  </span>
                  <div className="h-2.5 rounded-full bg-[#111111]/15 overflow-hidden mb-3">
                    <div className="whyx-progress-fill h-full rounded-full bg-[#111111]" />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono font-bold text-[#111111]">
                    <span>W1</span>
                    <span>W2</span>
                    <span>W3</span>
                    <span>W4</span>
                  </div>
                </div>
              </div>

              <span
                className="font-display text-[2.4rem] font-extrabold leading-none tracking-tighter text-transparent absolute top-[194px] right-5 pointer-events-none select-none"
                style={{ WebkitTextStroke: '1.5px rgba(17,17,17,0.25)' }}
              >
                02
              </span>

              <div className="px-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[1.15rem] font-bold text-[#111111] mb-2 pr-10">
                    Live in 2–4 weeks
                  </h3>
                  <p className="text-sm text-[#111111]/80 leading-relaxed mb-5">
                    Your first system launches in weeks, not multi-quarter roadmaps.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111111] text-white text-xs font-semibold w-fit">
                  <Clock className="w-3.5 h-3.5 text-[#D4FF3F]" aria-hidden="true" />
                  Sprint launch: 2–4 weeks
                </span>
              </div>
            </article>

            {/* 03 — 30-day guarantee */}
            <article className="reveal d-2 relative flex flex-col p-3.5 pb-6 rounded-[26px] bg-[var(--card)] border border-[var(--line)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]">
              <div className="relative h-[170px] mb-5 rounded-[18px] bg-[var(--surface)] automara-dot-grid overflow-hidden flex items-center justify-center">
                <div className="relative w-32 h-32 rounded-full bg-[#D4FF3F] text-[#111111] -rotate-[8deg] flex flex-col items-center justify-center shadow-[inset_0_0_0_5px_#D4FF3F,inset_0_0_0_7px_#111111]">
                  <svg
                    viewBox="0 0 120 120"
                    className="absolute inset-0 w-full h-full animate-orbit-spin-slow"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="sealRing30"
                        d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                      />
                    </defs>
                    <text
                      fill="#111111"
                      fontSize="9"
                      fontWeight="800"
                      letterSpacing="2"
                      textLength="272"
                    >
                      <textPath href="#sealRing30">
                        MONEY BACK • GUARANTEE • MONEY BACK •
                      </textPath>
                    </text>
                  </svg>
                  <b className="font-display text-3xl font-extrabold leading-none">
                    30
                  </b>
                  <span className="text-[10px] font-mono font-extrabold tracking-widest uppercase">
                    DAYS
                  </span>
                </div>
              </div>

              <span className="whyx-hollow-num font-display text-[2.4rem] font-extrabold leading-none tracking-tighter absolute top-[194px] right-5 pointer-events-none select-none">
                03
              </span>

              <div className="px-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[1.15rem] font-bold text-[var(--heading)] mb-2 pr-10">
                    30-day guarantee
                  </h3>
                  <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                    If the build doesn&apos;t save real time as agreed, you get your money back.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-semibold text-[var(--heading)] w-fit">
                  <ShieldCheck className="w-3.5 h-3.5 text-[var(--hl-text)]" aria-hidden="true" />
                  Full refund, no questions
                </span>
              </div>
            </article>

            {/* 04 — Watched 24/7 */}
            <article className="reveal d-3 relative flex flex-col p-3.5 pb-6 rounded-[26px] bg-[var(--card)] border border-[var(--line)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]">
              <div className="relative h-[170px] mb-5 rounded-[18px] bg-[var(--surface)] automara-dot-grid overflow-hidden flex flex-col justify-center px-5">
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--heading)]">
                    <span className="w-2 h-2 rounded-full bg-[#12A150] animate-pulse" />
                    All systems running
                  </span>
                  <b className="font-mono text-[var(--heading)]">99.9%</b>
                </div>
                <div className="flex items-end gap-1 h-11 mb-2.5" aria-hidden="true">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <span
                      key={i}
                      className={`flex-1 rounded-sm ${
                        i === 11
                          ? 'h-[70%] bg-[#FFB547]'
                          : i === 17
                            ? 'h-full bg-[var(--hl-text)] animate-pulse'
                            : 'h-full bg-[#111111] dark:bg-white/80'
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

              <span className="whyx-hollow-num font-display text-[2.4rem] font-extrabold leading-none tracking-tighter absolute top-[194px] right-5 pointer-events-none select-none">
                04
              </span>

              <div className="px-2 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-[1.15rem] font-bold text-[var(--heading)] mb-2 pr-10">
                    Watched 24/7
                  </h3>
                  <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                    We monitor every run, keep fallback paths sharp, and tune edge cases.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-xs font-semibold text-[var(--heading)] w-fit">
                  <HeartPulse className="w-3.5 h-3.5 text-[var(--hl-text)]" aria-hidden="true" />
                  Continuous monitoring
                </span>
              </div>
            </article>
          </div>

          {/* Dark Comparison Banner (.wvs) */}
          <div className="reveal rounded-[28px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 text-white p-7 sm:p-8 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_56px_1fr_auto] gap-7 items-center">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                Typical AI project
              </div>
              <ul className="space-y-2 text-sm text-white/60">
                <li className="flex items-center gap-2 line-through decoration-white/30">
                  <X className="w-4 h-4 text-[#FF7A7E] shrink-0" aria-hidden="true" />
                  <span>3–6 months before anything works</span>
                </li>
                <li className="flex items-center gap-2 line-through decoration-white/30">
                  <X className="w-4 h-4 text-[#FF7A7E] shrink-0" aria-hidden="true" />
                  <span>Generic tool you have to adapt to</span>
                </li>
                <li className="flex items-center gap-2 line-through decoration-white/30">
                  <X className="w-4 h-4 text-[#FF7A7E] shrink-0" aria-hidden="true" />
                  <span>You maintain brittle scripts after launch</span>
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-center">
              <span className="w-14 h-14 rounded-full border-2 border-dashed border-white/30 font-mono text-sm font-extrabold text-[#D4FF3F] flex items-center justify-center -rotate-12">
                VS
              </span>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#D4FF3F] mb-3">
                With MetricDevs
              </div>
              <ul className="space-y-2 text-sm font-semibold text-white">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4FF3F] shrink-0 stroke-[2.6]" aria-hidden="true" />
                  <span>First automation live in 2–4 weeks</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4FF3F] shrink-0 stroke-[2.6]" aria-hidden="true" />
                  <span>Built around your exact process &amp; tools</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D4FF3F] shrink-0 stroke-[2.6]" aria-hidden="true" />
                  <span>100% code ownership &amp; 30-day guarantee</span>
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
          SECTION 4: FULL-WIDTH STANDARDS BAND (24/7 | 2-4w | 100% | Human+)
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
