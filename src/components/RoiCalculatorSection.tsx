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

const AUTOMATION_FACTOR = 0.6; // Conservative 60% repetitive task reduction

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
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="mb-4">
            <span className="eyebrow eyebrow--center">ROI CALCULATOR</span>
          </div>
          <h2
            id="roi-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-bold tracking-[-0.025em] leading-[1.14] sm:leading-[1.14] lg:leading-[1.14] text-[var(--heading)] mb-4"
          >
            Calculate how much you could save
          </h2>
          <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
            Estimate the operational hours and labor cost returned to your team when repetitive enquiries, scheduling, and admin tasks are automated.
          </p>
        </div>

        {/* Outer Stone/Charcoal Wrapper */}
        <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--line)] p-3 sm:p-4 max-w-5xl mx-auto shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* LEFT WHITE / DARK CARD: Inputs */}
            <div className="lg:col-span-7 rounded-[20px] bg-[var(--card)] border border-[var(--line)] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Preset Pills */}
                <div className="flex flex-wrap items-center gap-2 mb-7" role="group" aria-label="Team size presets">
                  {PRESETS.map((preset) => {
                    const isSelected = activePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => selectPreset(preset)}
                        aria-pressed={isSelected}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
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

                {/* 3 Interactive Range Sliders */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <label htmlFor="roi-team-size" className="text-sm font-semibold text-[var(--heading)]">
                        Team size handling repetitive ops
                      </label>
                      <span className="font-mono text-sm font-bold text-[var(--heading)] whitespace-nowrap shrink-0">
                        {teamSize} people
                      </span>
                    </div>
                    <input
                      id="roi-team-size"
                      type="range"
                      min={1}
                      max={100}
                      value={teamSize}
                      onChange={(e) => {
                        setActivePreset('custom');
                        setTeamSize(Number(e.target.value));
                      }}
                      style={{ background: getTrackBackground(teamSize, 1, 100) }}
                      className="roi-slider"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <label htmlFor="roi-hours" className="text-sm font-semibold text-[var(--heading)]">
                        Repetitive hours per person / week
                      </label>
                      <span className="font-mono text-sm font-bold text-[var(--heading)] whitespace-nowrap shrink-0">
                        {hoursPerWeek} hrs
                      </span>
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
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <label htmlFor="roi-cost" className="text-sm font-semibold text-[var(--heading)]">
                        Average blended hourly cost
                      </label>
                      <span className="font-mono text-sm font-bold text-[var(--heading)] whitespace-nowrap shrink-0">
                        ${hourlyCost}/hr
                      </span>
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
                  </div>
                </div>
              </div>

              <p className="mt-7 pt-4 border-t border-[var(--line)] text-xs font-mono text-[var(--muted)]">
                Based on a conservative 60% automation recovery rate across inbound enquiries, scheduling, and workflow sync.
              </p>
            </div>

            {/* RIGHT ELECTRIC LIME CARD: Results */}
            <div className="lg:col-span-5 rounded-[20px] bg-[#D4FF3F] text-[#111111] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              {/* Giant Faint Watermark */}
              <div
                className="pointer-events-none select-none absolute -bottom-6 -right-3 font-display font-extrabold text-[110px] leading-none text-[#111111]/[0.07]"
                aria-hidden="true"
              >
                ROI
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#111111] text-[#D4FF3F] text-[11px] font-mono font-bold uppercase tracking-wider">
                    Estimated yearly savings
                  </span>
                  <span className="font-script text-xl font-bold text-[#111111] -rotate-3">
                    back in your pocket
                  </span>
                </div>

                <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111111] mb-5">
                  ${yearlySavings.toLocaleString()}
                </div>

                {/* Comparison Bar */}
                <div className="rounded-xl bg-white/60 border border-[#111111]/10 p-3.5 mb-5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-[#111111] mb-1.5">
                    <span>Manual baseline: ${annualManualCost.toLocaleString()}</span>
                    <span>-60% saved</span>
                  </div>
                  <div className="h-3 rounded-full bg-white overflow-hidden flex border border-[#111111]/15">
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

                {/* 3-Column Breakdown */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-dashed border-[#111111]/25 mb-6 text-left">
                  <div>
                    <div className="font-display text-lg font-extrabold">
                      ${monthlySavings.toLocaleString()}
                    </div>
                    <div className="text-[11px] font-medium text-[#111111]/75">
                      Saved / mo
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-extrabold">
                      {hoursBackPerYear.toLocaleString()}
                    </div>
                    <div className="text-[11px] font-medium text-[#111111]/75">
                      Hours / yr
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-lg font-extrabold">
                      {rolesFreed}
                    </div>
                    <div className="text-[11px] font-medium text-[#111111]/75">
                      FTE freed
                    </div>
                  </div>
                </div>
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
