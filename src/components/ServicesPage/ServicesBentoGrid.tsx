import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  MetaInfinityIcon,
  VoiceAgentWaveformIcon,
  WorkflowAutomationIcon,
  FinanceAutomationIcon,
  DashboardInsightsIcon,
  WebsitesSoftwareIcon,
  UserAvatar,
  AiAssistantAvatar,
} from './ServicesBentoIcons';
import chatbotsImg from '../../../assets/generated/service-chatbots.webp';
import voiceAiImg from '../../../assets/generated/service-voice-ai.webp';
import automationImg from '../../../assets/generated/service-automation.webp';
import webDashboardsImg from '../../../assets/generated/service-web-dashboards.webp';

interface VisualServicePillar {
  title: string;
  description: string;
  bullets: string[];
  contactHref: string;
  blogHref: string;
  image: string;
  imageAlt: string;
}

const VISUAL_PILLARS: VisualServicePillar[] = [
  {
    title: 'AI Assistants & Chatbots',
    description:
      '24/7 conversational agents for your website, WhatsApp, Instagram, and Messenger.',
    bullets: [
      'RAG grounded in your verified docs',
      'Instant lead qualification & CRM sync',
      'Real-time appointment booking',
    ],
    contactHref: '/contact?service=ai-assistants-chatbots',
    blogHref: '/blog/whatsapp-instagram-website-ai-chatbots-crm-pipeline',
    image: chatbotsImg,
    imageAlt: 'Smartphone displaying an emerald AI assistant booking a consultation slot',
  },
  {
    title: 'AI Voice Solutions & Phone Engines',
    description:
      'Natural-sounding AI receptionists that answer calls, qualify callers, and schedule slots.',
    bullets: [
      'Sub-second inbound call answering',
      'Google Calendar & Outlook sync',
      'Warm human escalation & call transcripts',
    ],
    contactHref: '/contact?service=ai-voice-agents',
    blogHref: '/blog/ai-receptionist-phone-call-engines-stop-missing-leads',
    image: voiceAiImg,
    imageAlt: 'Modern office phone beside a glowing emerald AI voice waveform display',
  },
  {
    title: 'Business & Financial Automation',
    description:
      'Automate inbox triage, CRM updates, and QuickBooks/Xero invoice reconciliation.',
    bullets: [
      'Email categorization & draft replies',
      'Line-item extraction & PO matching',
      'Human-in-the-loop approval gates',
    ],
    contactHref: '/contact?service=finance-automation',
    blogHref: '/blog/automated-invoicing-financial-ops-quickbooks-xero',
    image: automationImg,
    imageAlt: 'Connected workflow nodes for Email Triage, CRM Lead Sync, and Invoice Reconciliation',
  },
  {
    title: 'Websites, Dashboards & Custom Software',
    description:
      'High-performance web platforms and live KPI dashboards with plain-English insights.',
    bullets: [
      'Custom client portals & web apps',
      'Real-time margins & cash flow KPIs',
      'Governed plain-English data Q&A',
    ],
    contactHref: '/contact?service=websites-custom-software',
    blogHref: '/blog/custom-ai-business-dashboards-plain-english-data-insights',
    image: webDashboardsImg,
    imageAlt: 'Minimalist laptop displaying an emerald dark-mode executive business dashboard',
  },
];

