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
  Check,
  Zap,
} from 'lucide-react';
import metricdevsLogo from '../../assets/metricdevs-logo.webp';

const INTEGRATION_CATEGORIES = [
  {
    icon: Users,
    title: 'CRM & Sales',
    sub: 'Pipelines & booking',
    bgClass: 'bg-[#EDE8FF] text-[#6A4CF0] dark:bg-[#2A2247] dark:text-[#C4B5FD]',
  },
  {
    icon: MessageSquare,
    title: 'Email & Chat',
    sub: 'WhatsApp, IG & inbox',
    bgClass: 'bg-[#DDF8E8] text-[#109A55] dark:bg-[#143322] dark:text-[#6EE7B7]',
  },
  {
    icon: CreditCard,
    title: 'Payments & Finance',
    sub: 'Invoices & ledgers',
    bgClass: 'bg-[#FFE9DD] text-[#E0631E] dark:bg-[#3A2116] dark:text-[#FDBA74]',
  },
  {
    icon: Database,
    title: 'Data & Custom APIs',
    sub: 'Webhooks & REST',
    bgClass: 'bg-[#DFF3FF] text-[#0E86C9] dark:bg-[#152B3B] dark:text-[#7DD3FC]',
  },
];

const OUTER_RING_NODES = [
  {
    angle: 0,
    icon: Users,
    tileClass: 'bg-[#EDE8FF] text-[#6A4CF0] dark:bg-[#2A2247] dark:text-[#C4B5FD]',
  },
  {
    angle: 60,
    icon: MessageSquare,
    tileClass: 'bg-[#DDF8E8] text-[#109A55] dark:bg-[#143322] dark:text-[#6EE7B7]',
  },
  {
    angle: 120,
    icon: CreditCard,
    tileClass: 'bg-[#FFE9DD] text-[#E0631E] dark:bg-[#3A2116] dark:text-[#FDBA74]',
  },
  {
    angle: 180,
    icon: Database,
    tileClass: 'bg-[#DFF3FF] text-[#0E86C9] dark:bg-[#152B3B] dark:text-[#7DD3FC]',
  },
  {
    angle: 240,
    icon: Mail,
    tileClass: 'bg-[#FFE3EC] text-[#D6336C] dark:bg-[#3B1928] dark:text-[#F9A8D4]',
  },
  {
    angle: 300,
    icon: Calendar,
    tileClass: 'bg-[#FFF4D6] text-[#B7840B] dark:bg-[#382C14] dark:text-[#FDE68A]',
  },
];

const INNER_RING_NODES = [
  { angle: 45, icon: Webhook },
  { angle: 165, icon: BarChart3 },
  { angle: 285, icon: FileText },
];

