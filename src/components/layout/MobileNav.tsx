import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Analytics } from '../../analytics/events';
import { NAVIGATION_REGISTRY, type NavSection } from '../../content/navigation';

export interface MobileNavProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly currentPath?: string;
}

const MOBILE_NAVIGATION_ITEMS: readonly NavSection[] = NAVIGATION_REGISTRY;

export const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  onClose,
  currentPath = '/',
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>('platform');
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      setTimeout(() => closeButtonRef.current?.focus(), 50);
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const toggleSection = useCallback((sectionId: string) => {
    setExpandedSection((prev) => (prev === sectionId ? null : sectionId));
  }, []);

  const handleLinkClick = useCallback(
    (navItem: string, destinationUrl: string) => {
      Analytics.trackNavigationClick({
        navItem,
        destinationUrl,
        navigationSurface: 'mobile_drawer',
      });
      onClose();
    },
    [onClose]
  );

  const handleDemoClick = useCallback(() => {
    Analytics.trackDemoRequest({
      ctaLocation: 'navbar',
      personaTier: 'general_enterprise',
    });
    handleLinkClick('mobile_drawer_book_demo', '/book-demo');
  }, [handleLinkClick]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enterprise Navigation Menu"
      className="fixed inset-0 z-50 lg:hidden overflow-hidden"
    >
      <div
        className="fixed inset-0 bg-surface-navy/60 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 max-w-full w-full sm:w-[400px] bg-white border-l border-border-light shadow-2xl flex flex-col z-10"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border-light bg-white">
          <a
            href="/"
            onClick={() => handleLinkClick('brand_home', '/')}
            className="flex items-center gap-2.5 focus:outline-none"
            aria-label="AgentV Enterprise AI Verification Home"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-border-light bg-[#05080b] flex items-center justify-center shrink-0">
              <img src="/favicon.png" alt="AgentV" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base text-ink-primary tracking-tight">
                Agent<span className="text-brand-emerald">V</span>
              </span>
              <span className="text-[11px] font-medium text-ink-muted -mt-0.5">
                Enterprise AI Verification
              </span>
            </div>
          </a>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 -mr-2 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-muted transition-colors focus:outline-none"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4 bg-surface-muted border-b border-border-light flex items-center gap-2.5">
          <a
            href="/book-demo"
            onClick={handleDemoClick}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-surface-navy text-white font-sans text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
          >
            <span>Request enterprise demo</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>

          <a
            href="/trust-security"
            onClick={() => handleLinkClick('mobile_trust_center', '/trust-security')}
            className="inline-flex items-center justify-center px-3 py-2.5 rounded-lg border border-border-light bg-white text-ink-secondary hover:text-ink-primary text-xs font-medium transition-colors"
          >
            Trust Center
          </a>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 divide-y divide-border-light">
          {MOBILE_NAVIGATION_ITEMS.map((section) => {
            const isExpanded = expandedSection === section.id;

            return (
              <div key={section.id} className="py-2.5">
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={isExpanded}
                  className="w-full flex items-center justify-between py-2 text-left focus:outline-none rounded-lg p-1"
                >
                  <div className="flex flex-col">
                    <span
                      className={`text-sm font-semibold tracking-tight transition-colors ${
                        isExpanded ? 'text-brand-emerald' : 'text-ink-primary'
                      }`}
                    >
                      {section.label}
                    </span>
                    {section.description && (
                      <span className="text-xs text-ink-muted">
                        {section.description}
                      </span>
                    )}
                  </div>

                  <svg
                    className={`w-4 h-4 text-ink-muted transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-brand-emerald' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isExpanded && section.children && (
                  <div className="mt-2 space-y-1 pl-2 border-l-2 border-border-light">
                    {section.children.map((child) => {
                      const isChildActive = currentPath === child.href;

                      return (
                        <a
                          key={child.title}
                          href={child.href}
                          target={child.isExternal ? '_blank' : undefined}
                          rel={child.isExternal ? 'noopener noreferrer' : undefined}
                          onClick={() =>
                            handleLinkClick(
                              `mobile_${section.id}_${child.title}`,
                              child.href
                            )
                          }
                          className={`group block p-2.5 rounded-lg transition-colors ${
                            isChildActive
                              ? 'bg-surface-subtle border border-border-light'
                              : 'hover:bg-surface-muted border border-transparent'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-ink-primary group-hover:text-brand-emerald transition-colors">
                              {child.title}
                            </span>
                            {child.badge && (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-surface-subtle text-ink-secondary border border-border-light">
                                {child.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-ink-muted leading-relaxed mt-0.5 line-clamp-2">
                            {child.description}
                          </p>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-border-light bg-surface-muted space-y-1.5 text-xs font-mono text-ink-muted">
          <div className="flex items-center justify-between">
            <span className="text-ink-primary font-semibold">Tamper-Proof Evidence</span>
            <span>Post-Quantum Ready</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span>EU AI Pact Signatory</span>
            <span>Futurium Apply AI Alliance</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
