import React, { useState, useEffect, useCallback } from 'react';

interface DemoRequestParams {
  readonly ctaLocation: 'hero_primary' | 'navbar' | 'mobile_dock' | 'footer' | 'sticky_banner' | 'dedicated_page';
  readonly personaTier: 'executive_c_suite' | 'vp_platform_eng' | 'risk_compliance' | 'developer_evaluator' | 'general_enterprise';
}

interface CollateralDownloadParams {
  readonly assetId: string;
  readonly assetType: 'pdf_brief' | 'architecture_guide' | 'compliance_matrix' | 'forensic_sample';
  readonly assetTitle: string;
  readonly downloadLocation: string;
}

const Analytics = {
  trackDemoRequest: (params: DemoRequestParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'enterprise_demo_requested', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'enterprise_demo_requested', payload: params },
        })
      );
    }
  },
  trackCollateralDownload: (params: CollateralDownloadParams): void => {
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', 'collateral_downloaded', params);
      }
      window.dispatchEvent(
        new CustomEvent('agentv:telemetry', {
          detail: { eventName: 'collateral_downloaded', payload: params },
        })
      );
    }
  },
};

export interface MobileConversionDockProps {
  readonly scrollThreshold?: number;
}

export const MobileConversionDock: React.FC<MobileConversionDockProps> = ({
  scrollThreshold = 350,
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsVisible(window.scrollY > scrollThreshold);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollThreshold]);

  const handleDemoClick = useCallback(() => {
    Analytics.trackDemoRequest({
      ctaLocation: 'mobile_dock',
      personaTier: 'general_enterprise',
    });
  }, []);

  const handleCollateralClick = useCallback(() => {
    Analytics.trackCollateralDownload({
      assetId: 'architecture_brief_mobile_dock',
      assetType: 'pdf_brief',
      assetTitle: 'Enterprise Architecture Brief: Independent Verification Infrastructure',
      downloadLocation: 'mobile_sticky_dock',
    });
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Mobile conversion dock"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 border-t border-border-light px-3.5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-lg backdrop-blur-md"
    >
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-[11px] font-mono text-brand-emerald font-semibold uppercase tracking-wider truncate">
            Release Assurance
          </span>
          <span className="text-xs font-semibold text-ink-primary truncate font-sans">
            Verify before you deploy
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/documents/enterprise-agentic-ai-stack-architecture-executive-deck.pdf"
            download="agentv-enterprise-architecture-deck.pdf"
            onClick={handleCollateralClick}
            className="inline-flex items-center justify-center px-3 py-2 rounded-lg border border-border-light bg-surface-muted text-ink-secondary hover:text-ink-primary text-xs font-medium transition-colors"
            aria-label="Download executive architecture brief"
          >
            Brief
          </a>

          <a
            href="/book-demo"
            onClick={handleDemoClick}
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg bg-surface-navy text-white text-xs font-semibold hover:bg-surface-navy-overlay transition-colors"
            aria-label="Request enterprise demo"
          >
            <span>Book demo</span>
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
};

export default MobileConversionDock;
