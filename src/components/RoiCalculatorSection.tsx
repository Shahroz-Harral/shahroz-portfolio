import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Preset {
  id: string;
  label: string;
  teamSize: number;
  hoursPerWeek: number;
  hourlyCost: number;
}

const PRESETS: Preset[] = [
  { id: 'small', label: 'Small team', teamSize: 5, hoursPerWeek: 6, hourlyCost: 35 },
  { id: 'growing', label: 'Growing', teamSize: 18, hoursPerWeek: 8, hourlyCost: 45 },
  { id: 'enterprise', label: 'Enterprise', teamSize: 60, hoursPerWeek: 10, hourlyCost: 60 },
];

const AUTOMATION_FACTOR = 0.6;

interface RoiCalculatorSectionProps {
  onOpenBookCall?: () => void;
}

export const RoiCalculatorSection: React.FC<RoiCalculatorSectionProps> = ({
  onOpenBookCall,
}) => {
  const [activePreset, setActivePreset] = useState<string>('growing');
  const [teamSize, setTeamSize] = useState<number>(18);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(8);
  const [hourlyCost, setHourlyCost] = useState<number>(45);

  const selectPreset = (preset: Preset) => {
    setActivePreset(preset.id);
    setTeamSize(preset.teamSize);
    setHoursPerWeek(preset.hoursPerWeek);
    setHourlyCost(preset.hourlyCost);
  };

  const annualManualCost = teamSize * hoursPerWeek * 52 * hourlyCost;
  const yearlySavings = Math.round(annualManualCost * AUTOMATION_FACTOR);
  const monthlySavings = Math.round(yearlySavings / 12);
  const hoursBackPerYear = Math.round(teamSize * hoursPerWeek * 52 * AUTOMATION_FACTOR);
  const rolesFreed = (hoursBackPerYear / 2080).toFixed(1);

  const getTrackBackground = (val: number, min: number, max: number) => {
    const pct = ((val - min) / (max - min)) * 100;
    return `linear-gradient(90deg, var(--ink) ${pct}%, var(--card-2) ${pct}%)`;
  };

  return (
    <section
      id="roi"
      aria-labelledby="roi-heading"
      className="relative w-full py-20 sm:py-28 bg-[var(--bg)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="mb-4">
            <span className="eyebrow eyebrow--center">ROI CALCULATOR</span>
          </div>
          <h2
            id="roi-heading"
            className="h2-automara text-[var(--heading)] mb-4"
          >
            Calculate how much you could save
          </h2>
          <p className="text-base sm:text-[17px] text-[var(--text)] leading-relaxed">
            Adjust the sliders to match your team and see how much time and budget automation returns every year.
          </p>
        </div>

        {/* Full 1280px Outer Frame (.roi3 — padding 12px, radius 28px, 1.1fr 1fr) */}
        <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--line)] p-3 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-3 items-stretch">
            {/* LEFT CARD (.roi3__inputs — padding clamp(24px,3vw,40px)) */}
            <div className="rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-[var(--muted)] mb-2.5">
                  Team Profile
                </div>

                {/* Preset Pills */}
                <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Team size presets">
                  {PRESETS.map((preset) => {
                    const isSelected = activePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => selectPreset(preset)}
                        aria-pressed={isSelected}
                        className={`px-3.5 py-2 rounded-full text-[0.82rem] font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111]'
                            : 'bg-[var(--card-2)] text-[var(--text)] hover:text-[var(--heading)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                {/* 3 Range Sliders */}
                <div className="space-y-7">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <label htmlFor="roi-team-size" className="text-[0.92rem] font-semibold text-[var(--heading)]">
                        Team size
                      </label>
                      <output
                        htmlFor="roi-team-size"
                        className="text-[clamp(1.6rem,2.4vw,2rem)] font-extrabold tracking-[-0.04em] leading-none tabular-nums text-[var(--heading)] whitespace-nowrap shrink-0"
                      >
                        {teamSize} <small className="text-[0.78rem] font-semibold text-[var(--muted)]">people</small>
                      </output>
                    </div>
                    <input
                      id="roi-team-size"
                      type="range"
                      min={1}
                      max={200}
                      value={teamSize}
                      onChange={(e) => {
                        setActivePreset('custom');
                        setTeamSize(Number(e.target.value));
                      }}
                      style={{ background: getTrackBackground(teamSize, 1, 200) }}
                      className="roi-slider"
                    />
                    <div className="flex justify-between text-[0.72rem] font-medium text-[var(--muted)] mt-1.5">
                      <span>1</span>
                      <span>100</span>
                      <span>200</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <label htmlFor="roi-hours" className="text-[0.92rem] font-semibold text-[var(--heading)]">
                        Repetitive hours per person
                      </label>
                      <output
                        htmlFor="roi-hours"
                        className="text-[clamp(1.6rem,2.4vw,2rem)] font-extrabold tracking-[-0.04em] leading-none tabular-nums text-[var(--heading)] whitespace-nowrap shrink-0"
                      >
                        {hoursPerWeek} <small className="text-[0.78rem] font-semibold text-[var(--muted)]">hrs/wk</small>
                      </output>
                    </div>
                    <input
                      id="roi-hours"
                      type="range"
                      min={1}
                      max={20}
                      value={hoursPerWeek}
                      onChange={(e) => {
                        setActivePreset('custom');
                        setHoursPerWeek(Number(e.target.value));
                      }}
                      style={{ background: getTrackBackground(hoursPerWeek, 1, 20) }}
                      className="roi-slider"
                    />
                    <div className="flex justify-between text-[0.72rem] font-medium text-[var(--muted)] mt-1.5">
                      <span>1 hr</span>
                      <span>10 hrs</span>
                      <span>20 hrs</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <label htmlFor="roi-cost" className="text-[0.92rem] font-semibold text-[var(--heading)]">
                        Average hourly cost
                      </label>
                      <output
                        htmlFor="roi-cost"
                        className="text-[clamp(1.6rem,2.4vw,2rem)] font-extrabold tracking-[-0.04em] leading-none tabular-nums text-[var(--heading)] whitespace-nowrap shrink-0"
                      >
                        ${hourlyCost} <small className="text-[0.78rem] font-semibold text-[var(--muted)]">/hr</small>
                      </output>
                    </div>
                    <input
                      id="roi-cost"
                      type="range"
                      min={15}
                      max={150}
                      step={5}
                      value={hourlyCost}
                      onChange={(e) => {
                        setActivePreset('custom');
                        setHourlyCost(Number(e.target.value));
                      }}
                      style={{ background: getTrackBackground(hourlyCost, 15, 150) }}
                      className="roi-slider"
                    />
                    <div className="flex justify-between text-[0.72rem] font-medium text-[var(--muted)] mt-1.5">
                      <span>$15</span>
                      <span>$80</span>
                      <span>$150</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 pt-4 border-t border-[var(--line)] text-[0.8rem] text-[var(--muted)]">
                Conservative estimate assuming 60% repetitive task automation across inbound enquiries, scheduling, and workflow sync.
              </p>
            </div>

            {/* RIGHT ELECTRIC LIME CARD (.roi3__result — padding clamp(24px,3vw,40px)) */}
            <div className="rounded-[20px] bg-[#D4FF3F] text-[#111111] p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden">
              <div
                className="pointer-events-none select-none absolute -bottom-8 -right-3 font-display font-extrabold text-[clamp(9rem,16vw,15rem)] leading-none text-[#111111]/[0.06]"
                aria-hidden="true"
              >
                ROI
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#111111] text-[#D4FF3F] text-xs font-bold">
                    Estimated yearly savings
                  </span>
                  <span className="font-mono italic text-xs font-bold tracking-wide text-[#111111] -rotate-2">
                    back in your pocket
                  </span>
                </div>

                <div className="font-display text-[clamp(3.2rem,5.4vw,4.8rem)] font-extrabold tracking-[-0.05em] leading-none text-[#111111] my-3 sm:my-6">
                  ${yearlySavings.toLocaleString()}
                </div>

                {/* Comparison Bar Box */}
                <div className="rounded-[16px] bg-white/55 border border-[#111111]/10 p-5 mb-6">
                  <div className="flex justify-between text-[0.82rem] font-semibold text-[#111111] mb-2">
                    <span>Manual baseline: ${annualManualCost.toLocaleString()}</span>
                    <span className="font-extrabold">-60% saved</span>
                  </div>
                  <div className="h-3.5 rounded-full bg-white overflow-hidden flex border border-[#111111]/15">
                    <div className="w-[40%] bg-[#111111]" />
                    <div
                      className="w-[60%]"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(-45deg, rgba(17,17,17,0.18) 0 4px, transparent 4px 8px)',
                      }}
                    />
                  </div>
                </div>

                {/* 3-Column Dashed-Divider Breakdown */}
                <dl className="grid grid-cols-3 gap-3 pt-4 border-t border-dashed border-[#111111]/25 mb-7 text-left">
                  <div>
                    <dd className="font-display text-2xl font-extrabold leading-tight">
                      ${monthlySavings.toLocaleString()}
                    </dd>
                    <dt className="text-[0.76rem] font-medium text-[#111111]/75 mt-1">
                      Saved every month
                    </dt>
                  </div>
                  <div>
                    <dd className="font-display text-2xl font-extrabold leading-tight">
                      {hoursBackPerYear.toLocaleString()}
                    </dd>
                    <dt className="text-[0.76rem] font-medium text-[#111111]/75 mt-1">
                      Hours back per year
                    </dt>
                  </div>
                  <div>
                    <dd className="font-display text-2xl font-extrabold leading-tight">
                      {rolesFreed}
                    </dd>
                    <dt className="text-[0.76rem] font-medium text-[#111111]/75 mt-1">
                      Full-time roles freed
                    </dt>
                  </div>
                </dl>
              </div>

              <div className="relative z-10">
                {onOpenBookCall ? (
                  <button
                    type="button"
                    onClick={onOpenBookCall}
                    className="btn-x btn-x--accent w-full justify-between"
                  >
                    <span>Get My Custom Plan</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                ) : (
                  <a href="/contact#book" className="btn-x btn-x--accent w-full justify-between">
                    <span>Get My Custom Plan</span>
                    <span className="btn-x__icon" aria-hidden="true">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
