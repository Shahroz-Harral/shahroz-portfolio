import React from 'react';
import { Clock, ShieldCheck, Lock, TrendingDown } from 'lucide-react';
import whyEmblemImg from '../../../assets/generated/why-metricdevs-3d.webp';

const WHY_PILLARS = [
  {
    icon: TrendingDown,
    title: 'Cut Costs 24/7',
    description:
      'Automate repetitive enquiries, inbox triage, and billing prep without adding manual overhead.',
  },
  {
    icon: Clock,
    title: 'Delivered in Weeks',
    description:
      'Iterative sprint-based delivery with clear scope and measurable milestones—not 6-month roadmaps.',
  },
  {
    icon: ShieldCheck,
    title: 'Human Oversight Built-In',
    description:
      'Warm call transfers, draft-before-send approvals, and strict schema guardrails on every action.',
  },
  {
    icon: Lock,
    title: 'Private & Full Ownership',
    description:
      'Zero-retention or private VPC deployments where you own 100% of the code, workflows, and data.',
  },
];

export const WhyChooseMetricDevsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="why-choose-metricdevs-heading"
      className="relative w-full py-12 md:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[28px] bg-gradient-to-br from-[#090C0A] via-[#0F1E17] to-[#0A130F] text-white border border-emerald-500/25 p-7 sm:p-10 lg:p-12 shadow-xl overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Heading & 4 Trust Pillars */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#34D399]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#A7F3D0]">
                  TRUSTED ENGINEERING PARTNER
                </span>
              </div>

              <h2
                id="why-choose-metricdevs-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3"
              >
                Why Choose MetricDevs?
              </h2>

              <p className="text-sm sm:text-base text-[#B4C5BD] leading-relaxed mb-7 max-w-xl">
                We combine practical AI architecture with dependable software engineering—no agency handoffs or opaque black boxes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-4 rounded-2xl bg-white/[0.04] border border-white/10"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                        </div>
                        <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
                      </div>
                      <p className="text-xs leading-relaxed text-[#A3B5AC]">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: 3D Emerald-Glass M Emblem */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[22px] border border-emerald-500/20 bg-[#070B09] shadow-2xl">
                <img
                  src={whyEmblemImg}
                  alt="3D translucent emerald-glass MetricDevs emblem"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
