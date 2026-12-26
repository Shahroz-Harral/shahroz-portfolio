import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import sunIcon from '../../../assets/sun.svg';
import moonIcon from '../../../assets/moon.svg';
import metricdevsLogo from '../../../assets/metricdevs-logo.webp';
import { SERVICES_LIST } from '../../data/servicesData';
import { ServiceGlyph } from '../ServicesPage/ServicesSharedPieces';

export type ActivePage = 'home' | 'services' | 'blog' | 'contact';

interface SiteHeaderProps {
  activePage: ActivePage;
  onOpenBookCall: () => void;
  onOpenAria?: () => void;
}

const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '/services', pageMatch: 'services' as const },
  { id: 'demo', label: 'Live Demo', href: '/#demo', pageMatch: null },
  { id: 'why', label: 'Why Us', href: '/#why', pageMatch: null },
  { id: 'roi', label: 'ROI', href: '/#roi', pageMatch: null },
  { id: 'blog', label: 'Blog', href: '/blog', pageMatch: 'blog' as const },
  { id: 'contact', label: 'Contact', href: '/contact', pageMatch: 'contact' as const },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activePage,
  onOpenBookCall,
  onOpenAria,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesMenuOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggleTheme = () => {
    const nextDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    setIsDark(nextDark);
  };

  return (
    <header
      id="primary-header"
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--glass)] backdrop-blur-lg border-b border-[var(--line)] shadow-[0_8px_30px_-18px_rgba(0,0,0,0.16)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-[84px] flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Logo */}
        <a
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4FF3F] rounded-xl shrink-0"
        >
          <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#D4FF3F] border border-[#111111]/10 flex items-center justify-center shadow-2xs transition-transform duration-300 group-hover:scale-105 overflow-hidden p-1.5">
            <img
              src={metricdevsLogo}
              alt="MetricDevs Logo"
              width={160}
              height={68}
              className="w-full h-full object-contain"
            />
          </span>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-[15px] sm:text-lg leading-none text-[var(--heading)] whitespace-nowrap">
              MetricDevs
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono tracking-[0.16em] uppercase text-[var(--muted)] mt-1 whitespace-nowrap">
              AI AUTOMATION
            </span>
          </div>
        </a>

        {/* Center Frosted Pill Nav (Desktop) */}
        <nav
          id="nav-links"
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 bg-[var(--glass)] backdrop-blur-md border border-[var(--line)] rounded-full p-1.5 shadow-[0_8px_28px_-14px_rgba(0,0,0,0.12)]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.pageMatch === activePage;
            if (item.id === 'services') {
              return (
                <div
                  key={item.id}
                  ref={servicesDropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <div className="flex items-center">
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative pl-3.5 pr-1.5 py-1.5 rounded-l-full text-[13px] transition-all inline-flex items-center gap-1 ${
                        isActive
                          ? 'font-semibold text-[var(--heading)] bg-[var(--card-2)]'
                          : 'font-medium text-[var(--text)] hover:text-[var(--heading)] hover:bg-[var(--card-2)]/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-[var(--hl-text)] align-middle"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                    <button
                      type="button"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                      aria-expanded={servicesMenuOpen}
                      aria-label="Toggle services submenu"
                      className={`pr-2.5 pl-1 py-1.5 rounded-r-full text-[13px] transition-all cursor-pointer ${
                        isActive
                          ? 'text-[var(--heading)] bg-[var(--card-2)]'
                          : 'text-[var(--text)] hover:text-[var(--heading)] hover:bg-[var(--card-2)]/60'
                      }`}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesMenuOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {servicesMenuOpen && (
                    <div className="absolute left-0 top-full pt-2 z-50">
                      <div className="w-[540px] rounded-[22px] bg-[var(--card)] border border-[var(--line-strong)] shadow-[var(--shadow-card)] p-3">
                        <div className="grid grid-cols-2 gap-1.5">
                          {SERVICES_LIST.map((svc) => (
                            <a
                              key={svc.slug}
                              href={`/services/${svc.slug}`}
                              onClick={() => setServicesMenuOpen(false)}
                              className="group flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[var(--surface)] transition-colors"
                            >
                              <span className="w-8 h-8 rounded-lg bg-[var(--surface)] group-hover:bg-[#D4FF3F] text-[var(--heading)] group-hover:text-[#111111] border border-[var(--line)] flex items-center justify-center shrink-0 transition-colors">
                                <ServiceGlyph iconKey={svc.iconKey} className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-[var(--heading)] leading-tight">
                                  {svc.name}
                                </div>
                                <div className="text-[11px] text-[var(--muted)] truncate mt-0.5">
                                  {svc.navTag}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>
                        <div className="mt-2 pt-2 border-t border-[var(--line)] flex items-center justify-between px-2">
                          <span className="text-[11px] font-mono text-[var(--muted)]">
                            9 AI automation services
                          </span>
                          <a
                            href="/services"
                            onClick={() => setServicesMenuOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--hl-text)] hover:underline"
                          >
                            <span>View All Services</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-[13px] transition-all ${
                  isActive
                    ? 'font-semibold text-[var(--heading)] bg-[var(--card-2)]'
                    : 'font-medium text-[var(--text)] hover:text-[var(--heading)] hover:bg-[var(--card-2)]/60'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[var(--hl-text)] align-middle"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Group */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Theme Mode Toggle */}
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[var(--card)] border border-[var(--line-strong)] shadow-2xs hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          >
            {isDark ? (
              <img
                src={sunIcon}
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px] transition-transform duration-300 group-hover:rotate-45"
              />
            ) : (
              <img
                src={moonIcon}
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px] transition-transform duration-300 group-hover:-rotate-12"
              />
            )}
          </button>

          {/* Ask MetrikAI Advisor Button */}
          {onOpenAria && (
            <button
              type="button"
              onClick={onOpenAria}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[var(--heading)] bg-[var(--card)] border border-[var(--line-strong)] rounded-full hover:bg-[var(--card-2)] transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4FF3F] border border-[#111111]/40" aria-hidden="true" />
              <span>Ask MetrikAI</span>
            </button>
          )}

          {/* Primary Pill CTA (.btn-x--accent) */}
          <button
            type="button"
            onClick={onOpenBookCall}
            className="btn-x btn-x--accent !py-1 !pl-3 !pr-1 !gap-2 sm:!py-1.5 sm:!pl-5 sm:!pr-1.5 sm:!gap-2.5 text-xs sm:text-[13.5px]"
          >
            <span className="whitespace-nowrap sm:hidden">Book Call</span>
            <span className="whitespace-nowrap hidden sm:inline">Book a Free Call</span>
            <span className="btn-x__icon !w-7 !h-7 sm:!w-9 sm:!h-9" aria-hidden="true">
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full bg-[var(--card)] border border-[var(--line-strong)] text-[var(--heading)] cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Nav Tray */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[var(--line)] bg-[var(--card)]/95 backdrop-blur-xl px-6 py-4 shadow-xl space-y-3"
        >
          <div className="flex flex-col gap-2 font-medium text-sm text-[var(--heading)]">
            {NAV_LINKS.map((item) => {
              const isActive = item.pageMatch === activePage;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 flex items-center justify-between ${
                    isActive ? 'font-bold text-[var(--hl-text)]' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#D4FF3F]" aria-hidden="true" />}
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[var(--line)] flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="flex-1 py-2 text-xs font-semibold text-[var(--heading)] bg-[var(--card-2)] border border-[var(--line)] rounded-full flex items-center justify-center gap-2 cursor-pointer"
            >
              <img src={isDark ? sunIcon : moonIcon} alt="" width={16} height={16} className="w-4 h-4" />
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            {onOpenAria && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAria();
                }}
                className="flex-1 py-2 text-xs font-semibold text-[#111111] bg-[#D4FF3F] rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Ask MetrikAI
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
