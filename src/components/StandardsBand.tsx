import React from 'react';

const STANDARDS = [
  {
    value: '24',
    accent: '/7',
    label: 'Always-On Coverage',
  },
  {
    value: '2–4',
    accent: 'w',
    label: 'Sprint Delivery',
  },
  {
    value: '100',
    accent: '%',
    label: 'Code Ownership',
  },
  {
    value: 'Human',
    accent: '+',
    label: 'Oversight Built-In',
  },
];

export const StandardsBand: React.FC = () => {
  return (
    <section
      id="standards"
      aria-label="Engineering delivery standards"
      className="relative w-full bg-[#111111] dark:bg-[#171916] text-white border-y border-white/10"
    >
      {/* Full-viewport width band with inner 1280px aligned 2x2 (mobile/tablet) -> 4-col (desktop) grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STANDARDS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-7 px-3 sm:px-6 lg:py-2 ${
                idx === 0
                  ? 'lg:pl-0'
                  : idx === 1
                    ? 'border-l border-white/15'
                    : idx === 2
                      ? 'border-t border-white/20 lg:border-t-0 lg:border-l lg:border-white/15'
                      : 'border-t border-l border-white/20 lg:border-t-0 lg:border-white/15'
              }`}
            >
              <div className="font-display text-[clamp(2.3rem,4.4vw,4rem)] font-semibold tracking-[-0.05em] leading-none mb-2">
                <span>{item.value}</span>
                <span className="text-[#D4FF3F]">{item.accent}</span>
              </div>
              <div className="text-sm sm:text-[17px] text-white/70">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