export const IntegrationsOrbitSection: React.FC = () => {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--surface)] border-y border-[var(--line)] overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Content Column (Automara .integ__content parity) */}
          <div>
            <div className="mb-4">
              <span className="eyebrow">INTEGRATIONS</span>
            </div>
            <h2
              id="integrations-heading"
              className="h2-automara text-[var(--heading)] mb-5"
            >
              Works with the tools{' '}
              <span className="text-[var(--hl-text)]">you already use</span>
            </h2>
            <p className="text-base sm:text-[18px] text-[var(--text)] leading-relaxed max-w-[560px]">
              No rip-and-replace software migrations. MetricDevs connects AI directly into your existing sales, messaging, finance, and data stack.
            </p>

            {/* 2x2 Compact Category Tiles (.integ__cats) */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-7 sm:my-9">
              {INTEGRATION_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <li
                    key={cat.title}
                    className="flex items-center gap-3 p-3 rounded-[14px] bg-[var(--card)] border border-[var(--line)] shadow-2xs"
                  >
                    <div
                      className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${cat.bgClass}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14.5px] font-semibold text-[var(--heading)] leading-tight">
                        {cat.title}
                      </div>
                      <div className="text-xs text-[var(--muted)] mt-0.5 truncate">
                        {cat.sub}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <a href="/services" className="btn-x btn-x--accent">
              <span>Explore Service Integrations</span>
              <span className="btn-x__icon" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          {/* Right Column: Circular Orbital Animation Hub (.orbit) */}
          <div className="relative flex items-center justify-center py-4 lg:py-0">
            <div className="relative w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[520px] aspect-square mx-auto flex items-center justify-center">
              {/* Concentric Orbit Rings */}
              <div
                className="absolute inset-[6%] rounded-full border-[1.5px] border-dashed border-[var(--line-strong)] pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[26%] rounded-full border-[1.5px] border-[var(--line)] bg-[var(--card)]/75 pointer-events-none"
                aria-hidden="true"
              />

              {/* Outer Rotating Track (6 Tiles — Clockwise, upright counter-rotation) */}
              <div
                className="absolute inset-[6%] rounded-full animate-orbit-cw pointer-events-none"
                aria-hidden="true"
              >
                {OUTER_RING_NODES.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.angle}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${node.angle}deg) translateY(calc(-1 * min(38vw, 224px))) rotate(${-node.angle}deg)`,
                      }}
                    >
                      <div
                        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-[16px] sm:rounded-[20px] border-4 border-[var(--surface)] shadow-[var(--shadow-card)] flex items-center justify-center animate-orbit-counter-ccw ${node.tileClass}`}
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Inner Rotating Track (3 Tiles — Counter-Clockwise, upright counter-rotation) */}
              <div
                className="absolute inset-[26%] rounded-full animate-orbit-ccw pointer-events-none"
                aria-hidden="true"
              >
                {INNER_RING_NODES.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.angle}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${node.angle}deg) translateY(calc(-1 * min(21vw, 124px))) rotate(${-node.angle}deg)`,
                      }}
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-[12px] sm:rounded-[14px] bg-[var(--card)] border border-[var(--line-strong)] text-[var(--heading)] shadow-sm flex items-center justify-center animate-orbit-counter-cw">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Center MetricDevs Core Hub (.orbit__core) */}
              <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-[28px] sm:rounded-[32px] bg-[#111111] dark:bg-[#191C16] flex flex-col items-center justify-center p-3 shadow-[0_0_0_12px_rgba(212,255,63,0.28),var(--shadow-card)]">
                <span
                  className="absolute -inset-3 rounded-[36px] sm:rounded-[40px] border-2 border-[#D4FF3F] pointer-events-none animate-orbit-pulse"
                  aria-hidden="true"
                />
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#D4FF3F] flex items-center justify-center p-2 mb-1">
                  <img
                    src={metricdevsLogo}
                    alt="MetricDevs Core Orchestration"
                    width={160}
                    height={68}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider uppercase text-[#D4FF3F]">
                  MetricDevs
                </span>
              </div>

              {/* Floating Toast Pills (.orbit__toast) */}
              <div
                className="hidden sm:flex absolute bottom-[4%] -left-4 lg:-left-6 px-3.5 py-2.5 rounded-[14px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-card)] items-center gap-2.5 animate-floaty z-20"
                aria-hidden="true"
              >
                <span className="w-6 h-6 rounded-full bg-emerald-500/15 text-[var(--success)] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                </span>
                <div className="text-left leading-tight">
                  <div className="text-xs font-bold text-[var(--heading)]">
                    CRM &amp; Calendar synced
                  </div>
                  <div className="text-[11px] font-mono text-[var(--muted)]">
                    Live webhook · verified
                  </div>
                </div>
              </div>

              <div
                className="hidden sm:flex absolute top-[3%] -right-4 lg:-right-6 px-3.5 py-2.5 rounded-[14px] bg-[var(--card)] border border-[var(--line)] shadow-[var(--shadow-card)] items-center gap-2.5 animate-floaty z-20"
                style={{ animationDelay: '-3s' }}
                aria-hidden="true"
              >
                <span className="w-6 h-6 rounded-full bg-[#D4FF3F] text-[#111111] flex items-center justify-center shrink-0">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <div className="text-left leading-tight">
                  <div className="text-xs font-bold text-[var(--heading)]">
                    Agent event processed
                  </div>
                  <div className="text-[11px] font-mono text-[var(--muted)]">
                    <Bot className="w-3 h-3 inline mr-1" />
                    Schema validated
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
