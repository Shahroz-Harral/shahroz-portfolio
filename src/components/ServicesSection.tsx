import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import {
  AIAssistantsIcon,
  PhoneEnginesIcon,
  OfficeEmailIcon,
  DashboardsIcon,
} from './ServiceIcons';
import chatbotsImg from '../../assets/generated/service-chatbots.webp';
import voiceAiImg from '../../assets/generated/service-voice-ai.webp';
import automationImg from '../../assets/generated/service-automation.webp';
import webDashboardsImg from '../../assets/generated/service-web-dashboards.webp';

export interface ServicePillarCard {
  id: number;
  title: string;
  description: string;
  bullets: string[];
  href: string;
  image: string;
  imageAlt: string;
  tintBg: string;
  borderColor: string;
  iconTileBg: string;
  iconTileBorder: string;
  iconType: 'chatbots' | 'voice' | 'automation' | 'dashboards';
}

export const SERVICE_PILLAR_CARDS: ServicePillarCard[] = [
  {
    id: 1,
    title: 'AI Assistants & Chatbots',
    description:
      'Smart website and Meta messaging bots that qualify leads and book appointments 24/7.',
    bullets: [
      'Website RAG chat assistants',
      'WhatsApp, Instagram & Messenger bots',
      'Instant CRM lead sync',
    ],
    href: '/contact?service=ai-assistants-chatbots',
    image: chatbotsImg,
    imageAlt: 'Smartphone displaying an emerald AI chat assistant booking a consultation slot',
    tintBg: 'bg-[#F5FAF6]',
    borderColor: '#D3EBD7',
    iconTileBg: 'bg-[#DCFCE7]',
    iconTileBorder: 'border-[#BBF7D0]',
    iconType: 'chatbots',
  },
  {
    id: 2,
    title: 'AI Voice Solutions',
    description:
      'Natural-sounding AI receptionists that answer calls, qualify intent, and book slots.',
    bullets: [
      '24/7 inbound call answering',
      'Google & Outlook calendar booking',
      'Warm human transfer & CRM notes',
    ],
    href: '/contact?service=ai-voice-agents',
    image: voiceAiImg,
    imageAlt: 'Sleek desk phone beside a frosted glass display with an emerald AI voice waveform',
    tintBg: 'bg-[#F3F7FD]',
    borderColor: '#D8E6F8',
    iconTileBg: 'bg-[#DBEAFE]',
    iconTileBorder: 'border-[#BFDBFE]',
    iconType: 'voice',
  },
  {
    id: 3,
    title: 'Business & Finance Automation',
    description:
      'Eliminate manual data entry across inbox triage, CRM updates, and invoice reconciliation.',
    bullets: [
      'Email triage & draft replies',
      'QuickBooks & Xero invoice sync',
      'Human approval & audit trails',
    ],
    href: '/contact?service=workflow-automation',
    image: automationImg,
    imageAlt: 'Connected workflow nodes showing Email Triage, CRM Lead Sync, and Invoice Reconciliation',
    tintBg: 'bg-[#F7F5FE]',
    borderColor: '#E3DAF8',
    iconTileBg: 'bg-[#EDE9FE]',
    iconTileBorder: 'border-[#DDD6FE]',
    iconType: 'automation',
  },
  {
    id: 4,
    title: 'Websites & AI Dashboards',
    description:
      'High-speed custom websites, portals, and executive dashboards with plain-English insights.',
    bullets: [
      'High-converting business websites',
      'Live margins & cash flow KPIs',
      'Ask plain-English data questions',
    ],
    href: '/contact?service=websites-custom-software',
    image: webDashboardsImg,
    imageAlt: 'Dark metallic laptop displaying an emerald-accented executive analytics dashboard',
    tintBg: 'bg-[#F2F8FD]',
    borderColor: '#D6E5F8',
    iconTileBg: 'bg-[#E0F2FE]',
    iconTileBorder: 'border-[#BAE6FD]',
    iconType: 'dashboards',
  },
];

const renderPillarIcon = (type: ServicePillarCard['iconType']) => {
  switch (type) {
    case 'chatbots':
      return <AIAssistantsIcon className="w-6 h-6" />;
    case 'voice':
      return <PhoneEnginesIcon className="w-6 h-6" />;
    case 'automation':
      return <OfficeEmailIcon className="w-6 h-6" />;
    case 'dashboards':
      return <DashboardsIcon className="w-6 h-6" />;
  }
};

export const ServicesSection: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-transparent pt-20 pb-20 sm:pt-24 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5F8EE] dark:bg-[#122A1E] border border-[#BCE8D3]/60 dark:border-emerald-500/25 mb-4">
            <span
              className="w-2 h-2 rounded-full bg-[#10B981] inline-block shadow-[0_0_8px_rgba(16,185,129,0.7)]"
              aria-hidden="true"
            />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#111310] dark:text-[#F3F5F4]">
              OUR SERVICES
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111310] dark:text-[#F3F5F4] leading-[1.14] max-w-3xl mb-4">
            Comprehensive AI Solutions for Your Business
          </h2>

          <p className="text-[#60645E] dark:text-[#9BA3A0] text-sm sm:text-base md:text-lg max-w-[680px] leading-relaxed font-normal">
            Four integrated pillars engineered around your workflows—built to answer faster, automate busywork, and surface live business insights.
          </p>
        </div>

        {/* 2x2 Rich Visual Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {SERVICE_PILLAR_CARDS.map((card) => (
            <article
              key={card.id}
              className={`group relative rounded-[24px] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 ${card.tintBg} dark:!bg-[#111714] dark:!border-white/[0.08] hover:dark:!border-emerald-500/40`}
              style={{
                border: `1px solid ${card.borderColor}`,
                boxShadow:
                  '0 6px 24px -4px rgba(0, 0, 0, 0.04), 0 0 1px 1px rgba(0, 0, 0, 0.03)',
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center h-full">
                {/* Left: Title, Bullets & Action */}
                <div className="sm:col-span-7 flex flex-col justify-between h-full text-left">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${card.iconTileBg} ${card.iconTileBorder} dark:!bg-white/[0.06] dark:!border-white/10`}
                      >
                        {renderPillarIcon(card.iconType)}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#111310] dark:text-[#F3F5F4] tracking-tight leading-snug">
                        {card.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#60645E] dark:text-[#9BA3A0] mb-3.5">
                      {card.description}
                    </p>

                    <ul className="space-y-1.5 mb-4">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2 text-xs text-[#2D312C] dark:text-[#D5DDD9]"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-[#10B981] dark:text-[#34D399] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800 dark:text-[#34D399] hover:underline w-fit mt-auto"
                  >
                    <span>Explore service</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* Right: Bespoke Visual */}
                <div className="sm:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-black/[0.06] dark:border-white/10 bg-white/80 dark:bg-[#0B100D] shadow-xs">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      width={960}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Link to Full 8-Service Catalog */}
        <div className="mt-10 text-center">
          <a
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#141B17] border border-black/10 dark:border-white/15 text-xs font-mono font-semibold text-[#111310] dark:text-[#F3F5F4] hover:border-emerald-500/50 transition-colors shadow-2xs"
          >
            <span>View all 8 specialized services &amp; deliverables</span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D399]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