export const ServicesBentoGrid: React.FC = () => {
  const [booked, setBooked] = useState(false);

  return (
    <section className="relative w-full pb-16 md:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <h2 className="sr-only">Service Capabilities</h2>

        {/* 1. 2x2 Visual Pillar Cards (Inspired by Reference Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VISUAL_PILLARS.map((pillar) => (
            <article
              key={pillar.title}
              className="group bg-[#FFFFFF] dark:bg-[#111714] rounded-[24px] p-5 sm:p-6 border border-[#E3ECE7] dark:border-white/[0.08] shadow-sm hover:shadow-md hover:border-emerald-400/40 hover:dark:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="overflow-hidden rounded-2xl border border-[#E3ECE7] dark:border-white/10 bg-[#FAFCFA] dark:bg-[#0B100D] mb-5">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="text-xl font-bold text-[#111916] dark:text-[#F3F5F4] tracking-tight mb-2 font-sans">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#6C7775] dark:text-[#9BA3A0] leading-relaxed mb-4">
                  {pillar.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {pillar.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-xs sm:text-[13px] text-[#2D312C] dark:text-[#D5DDD9]"
                    >
                      <Check
                        className="w-4 h-4 text-emerald-600 dark:text-[#34D399] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-black/[0.05] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={pillar.contactHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111916] dark:text-[#F3F5F4] hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                >
                  <span>Scope this service</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                </a>
                <a
                  href={pillar.blogHref}
                  className="text-xs font-mono text-emerald-700 dark:text-[#34D399] hover:underline"
                >
                  Read playbook
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 2. Specialized Capabilities & Interactive Booking Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Interactive Chat Booking Widget */}
          <div className="md:col-span-2 lg:col-span-1 bg-[#FFFFFF] dark:bg-[#111714] rounded-[24px] p-5 border border-[#E3ECE7] dark:border-white/[0.08] shadow-sm">
            <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-[#34D399] font-semibold mb-3">
              Live Booking Flow Preview
            </div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2">
                <UserAvatar className="w-6 h-6 mt-0.5" />
                <div className="bg-[#FAFCFA] dark:bg-[#17201B] border border-[#E3ECE7] dark:border-white/10 px-3 py-2 rounded-xl rounded-tl-sm text-xs">
                  Can you help me book an appointment?
                </div>
              </div>
              <div className="flex items-start gap-2">
                <AiAssistantAvatar className="w-6 h-6 mt-0.5" />
                <div className="bg-[#E5F8EE] dark:bg-[#10241A] border border-emerald-500/20 px-3 py-2 rounded-xl rounded-tl-sm text-xs text-[#111916] dark:text-[#6EE7B7]">
                  Tomorrow, 10:00 AM is available:
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBooked(!booked)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  booked
                    ? 'bg-emerald-800 text-white'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                }`}
              >
                {booked ? 'Appointment booked ✓' : 'Book Appointment'}
              </button>
            </div>
          </div>

          {/* Specialized Cards Grid */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: <MetaInfinityIcon className="w-7 h-7" />,
                title: 'Meta messaging bots',
                desc: 'Facebook, Instagram & WhatsApp lead capture.',
                href: '/contact?service=meta-messaging-bots',
              },
              {
                icon: <VoiceAgentWaveformIcon className="w-7 h-7" />,
                title: 'AI voice agents',
                desc: 'Incoming call screening & calendar sync.',
                href: '/contact?service=ai-voice-agents',
              },
              {
                icon: <WorkflowAutomationIcon className="w-7 h-7" />,
                title: 'Workflow automation',
                desc: 'Connect email, CRM & internal ops.',
                href: '/contact?service=workflow-automation',
              },
              {
                icon: <FinanceAutomationIcon className="w-7 h-7" />,
                title: 'Finance automation',
                desc: 'QuickBooks & Xero invoice sync.',
                href: '/contact?service=finance-automation',
              },
              {
                icon: <DashboardInsightsIcon className="w-7 h-7" />,
                title: 'Dashboards & insights',
                desc: 'Live KPIs with plain-English Q&A.',
                href: '/contact?service=dashboards-insights',
              },
              {
                icon: <WebsitesSoftwareIcon className="w-7 h-7" />,
                title: 'Custom software',
                desc: 'Fast websites, APIs & client portals.',
                href: '/contact?service=websites-custom-software',
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="bg-[#FFFFFF] dark:bg-[#111714] rounded-2xl p-4 border border-[#E3ECE7] dark:border-white/[0.08] hover:border-emerald-400/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="mb-3">{item.icon}</div>
                  <h3 className="text-sm font-bold text-[#111916] dark:text-[#F3F5F4] mb-1 group-hover:text-emerald-700 dark:group-hover:text-[#34D399] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6C7775] dark:text-[#9BA3A0] leading-snug">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
