import React from 'react';
import {
  ArrowRight,
  Check,
  Mail,
  Zap,
  ShieldCheck,
  Globe,
  Calendar,
  Clock,
  Sparkles,
  Layers,
  RefreshCw,
  Plug,
  Cpu,
  Bell,
  Inbox,
} from 'lucide-react';
import {
  SERVICES_LIST,
  getServiceBySlug,
  type ServiceDefinition,
} from '../../data/servicesData';
import { SITE_CONFIG } from '../../config/site';
import {
  ServiceGlyph,
  ScribbleWord,
  ServiceConsultationCta,
  ServicesBigMarquee,
} from './ServicesSharedPieces';

interface ServiceDetailViewProps {
  service: ServiceDefinition;
  onSelectService: (slug: string | null, e?: React.MouseEvent) => void;
  onOpenBookCall: () => void;
}

const BENEFIT_ICONS = [Clock, Zap, ShieldCheck, Sparkles];

const INPUT_ICONS = [Inbox, Mail, Sparkles];
const OUTPUT_ICONS = [Calendar, Layers, Bell];

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  service,
  onSelectService,
  onOpenBookCall,
}) => {
  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceDefinition => Boolean(s));

  return (
    <>
      {/* =====================================================================
          SECTION 1: FRAMED SERVICE SUB-PAGE HERO (.pb2)
         ===================================================================== */}
      <section className="pt-[74px] sm:pt-[82px] px-2 sm:px-4">
        <div className="relative max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] px-5 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-14 sm:pb-16 overflow-hidden isolate">
          {/* Background Watermark */}
          <div
            className="pointer-events-none select-none font-display font-extrabold text-[clamp(4.5rem,14vw,13rem)] leading-[0.9] tracking-[-0.05em] text-[var(--heading)] opacity-[0.045] absolute -bottom-6 inset-x-0 text-center whitespace-nowrap -z-10"
            aria-hidden="true"
          >
            {service.heroWord}
          </div>

          <div className="relative z-10 max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div>
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold">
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
                  <li>
                    <a
                      href="/services"
                      onClick={(e) => onSelectService(null, e)}
                      className="text-[var(--heading)] hover:text-[var(--hl-text)] transition-colors"
                    >
                      Services
                    </a>
                  </li>
                  <li aria-hidden="true" className="opacity-40">
                    /
                  </li>
                  <li className="text-[var(--muted)]">{service.name}</li>
                </ol>
              </nav>

              <h1 className="reveal d-1 font-display text-[clamp(2.4rem,4.6vw,4.3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--heading)] mb-5">
                {service.h1Before}
                <ScribbleWord>{service.h1Accent}</ScribbleWord>
              </h1>

              <p className="reveal d-2 text-base sm:text-[18px] text-[var(--text)] leading-relaxed max-w-[500px] mb-7">
                {service.lead}
              </p>

              <div className="reveal d-3 flex flex-wrap items-center gap-3 mb-7">
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="btn-x btn-x--accent"
                >
                  <span>Book a Free Call</span>
                  <span className="btn-x__icon" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <a
                  href="/services"
                  onClick={(e) => onSelectService(null, e)}
                  className="btn-x btn-x--ghost"
                >
                  <span>All 9 Services</span>
                  <span className="btn-x__icon" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              </div>

              {/* Honest MetricDevs Trust Row */}
              <div className="reveal d-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[var(--heading)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="w-4 h-4 text-[var(--hl-text)]"
                    aria-hidden="true"
                  />
                  30-day guarantee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe
                    className="w-4 h-4 text-[var(--hl-text)]"
                    aria-hidden="true"
                  />
                  Canada &amp; worldwide
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar
                    className="w-4 h-4 text-[var(--hl-text)]"
                    aria-hidden="true"
                  />
                  2–4 weeks to launch
                </span>
              </div>
            </div>

            {/* Right Automara-Exact Floating Pipeline (.pbv-pipe — NO outer background card) */}
            <div className="reveal d-2 pbv-pipe" aria-hidden="true">
              {/* Traveling Green Dot along Dashed Spine behind Cards */}
              <span className="pipe-line">
                <i />
              </span>

              {/* Floating Tilted Lime Callout Badge (.pipe__runs) */}
              <div className="hidden sm:block absolute -top-6 right-0 lg:-right-4 px-4 py-3 rounded-2xl bg-[#D4FF3F] text-[#111111] shadow-[var(--shadow-card)] text-xs font-semibold leading-tight rotate-6 z-20">
                <b className="block font-display text-2xl font-extrabold tracking-tight leading-none mb-0.5">
                  2–4 wks
                </b>
                <span>sprint launch</span>
                <small className="block opacity-75 font-normal">
                  100% owned
                </small>
              </div>

              {/* Node 1: Trigger Card */}
              <div className="relative z-10 flex items-center gap-3 w-full max-w-[340px] px-4 py-3.5 rounded-[18px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-card)]">
                <span className="w-11 h-11 rounded-[12px] bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <span className="min-w-0 leading-tight">
                  <small className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    Trigger
                  </small>
                  <b className="block text-[15px] font-bold text-[var(--heading)] truncate">
                    {service.heroPipeline.triggerTitle}
                  </b>
                </span>
                <em className="ml-auto px-2.5 py-0.5 rounded-full bg-[var(--card-2)] text-[var(--muted)] text-[11px] font-mono font-bold not-italic shrink-0">
                  {service.heroPipeline.triggerTime}
                </em>
              </div>

              {/* Node 2: MetricDevs Dark AI Core Card */}
              <div className="relative z-10 flex items-center gap-3 w-full max-w-[380px] p-4 rounded-[18px] bg-[#111111] dark:bg-[#171916] border border-transparent dark:border-[#D4FF3F]/30 shadow-[var(--shadow-card)]">
                <span className="w-11 h-11 rounded-[12px] bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0 whyx-agent-pulse">
                  <ServiceGlyph iconKey={service.iconKey} className="w-5 h-5" />
                </span>
                <span className="min-w-0 leading-tight">
                  <small className="block text-[10.5px] font-bold uppercase tracking-wider text-[#D4FF3F]">
                    AI engine
                  </small>
                  <b className="block text-[15.5px] font-bold text-white truncate">
                    {service.heroPipeline.aiActionTitle}
                  </b>
                </span>
                <em className="ml-auto px-2.5 py-0.5 rounded-full bg-white/10 text-[#D4FF3F] text-[11px] font-mono font-bold not-italic shrink-0">
                  {service.heroPipeline.aiTime}
                </em>
              </div>

              {/* Node 3: 3 Oval Outcome Pills that light up sequentially (.pipe__outs) */}
              <div className="relative z-10 flex flex-wrap justify-center gap-2">
                {service.heroPipeline.outputs.map((out) => (
                  <span
                    key={out}
                    className="pipe-outs-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--line)] bg-[var(--card)] shadow-[0_10px_24px_-16px_rgba(17,17,17,0.4)] text-[13px] font-semibold"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#D4FF3F] text-[#111111] inline-flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{out}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: 2-COLUMN SERVICE DETAIL BODY (.sd)
         ===================================================================== */}
      <section className="w-full py-16 sm:py-24 bg-[var(--bg)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)] gap-10 xl:gap-14 items-start">
            {/* LEFT STICKY SIDEBAR (.sd__side) */}
            <aside className="lg:sticky lg:top-28 space-y-5 order-2 lg:order-1">
              {/* All Services Switcher (.side-nav) */}
              <nav
                aria-label="All MetricDevs services"
                className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-4 shadow-2xs"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[var(--heading)] px-2.5 mb-3">
                  All Services
                </div>
                <ul className="space-y-1">
                  {SERVICES_LIST.map((item) => {
                    const isCurrent = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <a
                          href={`/services/${item.slug}`}
                          onClick={(e) => onSelectService(item.slug, e)}
                          aria-current={isCurrent ? 'page' : undefined}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                            isCurrent
                              ? 'bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111]'
                              : 'text-[var(--text)] hover:text-[var(--heading)] hover:bg-[var(--surface)]'
                          }`}
                        >
                          <span className="truncate">{item.name}</span>
                          {isCurrent && (
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#D4FF3F] dark:text-[#111111] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Need Help Box (.side-help) */}
              <div className="rounded-[20px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 p-6 text-white/75 relative overflow-hidden">
                <div
                  className="pointer-events-none select-none font-display font-extrabold text-7xl text-white/[0.04] absolute -top-2 right-3"
                  aria-hidden="true"
                >
                  ?
                </div>
                <h2 className="text-lg font-bold text-white mb-2 relative z-10">
                  Need help?
                </h2>
                <p className="text-xs leading-relaxed text-white/70 mb-4 relative z-10">
                  Talk directly with our automation team. Serving Canada &amp; worldwide with replies within 24 hours.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF3F] hover:underline mb-4 relative z-10"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="w-full py-2.5 px-4 rounded-full bg-[#D4FF3F] hover:bg-[#e1ff73] text-[#111111] text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 relative z-10"
                >
                  <span>Book a Call</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Replaced Brochure PDF with Book a Call Action Card */}
              <button
                type="button"
                onClick={onOpenBookCall}
                className="w-full text-left rounded-[20px] bg-[#D4FF3F] text-[#111111] border border-[#111111]/15 p-5 hover:opacity-95 transition-opacity cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#111111]/70">
                    Free 30-Min Audit
                  </div>
                  <div className="text-base font-bold text-[#111111]">
                    Book a Strategy Call
                  </div>
                  <div className="text-xs text-[#111111]/80 mt-0.5">
                    30-day guarantee · Custom scope
                  </div>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#111111] text-[#D4FF3F] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </aside>

            {/* RIGHT MAIN CONTENT COLUMN (.sd__main) */}
            <div className="space-y-14 order-1 lg:order-2">
              {/* 1. Circular Glowing MetricDevs AI Hub (.wdiag) */}
              <div className="reveal rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] p-7 sm:p-11">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-10 items-center justify-items-center lg:justify-items-stretch">
                  {/* Inputs */}
                  <div className="grid gap-3 w-full">
                    {service.diagram.inputs.map((inp, idx) => {
                      const InpIcon = INPUT_ICONS[idx % INPUT_ICONS.length];
                      return (
                        <div
                          key={inp}
                          className="wdiag-node-in relative flex items-center gap-3 px-3.5 py-3 rounded-[14px] bg-[var(--card)] border border-[var(--line)] shadow-[0_10px_20px_-16px_rgba(0,0,0,0.35)] text-[var(--heading)] text-[13.5px] font-semibold"
                        >
                          <span className="w-8 h-8 rounded-[9px] bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                            <InpIcon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span>{inp}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Center Circular Hub Emitting Expanding Mint/Lime Waves */}
                  <div className="wdiag-hub shadow-xl">
                    <div className="flex flex-col items-center">
                      <Cpu className="w-7 h-7 text-[#D4FF3F] mb-1.5" aria-hidden="true" />
                      <span className="leading-tight">
                        MetricDevs
                        <br />
                        AI hub
                      </span>
                    </div>
                  </div>

                  {/* Outputs */}
                  <div className="grid gap-3 w-full">
                    {service.diagram.outputs.map((out, idx) => {
                      const OutIcon = OUTPUT_ICONS[idx % OUTPUT_ICONS.length];
                      return (
                        <div
                          key={out}
                          className="wdiag-node-out relative flex items-center gap-3 px-3.5 py-3 rounded-[14px] bg-[var(--card)] border border-[var(--line)] shadow-[0_10px_20px_-16px_rgba(0,0,0,0.35)] text-[var(--heading)] text-[13.5px] font-semibold"
                        >
                          <span className="w-8 h-8 rounded-[9px] bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                            <OutIcon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span>{out}</span>
                          <small className="ml-auto text-[var(--success)] font-bold text-sm">
                            ✓
                          </small>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 2. Overview Block */}
              <div className="reveal">
                <div className="mb-3">
                  <span className="eyebrow">OVERVIEW</span>
                </div>
                <h2 className="h2-automara text-[var(--heading)] mb-4">
                  {service.overview.title}
                </h2>
                <p className="text-base sm:text-[18px] text-[var(--text)] leading-relaxed">
                  {service.overview.body}
                </p>
              </div>

              {/* 3. What We Automate (.checklist 2-col grid with animated Auto switches) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-6">
                  What we automate
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.automates.map((item) => (
                    <li
                      key={item}
                      className="checklist-item px-4 py-4 rounded-2xl bg-[var(--card)] border border-[var(--line)] flex items-center gap-3 font-semibold text-[var(--heading)] text-sm"
                    >
                      <span className="w-[30px] h-[30px] rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4 stroke-[2.8]" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                      <span className="auto-switch" aria-hidden="true">
                        Auto
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. How It Works (Automara .arrows Chevron Polygons — NO bottom descriptions) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-6">
                  How it works
                </h3>
                <ol className="automara-arrows">
                  {service.steps.map((st) => (
                    <li key={st.num}>
                      <span>{st.num}</span>
                      {st.title}
                    </li>
                  ))}
                </ol>
              </div>

              {/* 5. Key Benefits (.benefits — Card 1 Electric Lime, concise KPI cards) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-6">
                  Key benefits
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {service.benefits.map((b, idx) => {
                    const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
                    const isFirst = idx === 0;
                    return (
                      <div
                        key={b.label}
                        className={`p-5 rounded-[20px] border ${
                          isFirst
                            ? 'bg-[#D4FF3F] border-transparent text-[#111111]'
                            : 'bg-[var(--card)] border-[var(--line)] text-[var(--heading)]'
                        }`}
                      >
                        <span
                          className={`w-11 h-11 rounded-[12px] flex items-center justify-center mb-5 ${
                            isFirst
                              ? 'bg-[#111111] text-[#D4FF3F]'
                              : 'bg-[var(--card-2)] text-[var(--heading)]'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <b className="block font-display text-[2rem] font-extrabold tracking-[-0.05em] leading-none mb-1.5">
                          {b.stat}
                        </b>
                        <h4
                          className={`text-[15.5px] font-bold m-0 ${
                            isFirst ? 'text-[#111111]' : 'text-[var(--heading)]'
                          }`}
                        >
                          {b.label}
                        </h4>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 6. Tools & Integrations Connected Row (.tools-connected) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-5">
                  Tools &amp; integrations
                </h3>
                <ul className="tools-connected">
                  {service.tools.map((tool) => (
                    <li key={tool} className="tools-pill">
                      <span className="w-9 h-9 rounded-full bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center shrink-0">
                        <Plug className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 7. Service FAQ Cards (No "Built for measurable reliability" strip — removed per request) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-5">
                  Frequently asked questions
                </h3>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => (
                    <details
                      key={faq.question}
                      open={idx === 0}
                      className="blog-faq-item rounded-2xl bg-[var(--card)] border border-[var(--line)] px-5 py-4"
                    >
                      <summary className="blog-faq-summary text-sm sm:text-base font-bold text-[var(--heading)]">
                        <span>{faq.question}</span>
                      </summary>
                      <div className="pt-3 text-sm sm:text-[15px] text-[var(--text)] leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: RELATED SERVICES (.rel — bottom-up clip-path hover fill)
         ===================================================================== */}
      <section className="w-full py-20 sm:py-24 bg-[var(--surface)] border-y border-[var(--line)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal mb-12">
            <div className="mb-3">
              <span className="eyebrow">RELATED SERVICES</span>
            </div>
            <h2 className="h2-automara text-[var(--heading)]">
              Pairs well with{' '}
              <span className="text-[var(--hl-text)]">
                {service.name.toLowerCase()}
              </span>
              <span className="head-note" aria-hidden="true">
                better together
                <svg viewBox="0 0 60 40">
                  <path d="M4 6 C 24 6, 42 14, 52 32" />
                  <path d="M42 29 L52 33 L55 22" />
                </svg>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedServices.map((rel, idx) => (
              <a
                key={rel.slug}
                href={`/services/${rel.slug}`}
                onClick={(e) => onSelectService(rel.slug, e)}
                className={`rel-card reveal ${
                  idx === 1 ? 'd-1' : idx === 2 ? 'd-2' : ''
                }`}
              >
                <span className="rel__badge absolute top-6 right-5 px-2.5 py-1 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-extrabold rotate-[4deg]">
                  {rel.relBadge}
                </span>

                <div>
                  <span className="rel-ico w-[52px] h-[52px] rounded-2xl bg-[var(--card-2)] text-[var(--heading)] flex items-center justify-center mb-7">
                    <ServiceGlyph iconKey={rel.iconKey} className="w-6 h-6" />
                  </span>

                  <h3 className="rel-title font-display text-[1.15rem] font-bold mb-1.5">
                    {rel.name}
                  </h3>
                  <p className="rel-desc text-sm leading-relaxed mb-5">
                    {rel.shortDesc}
                  </p>
                </div>

                <div>
                  <ul className="rel-log grid gap-1.5 p-3 rounded-[14px] mb-5 text-xs font-semibold">
                    <li className="flex items-center gap-2">
                      <Check
                        className="w-4 h-4 text-[var(--success)] shrink-0 stroke-[2.8]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{rel.previewLog[0].label}</span>
                      <b className="ml-auto font-mono text-[var(--muted)] font-semibold">
                        {rel.previewLog[0].time}
                      </b>
                    </li>
                    <li className="flex items-center gap-2">
                      <RefreshCw
                        className="w-4 h-4 text-[var(--hl-text)] animate-spin shrink-0"
                        style={{ animationDuration: '2s' }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{rel.previewLog[1].label}</span>
                      <b className="ml-auto font-mono text-[var(--muted)] font-semibold">
                        now
                      </b>
                    </li>
                  </ul>

                  <span className="rel-link inline-flex items-center gap-2 text-sm font-semibold">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: SERVICE CTA + BIG MARQUEE
         ===================================================================== */}
      <ServiceConsultationCta
        watermark={service.ctaBanner.watermark}
        heading={service.ctaBanner.heading}
        onOpenBookCall={onOpenBookCall}
      />

      <ServicesBigMarquee onOpenBookCall={onOpenBookCall} />
    </>
  );
};
