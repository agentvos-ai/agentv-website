import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Analytics } from '../../analytics/events';

interface BannerMessage {
  readonly id: string;
  readonly badge: string;
  readonly message: string;
  readonly actionLabel: string;
  readonly href: string;
}

const COOKIE_DISMISSED_KEY = 'agentv_banner_dismissed_v1';
const DISMISSAL_DURATION_DAYS = 30;

const ROUTE_BANNER_MAP: Record<string, BannerMessage> = {
  '/industries/healthcare': {
    id: 'banner_healthcare_cms',
    badge: 'Healthcare',
    message: 'Pre-deployment verification for FHIR prior-authorization workflows ahead of Jan 1, 2027.',
    actionLabel: 'View briefing',
    href: '/industries/healthcare',
  },
  '/industries/insurance': {
    id: 'banner_insurance_naic',
    badge: 'Insurance',
    message: 'Aligning underwriting and claims release gates with NAIC Model Bulletin (Dec. 2023) governance expectations.',
    actionLabel: 'Inspect controls',
    href: '/industries/insurance',
  },
  '/industries/financial-services': {
    id: 'banner_finserv_finra',
    badge: 'Banking',
    message: 'Supervisory recordkeeping and transaction integrity trails under FINRA 3110/4511.',
    actionLabel: 'Read guide',
    href: '/industries/financial-services',
  },
  '/industries/telecom': {
    id: 'banner_telecom_ops',
    badge: 'Telecom',
    message: 'Pre-deployment verification for service provisioning, billing adjustments, and TCPA controls.',
    actionLabel: 'Explore telecom',
    href: '/industries/telecom',
  },
  '/industries/critical-infrastructure': {
    id: 'banner_infra_nerc',
    badge: 'Infrastructure',
    message: 'Configuration-change verification supporting NERC CIP-010-4 operational controls.',
    actionLabel: 'Explore architecture',
    href: '/industries/critical-infrastructure',
  },
  '/industries/public-sector': {
    id: 'banner_public_sector',
    badge: 'Public Sector',
    message: 'Pre-deployment verification for resident casework, benefits eligibility, permitting, and FOIA/FOI privacy controls.',
    actionLabel: 'Explore public sector',
    href: '/industries/public-sector',
  },
  '/platform': {
    id: 'banner_platform_packaging',
    badge: 'Control Plane',
    message: 'Open-source AgentV Runtime paired with the Enterprise Control Plane for release assurance.',
    actionLabel: 'Compare editions',
    href: '/platform#packaging',
  },
};

const DEFAULT_GLOBAL_BANNER: BannerMessage = {
  id: 'banner_global_assurance',
  badge: '2027 Guide',
  message: 'Enterprise AI Release Assurance: verify what an agent actually accomplished before production.',
  actionLabel: 'Read the buyer guide',
  href: '/resources',
};

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  try {
    const escaped = name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escaped}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

function writeDismissalCookie(name: string, days: number): void {
  if (typeof document === 'undefined') return;
  try {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=true; expires=${expires}; path=/; SameSite=Lax; Secure`;
  } catch {
    // Ignore cookie write failures
  }
}

export const ThinStrip: React.FC = () => {
  const [isDismissed, setIsDismissed] = useState<boolean>(() => readCookie(COOKIE_DISMISSED_KEY) === 'true');
  const [currentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : ''
  );

  const activeBanner = useMemo<BannerMessage>(() => {
    if (!currentPath) return DEFAULT_GLOBAL_BANNER;
    if (ROUTE_BANNER_MAP[currentPath]) return ROUTE_BANNER_MAP[currentPath];
    const matchingKey = Object.keys(ROUTE_BANNER_MAP).find((routePrefix) =>
      currentPath.startsWith(routePrefix)
    );
    return matchingKey ? ROUTE_BANNER_MAP[matchingKey] : DEFAULT_GLOBAL_BANNER;
  }, [currentPath]);

  useEffect(() => {
    if (!isDismissed && activeBanner) {
      Analytics.trackBannerInteraction({
        action: 'impression',
        bannerId: activeBanner.id,
        routeKey: currentPath || '/',
        headlineExcerpt: activeBanner.message,
      });
    }
  }, [isDismissed, activeBanner, currentPath]);

  const handleBannerClick = useCallback(() => {
    if (activeBanner) {
      Analytics.trackBannerInteraction({
        action: 'click',
        bannerId: activeBanner.id,
        routeKey: currentPath || '/',
        headlineExcerpt: activeBanner.message,
      });
    }
  }, [activeBanner, currentPath]);

  const handleDismiss = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDismissed(true);
      writeDismissalCookie(COOKIE_DISMISSED_KEY, DISMISSAL_DURATION_DAYS);
      if (activeBanner) {
        Analytics.trackBannerInteraction({
          action: 'dismiss',
          bannerId: activeBanner.id,
          routeKey: currentPath || '/',
          headlineExcerpt: activeBanner.message,
        });
      }
    },
    [activeBanner, currentPath]
  );

  if (isDismissed || !activeBanner) {
    return null;
  }

  return (
    <aside
      aria-label="System announcement"
      className="w-full bg-surface-navy border-b border-border-navy text-slate-200 text-xs"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 flex-1 min-w-0">
          <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded text-micro font-mono font-semibold bg-brand-emerald/15 text-brand-emerald-bright border border-brand-emerald/30">
            {activeBanner.badge}
          </span>

          <div className="flex items-center gap-2 truncate text-xs">
            <span className="text-slate-200 truncate font-sans">
              {activeBanner.message}
            </span>
            <a
              href={activeBanner.href}
              onClick={handleBannerClick}
              className="shrink-0 inline-flex items-center gap-1 text-brand-emerald-bright hover:text-white font-medium underline underline-offset-2 transition-colors ml-1"
            >
              <span>{activeBanner.actionLabel}</span>
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss banner"
          className="shrink-0 text-slate-400 hover:text-white p-1 rounded hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-emerald-bright"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </aside>
  );
};

export default ThinStrip;
