import React, { useState, useEffect } from 'react';
import sunIcon from '../../../assets/sun.svg';
import moonIcon from '../../../assets/moon.svg';
import metricdevsLogo from '../../../assets/metricdevs-logo.png';

export type ActivePage = 'home' | 'services' | 'blog' | 'contact';

interface SiteHeaderProps {
  activePage: ActivePage;
  onOpenBookCall: () => void;
  onOpenAria?: () => void;
}

const NAV_LINKS = [
  { id: 'why-it-works', label: 'Why It Works', href: '/#why-it-works', pageMatch: null },
  { id: 'services', label: 'Services', href: '/services', pageMatch: 'services' as const },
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
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
          ? 'bg-white/95 dark:bg-[#0A0E0C]/95 backdrop-blur-md shadow-xs border-b border-black/[0.06] dark:border-white/[0.08]'
          : 'bg-white/85 dark:bg-[#0A0E0C]/85 backdrop-blur-md border-b border-black/[0.04] dark:border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        {/* Brand & Tagline */}
        <a href="/" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg shrink-0">
          <img
            src={metricdevsLogo}
            alt="MetricDevs Logo"
            width={75}
            height={32}
            className="h-7 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="h-7 w-px bg-[#0B2341]/20 dark:bg-white/20 hidden sm:block" />
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-sm sm:text-base leading-tight text-[#0B2341] dark:text-white transition-colors whitespace-nowrap">
              Metric<span className="text-[#047857] dark:text-[#26D07C]">Devs</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 text-[9px] font-mono tracking-[0.14em] uppercase text-[#60645E] dark:text-[#9BA3A0] whitespace-nowrap">
              BUILD <span className="text-[#047857] dark:text-[#26D07C]">•</span> AUTOMATE{' '}
              <span className="text-[#047857] dark:text-[#26D07C]">•</span> SCALE
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          id="nav-links"
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 bg-[#F4F5F2] dark:bg-[#141A16] border border-black/[0.06] dark:border-white/10 rounded-full p-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.pageMatch === activePage;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-[13px] transition-all ${
                  isActive
                    ? 'font-semibold text-[#111916] dark:text-white bg-white dark:bg-[#1F2923] shadow-2xs'
                    : 'font-medium text-gray-700 dark:text-[#A3ABA8] hover:text-gray-950 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Pill Group */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Mode Toggle */}
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white dark:bg-[#141B17] border border-black/[0.08] dark:border-white/15 shadow-sm hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer"
          >
            {isDark ? (
              <img
                src={sunIcon}
                alt=""
                width={20}
                height={20}
                className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45"
              />
            ) : (
              <img
                src={moonIcon}
                alt=""
                width={20}
                height={20}
                className="w-5 h-5 transition-transform duration-300 group-hover:-rotate-12"
              />
            )}
          </button>

          {/* Ask Aria Advisor Button */}
          {onOpenAria && (
            <button
              type="button"
              onClick={onOpenAria}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#111916] dark:text-[#E2E8F0] bg-white dark:bg-[#141A16] border border-black/[0.1] dark:border-white/15 rounded-full shadow-2xs hover:border-emerald-600/50 dark:hover:border-emerald-400/50 transition-all cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Ask Aria</span>
            </button>
          )}

          {/* Book a Call CTA (Opens Calendly Modal) */}
          <button
            type="button"
            onClick={onOpenBookCall}
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 sm:px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold tracking-wide text-white dark:text-[#0A0E0C] bg-[#111916] dark:bg-[#10B981] dark:font-bold rounded-full shadow-xs hover:bg-emerald-950 dark:hover:bg-[#34D399] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0"
          >
            <span>Book a Call</span>
            <span className="text-xs" aria-hidden="true">→</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white dark:bg-[#141A16] border border-black/[0.08] dark:border-white/10 text-[#111916] dark:text-white cursor-pointer"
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
          className="lg:hidden border-t border-black/[0.06] dark:border-white/10 bg-white/95 dark:bg-[#0E1411]/95 backdrop-blur-xl px-6 py-4 shadow-xl space-y-3"
        >
          <div className="flex flex-col gap-2 font-medium text-sm text-[#111916] dark:text-[#F3F5F4]">
            {NAV_LINKS.map((item) => {
              const isActive = item.pageMatch === activePage;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1.5 flex items-center justify-between ${
                    isActive ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />}
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-black/[0.06] dark:border-white/10 flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="flex-1 py-2 text-xs font-semibold text-[#111916] dark:text-[#F3F5F4] bg-[#F4F5F2] dark:bg-[#141A16] border border-black/[0.08] dark:border-white/10 rounded-full flex items-center justify-center gap-2 transition-all cursor-pointer"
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
                className="flex-1 py-2 text-xs font-semibold text-emerald-800 dark:text-[#6EE7B7] bg-[#ECFDF5] dark:bg-emerald-950/40 border border-emerald-500/30 rounded-full flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Ask Aria
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
