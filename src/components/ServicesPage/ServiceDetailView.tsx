import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  Zap,
  ShieldCheck,
  Globe,
  Calendar,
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
      <section className="pt-[88px] sm:pt-[96px] px-2 sm:px-4">
        <div className="relative max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] px-5 sm:px-10 lg:px-14 py-12 sm:py-16 overflow-hidden">
          <div
            className="pointer-events-none select-none font-display font-extrabold text-[clamp(4rem,13vw,11rem)] leading-none tracking-[-0.04em] text-[var(--heading)] opacity-[0.045] absolute -bottom-5 left-6"
            aria-hidden="true"
          >
            {service.heroWord}
          </div>

          <div className="relative z-10 max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div>
              <nav aria-label="Breadcrumb" className="mb-6">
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

              <h1 className="reveal d-1 h1-automara text-[var(--heading)] mb-5 [text-wrap:balance]">
                {service.h1Before}
                <ScribbleWord>{service.h1Accent}</ScribbleWord>
              </h1>

              <p className="reveal d-2 text-base sm:text-[18px] text-[var(--text)] leading-relaxed max-w-[560px] mb-7">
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
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[var(--heading)] pt-5 border-t border-[var(--line)]">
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

            {/* Right Animated 3-Stage Pipeline Widget (.pbv--pipe) */}
            <div className="reveal d-2 rounded-[24px] bg-[var(--card)] border border-[var(--line)] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-3.5 animate-pb-float">
              {/* Stage 1: Trigger */}
              <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                      Trigger
                    </div>
                    <div className="text-sm font-bold text-[var(--heading)]">
                      {service.heroPipeline.triggerTitle}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {service.heroPipeline.triggerTime}
                </span>
              </div>

              <div className="flex justify-center" aria-hidden="true">
                <span className="w-px h-4 bg-[var(--line-strong)]" />
              </div>

              {/* Stage 2: MetricDevs AI Hub */}
              <div className="p-4 rounded-2xl bg-[#111111] dark:bg-[#171916] text-white border border-[#111111] dark:border-[#D4FF3F]/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                    <ServiceGlyph iconKey={service.iconKey} className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#D4FF3F]">
                      MetricDevs AI Engine
                    </div>
                    <div className="text-sm font-bold text-white">
                      {service.heroPipeline.aiActionTitle}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#D4FF3F]">
                  {service.heroPipeline.aiTime}
                </span>
              </div>

              <div className="flex justify-center" aria-hidden="true">
                <span className="w-px h-4 bg-[var(--line-strong)]" />
              </div>

              {/* Stage 3: 3 Output Chips */}
              <div className="grid grid-cols-3 gap-2">
                {service.heroPipeline.outputs.map((out) => (
                  <div
                    key={out}
                    className="px-2.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--line)] text-center"
                  >
                    <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-[var(--success)] inline-flex items-center justify-center mb-1">
                      <Check className="w-3 h-3 stroke-[2.8]" aria-hidden="true" />
                    </span>
                    <div className="text-[11px] font-semibold text-[var(--heading)] leading-tight">
                      {out}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
                <span>{service.heroPipeline.statusLabel}</span>
                <span className="text-[var(--success)] font-bold">Ready</span>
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
                className="rounded-[20px] bg-[var(--surface)] border border-[var(--line)] p-4"
              >
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--muted)] px-2.5 mb-3">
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
                              ? 'bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111]'
                              : 'text-[var(--heading)] hover:bg-[var(--card)]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <span className="font-mono text-xs opacity-70">
                              {item.num}
                            </span>
                            <span className="truncate">{item.name}</span>
                          </span>
                          <ArrowRight
                            className="w-3.5 h-3.5 shrink-0 opacity-75"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* Need Help Box (.side-help) */}
              <div className="rounded-[20px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 p-6 text-white/75">
                <h2 className="text-lg font-bold text-white mb-2">
                  Need help scoping?
                </h2>
                <p className="text-xs leading-relaxed text-white/70 mb-4">
                  Talk directly with our automation team. Serving clients across Canada and worldwide, with replies within 24 hours.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4FF3F] hover:underline mb-4"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenBookCall}
                  className="w-full py-2.5 px-4 rounded-full bg-[#D4FF3F] hover:bg-[#e1ff73] text-[#111111] text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Book a Call</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Replaced PDF Brochure with Book a Call Action Card */}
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
              {/* 1. Architecture Diagram Card (.wdiag) */}
              <div className="reveal rounded-[24px] sm:rounded-[28px] bg-[var(--surface)] automara-dot-grid border border-[var(--line)] p-6 sm:p-10">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center">
                  {/* Inputs */}
                  <div className="space-y-2.5">
                    {service.diagram.inputs.map((inp) => (
                      <div
                        key={inp}
                        className="px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--line)] text-sm font-semibold text-[var(--heading)] text-center md:text-left shadow-2xs"
                      >
                        {inp}
                      </div>
                    ))}
                  </div>

                  {/* Center AI Hub with Dashed Pulse Connectors */}
                  <div className="flex flex-col md:flex-row items-center justify-center gap-3 px-1">
                    <span className="hidden md:block w-8 svcol-pipe-dash" aria-hidden="true" />
                    <div className="w-24 h-24 rounded-[24px] bg-[#111111] dark:bg-[#171916] border-2 border-[#D4FF3F] text-[#D4FF3F] flex flex-col items-center justify-center p-3 shadow-lg text-center whyx-agent-pulse shrink-0">
                      <ServiceGlyph iconKey={service.iconKey} className="w-6 h-6 mb-1.5" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider leading-tight">
                        MetricDevs AI hub
                      </span>
                    </div>
                    <span className="hidden md:block w-8 svcol-pipe-dash" aria-hidden="true" />
                  </div>

                  {/* Outputs */}
                  <div className="space-y-2.5">
                    {service.diagram.outputs.map((out) => (
                      <div
                        key={out}
                        className="px-4 py-3 rounded-xl bg-[var(--card)] border border-[var(--line)] text-sm font-semibold text-[var(--heading)] flex items-center justify-between gap-2 shadow-2xs"
                      >
                        <span>{out}</span>
                        <span className="w-5 h-5 rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                        </span>
                      </div>
                    ))}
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

              {/* 3. What We Automate (.checklist 2-column grid with Auto toggle) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-5">
                  What we automate
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.automates.map((item) => (
                    <li
                      key={item}
                      className="px-4 py-3.5 rounded-2xl bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-3"
                    >
                      <span className="text-sm font-semibold text-[var(--heading)]">
                        {item}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#D4FF3F] text-[#111111] text-[11px] font-mono font-bold shrink-0">
                        Auto
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. How It Works (4 Steps) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-5">
                  How it works
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {service.steps.map((st) => (
                    <div
                      key={st.num}
                      className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--line)] flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-[11px] font-mono font-extrabold text-[var(--hl-text)] mb-2">
                          {st.num}
                        </div>
                        <h4 className="font-display text-base font-bold text-[var(--heading)] mb-1.5">
                          {st.title}
                        </h4>
                      </div>
                      <p className="text-xs text-[var(--text)] leading-relaxed m-0">
                        {st.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Key Benefits (.benefits 4 KPI Cards) */}
              <div className="reveal">
                <h3 className="font-display text-2xl font-bold text-[var(--heading)] mb-5">
                  Key benefits
                </h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {service.benefits.map((b) => (
                    <div
                      key={b.label}
                      className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--line)]"
                    >
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--heading)] leading-none mb-2">
                        {b.stat}
                      </div>
                      <div className="text-xs text-[var(--text)] leading-snug">
                        {b.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Tools & Technologies Pills */}
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--heading)] mb-4">
                  Tools &amp; integrations
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {service.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] text-xs sm:text-sm font-semibold text-[var(--heading)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* 7. Dark Outcomes Strip (.results) */}
              <div className="reveal rounded-[24px] bg-[#111111] dark:bg-[#171916] border border-[#111111] dark:border-[#D4FF3F]/25 text-white p-6 sm:p-8">
                <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-5">
                  Built for measurable reliability
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:divide-x sm:divide-white/15">
                  {service.results.map((res, idx) => (
                    <div
                      key={res.label}
                      className={idx > 0 ? 'sm:pl-6' : ''}
                    >
                      <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#D4FF3F] mb-1.5">
                        {res.stat}
                      </div>
                      <div className="text-sm text-white/75 leading-snug">
                        {res.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8. Service FAQ Cards */}
              <div>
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
          SECTION 3: RELATED SERVICES (.rel)
         ===================================================================== */}
      <section className="w-full py-20 sm:py-24 bg-[var(--surface)] border-y border-[var(--line)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="mb-3">
                <span className="eyebrow">RELATED SERVICES</span>
              </div>
              <h2 className="h2-automara text-[var(--heading)]">
                Pairs seamlessly with
              </h2>
            </div>

            <a
              href="/services"
              onClick={(e) => onSelectService(null, e)}
              className="btn-x btn-x--ghost w-fit shrink-0"
            >
              <span>View All Services</span>
              <span className="btn-x__icon" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedServices.map((rel) => (
              <a
                key={rel.slug}
                href={`/services/${rel.slug}`}
                onClick={(e) => onSelectService(rel.slug, e)}
                className="group rounded-[22px] bg-[var(--card)] border border-[var(--line)] hover:border-[var(--line-strong)] p-6 shadow-2xs transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center">
                      <ServiceGlyph iconKey={rel.iconKey} className="w-5 h-5" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--line)] text-[11px] font-mono font-bold text-[var(--heading)]">
                      {rel.num}
                    </span>
                  </div>
                  <h3 className="h3-automara text-[var(--heading)] group-hover:text-[var(--hl-text)] transition-colors mb-2">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-[var(--text)] leading-relaxed mb-5">
                    {rel.shortDesc}
                  </p>
                </div>

                <div>
                  <div className="space-y-1.5 mb-5">
                    {rel.previewLog.slice(0, 2).map((l) => (
                      <div
                        key={l.label}
                        className="px-3 py-1.5 rounded-lg bg-[var(--surface)] text-[11px] font-mono text-[var(--heading)] flex items-center justify-between"
                      >
                        <span className="truncate">{l.label}</span>
                        <span className="text-[var(--success)] ml-2">✓</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs font-bold text-[var(--heading)] group-hover:text-[var(--hl-text)]">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </div>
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
