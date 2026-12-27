import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Analytics } from '../../analytics/events';
import { NAVIGATION_REGISTRY, type NavSection } from '../../content/navigation';

export interface NavbarProps {
  readonly onMobileMenuToggle?: () => void;
  readonly isMobileMenuOpen?: boolean;
}

const NAVIGATION_ITEMS: readonly NavSection[] = NAVIGATION_REGISTRY;

export const Navbar: React.FC<NavbarProps> = ({
  onMobileMenuToggle,
  isMobileMenuOpen = false,
}) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setIsScrolled(window.scrollY > 12);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnter = (sectionId: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(sectionId);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleLinkClick = useCallback((navItem: string, destinationUrl: string) => {
    setActiveDropdown(null);
    Analytics.trackNavigationClick({
      navItem,
      destinationUrl,
      navigationSurface: 'desktop_header',
    });
  }, []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-30 w-full transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-border-light shadow-sm'
          : 'bg-white border-border-light'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo Anchor */}
          <div className="flex items-center gap-6">
            <a
              href="/"
              onClick={() => handleLinkClick('brand_home', '/')}
              className="group flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-brand-emerald/40 rounded-md p-1 -m-1"
              aria-label="AgentV Enterprise AI Verification Home"
            >
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-border-light bg-[#05080b] flex items-center justify-center shrink-0">
                <img src="/favicon.png" alt="AgentV" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-ink-primary tracking-tight leading-none">
                  Agent<span className="text-brand-emerald">V</span>
                </span>
                <span className="text-[11px] font-medium text-ink-muted mt-0.5 hidden sm:block">
                  Enterprise AI Verification
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Primary Navigation (5 Clean Menus) */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
            {NAVIGATION_ITEMS.map((section) => {
              const isOpen = activeDropdown === section.id;

              return (
                <div
                  key={section.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(section.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setActiveDropdown(isOpen ? null : section.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand-emerald/30 ${
                      isOpen
                        ? 'text-ink-primary bg-surface-subtle'
                        : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-muted'
                    }`}
                  >
                    <span>{section.label}</span>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-150 text-ink-muted ${
                        isOpen ? 'rotate-180 text-ink-primary' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Mega-Menu Dropdown Panel */}
                  {isOpen && section.children && (
                    <div
                      className={`absolute top-full mt-1.5 w-[380px] sm:w-[420px] rounded-xl bg-white border border-border-light p-2 shadow-xl z-50 ${
                        section.id === 'resources' || section.id === 'company'
                          ? 'right-0'
                          : 'left-0'
                      }`}
                    >
                      <div className="px-3.5 py-2 border-b border-border-light flex items-center justify-between text-xs font-medium text-ink-muted">
                        <span>{section.label}</span>
                        {section.description && (
                          <span className="text-[11px] text-ink-muted">{section.description}</span>
                        )}
                      </div>

                      <div className="p-1.5 space-y-0.5 mt-1">
                        {section.children.map((child) => (
                          <a
                            key={child.title}
                            href={child.href}
                            target={child.isExternal ? '_blank' : undefined}
                            rel={child.isExternal ? 'noopener noreferrer' : undefined}
                            onClick={() => handleLinkClick(`${section.id}_${child.title}`, child.href)}
                            className="group flex items-start justify-between gap-3 p-3 rounded-lg hover:bg-surface-muted transition-colors border border-transparent hover:border-border-light"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-ink-primary group-hover:text-brand-emerald transition-colors">
                                  {child.title}
                                </span>
                                {child.badge && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-surface-subtle text-ink-secondary border border-border-light">
                                    {child.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-ink-muted leading-relaxed mt-0.5">
                                {child.description}
                              </p>
                            </div>

                            <svg
                              className="w-4 h-4 text-ink-muted/50 group-hover:text-brand-emerald group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Action Center (Desktop CTAs) */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/trust-security"
              onClick={() => handleLinkClick('header_trust_center', '/trust-security')}
              className="px-3 py-2 rounded-lg text-sm font-medium text-ink-secondary hover:text-ink-primary hover:bg-surface-muted transition-colors"
            >
              Trust Center
            </a>

            <a
              href="/book-demo"
              onClick={() => {
                handleLinkClick('header_book_demo', '/book-demo');
                Analytics.trackDemoRequest({
                  ctaLocation: 'navbar',
                  personaTier: 'general_enterprise',
                });
              }}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-surface-navy text-white font-sans text-sm font-semibold hover:bg-surface-navy-overlay transition-colors shadow-sm"
            >
              <span>Book demo</span>
              <svg className="w-3.5 h-3.5 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="/book-demo"
              onClick={() => {
                Analytics.trackDemoRequest({
                  ctaLocation: 'navbar',
                  personaTier: 'general_enterprise',
                });
              }}
              className="px-3 py-1.5 rounded-lg bg-surface-navy text-white font-sans text-xs font-semibold"
            >
              Book demo
            </a>

            <button
              type="button"
              onClick={onMobileMenuToggle}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="p-2 rounded-lg text-ink-secondary hover:text-ink-primary hover:bg-surface-muted transition-colors focus:outline-none focus:ring-2 focus:ring-brand-emerald/40"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
