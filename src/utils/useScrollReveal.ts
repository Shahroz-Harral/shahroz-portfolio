import { useEffect } from 'react';

/**
 * Automara-style scroll blur reveal observer:
 * Elements with `.reveal` start blurred & translated (opacity: 0, filter: blur(8px),
 * translateY(40px) scale(0.98)) and smoothly transition to crisp focus (`.is-visible`)
 * as they enter the viewport. Also automatically animates major below-the-fold sections
 * across Home, Services, Blog, and Contact that don't contain sticky descendents.
 */
export function useScrollReveal(depKey?: string | null) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const autoTargets = Array.from(
      document.querySelectorAll<HTMLElement>('main > section:not(:first-child)')
    );
    autoTargets.forEach((sec) => {
      if (
        !sec.classList.contains('reveal') &&
        !sec.querySelector('[class*="sticky"]')
      ) {
        sec.classList.add('reveal');
      }
    });

    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (targets.length === 0) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    // Trigger elements already visible above the fold on initial frame so SVG scribbles & bars animate cleanly
    const rafId = window.requestAnimationFrame(() => {
      const vh = window.innerHeight || 900;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.92 && rect.bottom > 0) {
          el.classList.add('is-visible');
        }
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [depKey]);
}
