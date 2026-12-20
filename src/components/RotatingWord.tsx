import React, { useState, useEffect, useCallback } from 'react';

interface RotatingWordProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Lightweight CSS-driven vapor/blur word rotator replacing Three.js VaporType.
 * Zero WebGL overhead, zero layout shift, pause-on-hover, click-to-advance,
 * and respects prefers-reduced-motion.
 */
export const RotatingWord: React.FC<RotatingWordProps> = ({
  words,
  intervalMs = 3200,
  className = '',
}) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const advance = useCallback(() => {
    setIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    if (reducedMotion || paused || words.length <= 1) return;
    const id = window.setInterval(advance, intervalMs);
    return () => window.clearInterval(id);
  }, [advance, intervalMs, paused, reducedMotion, words.length]);

  if (words.length === 0) return null;

  return (
    <span
      className={`inline-grid align-baseline cursor-pointer select-none ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={advance}
      title="Click to cycle"
    >
      <span className="sr-only">{words[0]}</span>
      {words.map((word, i) => {
        const isActive = i === index;
        return (
          <span
            key={word}
            aria-hidden="true"
            className={`col-start-1 row-start-1 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? 'opacity-100 translate-y-0 blur-0'
                : 'opacity-0 translate-y-2.5 blur-[6px] pointer-events-none'
            }`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};
