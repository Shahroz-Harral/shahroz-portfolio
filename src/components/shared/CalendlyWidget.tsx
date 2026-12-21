import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Mail, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface CalendlyWidgetProps {
  active?: boolean;
  minHeight?: number;
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

let calendlyScriptPromise: Promise<void> | null = null;

function buildCalendlyEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    parsed.searchParams.set('hide_gdpr_banner', '1');
    return parsed.toString();
  } catch {
    return null;
  }
}

function loadCalendlyScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.Calendly) return Promise.resolve();
  if (calendlyScriptPromise) return calendlyScriptPromise;

  calendlyScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      calendlyScriptPromise = null;
      reject(new Error('Failed to load Calendly widget'));
    };
    document.body.appendChild(script);
  });

  return calendlyScriptPromise;
}

/**
 * Lazy-loaded inline Calendly scheduling embed with graceful unconfigured/offline fallback.
 */
export const CalendlyWidget: React.FC<CalendlyWidgetProps> = ({
  active = true,
  minHeight = 640,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const embedUrl = SITE_CONFIG.calendlyUrl
    ? buildCalendlyEmbedUrl(SITE_CONFIG.calendlyUrl)
    : null;
  const hasCalendlyUrl = Boolean(embedUrl);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error' | 'unconfigured'>(
    hasCalendlyUrl ? 'idle' : 'unconfigured'
  );

  useEffect(() => {
    if (!embedUrl) {
      setStatus('unconfigured');
      return;
    }
    if (!active || !containerRef.current) return;

    let cancelled = false;
    setStatus('loading');

    loadCalendlyScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.Calendly) return;
        containerRef.current.innerHTML = '';
        window.Calendly.initInlineWidget({
          url: embedUrl,
          parentElement: containerRef.current,
        });
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [active, embedUrl]);

  if (status === 'unconfigured') {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-10 text-center space-y-5 min-h-[340px]">
        <div className="w-12 h-12 rounded-2xl bg-[#D4FF3F] text-[#111111] flex items-center justify-center">
          <Calendar className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="max-w-md space-y-2">
          <h3 className="font-display text-lg font-bold text-[var(--heading)]">
            Request a 30-Minute Discovery Call
          </h3>
          <p className="text-sm text-[var(--text)] leading-relaxed">
            Direct calendar slots are currently being connected. Email us with your preferred time slots and our team will send a calendar invite right away.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=AI%20Strategy%20Call%20Booking&body=Hi%20MetricDevs%20Team%2C%0A%0AI'd%20like%20to%20schedule%20a%2030-minute%20discovery%20call.%20Here%20are%20a%20few%20times%20that%20work%20for%20me%3A%0A-%20`}
            className="btn-x btn-x--accent !py-1.5 !pl-4 !pr-1.5 !gap-2 text-xs"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email {SITE_CONFIG.email}</span>
            <span className="btn-x__icon !w-7 !h-7" aria-hidden="true">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold text-[var(--heading)] hover:border-[var(--heading)] transition-colors"
          >
            <span>Use Project Form</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full">
      {status === 'loading' && (
        <div
          className="flex flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center"
          style={{ minHeight: `${minHeight}px` }}
        >
          <div className="w-8 h-8 rounded-full border-2 border-[var(--hl-text)] border-t-transparent animate-spin mb-3" />
          <p className="text-sm font-medium text-[var(--heading)]">
            Loading scheduling calendar…
          </p>
          <p className="text-xs text-[var(--muted)] mt-1">
            Or email{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[var(--hl-text)]">
              {SITE_CONFIG.email}
            </a>
          </p>
        </div>
      )}

      {status === 'error' && (
        <div
          className="flex flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center space-y-4"
          style={{ minHeight: '280px' }}
        >
          <p className="text-sm font-semibold text-[var(--heading)]">
            Calendar embed was blocked or could not be loaded.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-white dark:text-[#111111] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Open Calendly in New Tab ↗
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Strategy%20Call%20Request`}
              className="px-5 py-2.5 rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-xs font-semibold text-[var(--heading)]"
            >
              Email {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      )}

      <div
        ref={containerRef}
        className={status === 'error' ? 'hidden' : 'w-full rounded-2xl overflow-hidden bg-white'}
        style={{ minWidth: '280px', height: status === 'ready' ? `${minHeight}px` : '0px' }}
      />
    </div>
  );
};
