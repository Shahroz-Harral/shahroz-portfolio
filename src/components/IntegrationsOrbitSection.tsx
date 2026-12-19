import React from 'react';
import {
  Users,
  MessageSquare,
  CreditCard,
  Database,
  Mail,
  Calendar,
  Bot,
  Webhook,
  BarChart3,
  FileText,
  ArrowRight,
} from 'lucide-react';
import metricdevsLogo from '../../assets/metricdevs-logo.png';

const INTEGRATION_CATEGORIES = [
  {
    icon: Users,
    title: 'CRM & Sales',
    desc: 'Lead scoring, deal stages & automated follow-ups',
    bgClass: 'bg-[#EDE8FF] text-[#6A4CF0] dark:bg-[#2A2247] dark:text-[#C4B5FD]',
  },
  {
    icon: MessageSquare,
    title: 'Email & Chat',
    desc: 'Website chat, WhatsApp, Instagram, Messenger & inbox triage',
    bgClass: 'bg-[#DDF8E8] text-[#109A55] dark:bg-[#143322] dark:text-[#6EE7B7]',
  },
  {
    icon: CreditCard,
    title: 'Payments & Finance',
    desc: 'Automated invoicing, receipts & ledger reconciliation',
    bgClass: 'bg-[#FFE9DD] text-[#E0631E] dark:bg-[#3A2116] dark:text-[#FDBA74]',
  },
  {
    icon: Database,
    title: 'Data & Custom APIs',
    desc: 'Executive dashboards, webhooks & custom REST integrations',
    bgClass: 'bg-[#DFF3FF] text-[#0E86C9] dark:bg-[#152B3B] dark:text-[#7DD3FC]',
  },
];

export const IntegrationsOrbitSection: React.FC = () => {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--line)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Single-column layout with circular orbit below) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="mb-4">
            <span className="eyebrow eyebrow--center">INTEGRATIONS</span>
          </div>
          <h2
            id="integrations-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)] mb-4"
          >
            Works with the tools you already use
          </h2>
          <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
            No rip-and-replace software migrations. MetricDevs connects AI directly into your existing sales, messaging, finance, and data infrastructure.
          </p>
        </div>

        {/* 4 General Integration Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-12">
          {INTEGRATION_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-2xl bg-[var(--card)] border border-[var(--line)] p-5 shadow-2xs text-left"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${cat.bgClass}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[var(--heading)] mb-1">
                  {cat.title}
                </h3>
                <p className="text-xs text-[var(--text)] leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Centered Animated Concentric Dual-Ring Orbital Hub with MetricDevs Logo at Center */}
        <div className="relative flex items-center justify-center py-6">
          <div className="relative w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] flex items-center justify-center">
            {/* Outer Dashed Rotating Ring (Clockwise) */}
            <div
              className="absolute inset-0 rounded-full border border-dashed border-[var(--line-strong)] animate-orbit-cw pointer-events-none"
              aria-hidden="true"
            >
              {/* 6 Orbiting Outer Tiles */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-xl bg-[#EDE8FF] text-[#6A4CF0] border border-black/5 shadow-sm flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div className="absolute top-[22%] -right-4 w-11 h-11 rounded-xl bg-[#DDF8E8] text-[#109A55] border border-black/5 shadow-sm flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="absolute bottom-[22%] -right-4 w-11 h-11 rounded-xl bg-[#FFE9DD] text-[#E0631E] border border-black/5 shadow-sm flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-xl bg-[#DFF3FF] text-[#0E86C9] border border-black/5 shadow-sm flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <div className="absolute bottom-[22%] -left-4 w-11 h-11 rounded-xl bg-[#FFE3EC] text-[#D6336C] border border-black/5 shadow-sm flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div className="absolute top-[22%] -left-4 w-11 h-11 rounded-xl bg-[#FFF4D6] text-[#B7840B] border border-black/5 shadow-sm flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
            </div>

            {/* Inner Solid Rotating Ring (Counter-Clockwise) */}
            <div
              className="absolute inset-12 sm:inset-16 rounded-full border border-[var(--line-strong)] animate-orbit-ccw pointer-events-none"
              aria-hidden="true"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-lg bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center text-[var(--heading)]">
                <Webhook className="w-4 h-4" />
              </div>
              <div className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center text-[var(--heading)]">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-[var(--card)] border border-[var(--line-strong)] shadow-sm flex items-center justify-center text-[var(--heading)]">
                <FileText className="w-4 h-4" />
              </div>
            </div>

            {/* Center MetricDevs Logo Core */}
            <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] bg-[#111111] dark:bg-[#191C16] border-2 border-[#D4FF3F] shadow-[0_0_40px_rgba(212,255,63,0.25)] flex flex-col items-center justify-center p-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D4FF3F] flex items-center justify-center p-2 mb-1.5">
                <img
                  src={metricdevsLogo}
                  alt="MetricDevs Core Orchestration"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#D4FF3F]">
                MetricDevs
              </span>
            </div>

            {/* Floating Edge Toast Pills (Desktop) */}
            <div
              className="hidden md:flex absolute -left-24 top-12 px-3.5 py-2 rounded-full bg-[var(--card)] border border-[var(--line-strong)] shadow-md items-center gap-2 text-xs font-mono text-[var(--heading)] animate-floaty"
              aria-hidden="true"
            >
              <span className="w-2 h-2 rounded-full bg-[#12A150]" />
              <span>CRM &amp; Calendar synced</span>
            </div>
            <div
              className="hidden md:flex absolute -right-24 bottom-12 px-3.5 py-2 rounded-full bg-[#D4FF3F] text-[#111111] border border-[#111111]/15 shadow-md items-center gap-2 text-xs font-mono font-bold animate-floaty"
              style={{ animationDelay: '1.1s' }}
              aria-hidden="true"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Webhook event verified</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <a
            href="/services"
            className="btn-x btn-x--ghost"
          >
            <span>Explore Service Integrations</span>
            <span className="btn-x__icon" aria-hidden="true">
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
