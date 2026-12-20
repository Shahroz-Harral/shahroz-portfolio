import React from 'react';
import ReactDOM from 'react-dom/client';
import Lenis from 'lenis';
import '../index.css';
import { HomePage } from '../components/HomePage';

// Initialize Lenis smooth scroll only if user does not prefer reduced motion
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  let rafId = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };
  rafId = window.requestAnimationFrame(raf);

  window.addEventListener(
    'pagehide',
    () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    },
    { once: true }
  );
}

const mountPoint = document.getElementById('home-page-mount');
if (mountPoint) {
  ReactDOM.createRoot(mountPoint).render(
    <React.StrictMode>
      <HomePage />
    </React.StrictMode>
  );
}
