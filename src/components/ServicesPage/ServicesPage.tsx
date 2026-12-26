import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { MessageSquare } from 'lucide-react';
import { SiteHeader } from '../shared/SiteHeader';
import { SiteFooter } from '../shared/SiteFooter';
import { ServicesMainView } from './ServicesMainView';
import { ServiceDetailView } from './ServiceDetailView';
import {
  SERVICES_LIST,
  getServiceBySlug,
  type ServiceDefinition,
} from '../../data/servicesData';
import { SITE_CONFIG } from '../../config/site';
import { useScrollReveal } from '../../utils/useScrollReveal';

const CalendlyModal = lazy(() =>
  import('../shared/CalendlyModal').then((m) => ({ default: m.CalendlyModal }))
);
const AriaDrawer = lazy(() =>
  import('../shared/AriaDrawer').then((m) => ({ default: m.AriaDrawer }))
);

function extractServiceSlugFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/services\/([^/]+)$/);
  if (match && match[1] && match[1] !== 'index.html') {
    return decodeURIComponent(match[1]);
  }
  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('service');
  return querySlug ? querySlug.trim() : null;
}

function buildServiceJsonLd(service: ServiceDefinition | null): string {
  if (!service) {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          serviceType: 'AI Automation & Custom Software Engineering',
          provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.brandName,
            url: SITE_CONFIG.baseUrl,
            email: SITE_CONFIG.email,
          },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'MetricDevs AI & Automation Services',
            itemListElement: SERVICES_LIST.map((s) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: s.name,
                url: `${SITE_CONFIG.baseUrl}/services/${s.slug}`,
              },
            })),
          },
        },
      ],
    });
  }

  const url = `${SITE_CONFIG.baseUrl}/services/${service.slug}`;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.name,
        description: service.metaDescription,
        url,
        areaServed: 'Worldwide',
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.baseUrl,
          email: SITE_CONFIG.email,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.baseUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${SITE_CONFIG.baseUrl}/services`,
          },
          { '@type': 'ListItem', position: 3, name: service.name, item: url },
        ],
      },
    ],
  });
}

function updateServicesHead(activeService: ServiceDefinition | null) {
  if (typeof document === 'undefined') return;
  const title = activeService
    ? activeService.seoTitle
    : 'AI Services & Business Automation | MetricDevs.com';
  const description = activeService
    ? activeService.metaDescription
    : 'Nine specialized AI services—custom AI agents, workflow automation, chatbots, voice receptionists, CRM automation, marketing, document processing, analytics, and custom dev.';
  const canonicalUrl = activeService
    ? `${SITE_CONFIG.baseUrl}/services/${activeService.slug}`
    : `${SITE_CONFIG.baseUrl}/services`;

  document.title = title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', description);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

  const existingLd = document.getElementById('dynamic-services-jsonld');
  if (existingLd) existingLd.remove();

  const script = document.createElement('script');
  script.id = 'dynamic-services-jsonld';
  script.type = 'application/ld+json';
  script.textContent = buildServiceJsonLd(activeService);
  document.head.appendChild(script);
}

export const ServicesPage: React.FC = () => {
  const [ariaOpen, setAriaOpen] = useState(false);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    extractServiceSlugFromLocation()
  );

  const activeService = useMemo(
    () => (activeSlug ? getServiceBySlug(activeSlug) ?? null : null),
    [activeSlug]
  );

  useScrollReveal(activeSlug ?? 'index');

  useEffect(() => {
    const onPopState = () => {
      setActiveSlug(extractServiceSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    updateServicesHead(activeService);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeService]);

  const navigateTo = (slug: string | null, e?: React.MouseEvent) => {
    if (
      e &&
      (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    ) {
      return;
    }
    e?.preventDefault();
    const targetPath = slug ? `/services/${slug}` : '/services';
    window.history.pushState({}, '', targetPath);
    setActiveSlug(slug);
  };

  return (
    <div className="bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[#D4FF3F] selection:text-[#111111] relative overflow-x-clip min-h-screen flex flex-col justify-between transition-colors duration-200">
      <div className="site-scroll-progress" aria-hidden="true" />

      <SiteHeader
        activePage="services"
        onOpenBookCall={() => setCalendlyOpen(true)}
        onOpenAria={() => setAriaOpen(true)}
      />

      <main className="relative z-10 flex-1">
        {activeService ? (
          <ServiceDetailView
            service={activeService}
            onSelectService={navigateTo}
            onOpenBookCall={() => setCalendlyOpen(true)}
          />
        ) : (
          <ServicesMainView
            onSelectService={navigateTo}
            onOpenBookCall={() => setCalendlyOpen(true)}
          />
        )}
      </main>

      <SiteFooter onOpenBookCall={() => setCalendlyOpen(true)} />

      {/* Floating MetrikAI Advisor Trigger */}
      <aside className="fixed bottom-6 right-6 z-40" id="floating-aria">
        <button
          type="button"
          onClick={() => setAriaOpen(true)}
          aria-label="Open MetrikAI Architecture Advisor"
          className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#111111] dark:bg-[#D4FF3F] text-[#D4FF3F] dark:text-[#111111] shadow-xl hover:scale-105 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4FF3F]/60 cursor-pointer"
        >
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-[#111111] text-white text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg border border-white/10">
            Ask MetrikAI Advisor
          </span>
        </button>
      </aside>

      {calendlyOpen && (
        <Suspense fallback={null}>
          <CalendlyModal
            isOpen={calendlyOpen}
            onClose={() => setCalendlyOpen(false)}
          />
        </Suspense>
      )}

      {ariaOpen && (
        <Suspense fallback={null}>
          <AriaDrawer
            isOpen={ariaOpen}
            onClose={() => setAriaOpen(false)}
            onOpenBookCall={() => setCalendlyOpen(true)}
          />
        </Suspense>
      )}
    </div>
  );
};
