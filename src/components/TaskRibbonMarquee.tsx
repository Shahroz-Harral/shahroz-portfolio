import React from 'react';
import { Sparkles } from 'lucide-react';

const TASKS = [
  'Inbound call answered',
  'Lead qualified in < 10s',
  'Calendar meeting booked',
  'WhatsApp reply sent',
  'CRM pipeline updated',
  'Invoice status synced',
  'Email draft staged',
  'Human handoff triggered',
];

export const TaskRibbonMarquee: React.FC = () => {
  const repeated = [...TASKS, ...TASKS];

  return (
    <div
      className="relative w-full py-12 sm:py-16 overflow-hidden bg-[var(--bg)] select-none"
      aria-hidden="true"
    >
      {/* Back dark bar tilted +2.2deg */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 h-14 bg-[#111111] dark:bg-[#20221E] rotate-[2.2deg] shadow-md" />

      {/* Front Electric Lime marquee ribbon tilted -2deg */}
      <div className="relative w-[108%] -left-[4%] bg-[#D4FF3F] text-[#111111] py-3.5 -rotate-2 shadow-lg border-y-2 border-[#111111]">
        <div className="flex w-max animate-marquee-fast">
          {repeated.map((task, idx) => (
            <div
              key={`${task}-${idx}`}
              className="inline-flex items-center gap-4 px-5 text-sm sm:text-base font-display font-bold tracking-tight whitespace-nowrap"
            >
              <span>{task}</span>
              <Sparkles className="w-4 h-4 fill-[#111111]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
