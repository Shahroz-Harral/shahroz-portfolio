import React from 'react';

const STANDARDS = [
  {
    value: '24',
    accent: '/7',
    label: 'Always-On Coverage',
    detail: 'Inbound chat & call response',
  },
  {
    value: '2–4',
    accent: ' wks',
    label: 'Sprint Delivery',
    detail: 'From audit to production',
  },
  {
    value: '100',
    accent: '%',
    label: 'Code Ownership',
    detail: 'No locked vendor platforms',
  },
  {
    value: 'Human',
    accent: '+',
    label: 'Oversight Built-In',
    detail: 'Escalations & approval gates',
  },
];

export const StandardsBand: React.FC = () => {
  return (
    <section
      aria-label="Engineering delivery standards"
      className="relative w-full py-6 bg-[var(--bg)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#111111] dark:bg-[#171916] text-white border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {STANDARDS.map((item) => (
            <div key={item.label} className="p-7 sm:p-8 text-center lg:text-left">
              <div className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight mb-1.5">
                <span>{item.value}</span>
                <span className="text-[#D4FF3F]">{item.accent}</span>
              </div>
              <div className="text-sm font-bold text-white mb-0.5">{item.label}</div>
              <div className="text-xs font-mono text-white/60">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
