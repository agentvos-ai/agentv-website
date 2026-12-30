/**
 * AgentV Enterprise Marketing Platform - Unified Telemetry Dispatcher
 *
 * Source of Truth: Blueprint v3.2 §9, §11.2 & Implementation Plan Domain 1
 *
 * Provides typed, schema-validated event dispatch across Google Analytics 4 (GA4)
 * and Microsoft Clarity, bound to first-party consent gates and the active
 * messaging experimentation variant (`agentv_exp_v2`).
 *
 * Notice: Telemetry respects browser privacy signals and explicit user consent.
 * Marketing event payloads never contain PII or unmasked form values.
 */

import { AGENTV_EXP_COOKIE, AGENTV_EXP_ID, getAssignedVariant } from '../app/experiments';
import { isAnalyticsAllowed } from './consent';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    umami?: { track: (eventName: string, data?: Record<string, unknown>) => void };
    plausible?: (eventName: string, options?: { props?: Record<string, unknown> }) => void;
    posthog?: {
      capture: (eventName: string, properties?: Record<string, unknown>) => void;
      opt_out_capturing: () => void;
      opt_in_capturing: () => void;
      __loaded?: boolean;
    };
  }
}

export type EnterpriseEventType =
  | 'demo_cta_clicked'
  | 'demo_form_submitted'
  | 'enterprise_demo_requested'
  | 'collateral_downloaded'
  | 'evidence_record_interaction'
  | 'risk_monitor_view'
  | 'simulation_interaction'
  | 'banner_interaction'
  | 'navigation_interaction'
  | 'connector_directory_interaction'
  | 'experiment_assignment';

export interface BaseEventPayload {
  readonly experiment_id: string;
  readonly theme_variant: string;
  readonly page_path: string;
  readonly timestamp: string;
  readonly viewport_tier: 'mobile' | 'tablet' | 'desktop';
  readonly non_interaction?: boolean;
}

export interface DemoRequestEventParams {
  readonly ctaLocation: 'hero_primary' | 'navbar' | 'mobile_dock' | 'footer' | 'sticky_banner' | 'dedicated_page';
  readonly personaTier: 'executive_c_suite' | 'vp_platform_eng' | 'risk_compliance' | 'developer_evaluator' | 'general_enterprise';
  readonly targetIndustry?: 'healthcare' | 'insurance' | 'financial_services' | 'critical_infrastructure' | 'general';
  readonly workflowScope?: string;
}

export interface CollateralDownloadParams {
  readonly assetId: string;
  readonly assetType: 'pdf_brief' | 'architecture_guide' | 'compliance_matrix' | 'forensic_sample';
  readonly assetTitle: string;
  readonly downloadLocation: string;
}

export interface EvidenceRecordParams {
  readonly action: 'view' | 'verify_signature' | 'inspect_assertion' | 'download_json' | 'download_pdf';
  readonly assertionId?: string;
  readonly algorithm?: 'Ed25519' | 'ML-DSA-65';
  readonly executionId?: string;
}

export interface RiskMonitorParams {
  readonly articleId: string;
  readonly taxonomyBadge: 'Verified Incident' | 'Regulation / Guidance' | 'Research Finding' | 'Illustrative Architectural Scenario';
  readonly secondaryStatus?: string;
  readonly primarySource: string;
}

export interface SimulationInteractionParams {
  readonly simulationId: string;
  readonly stateType: 'valid_verified' | 'unauthorized_mutation';
  readonly interceptedAction: string;
  readonly enforcementVerdict: 'cleared' | 'fail_closed_blocked';
}

export interface BannerInteractionParams {
  readonly action: 'impression' | 'click' | 'dismiss';
  readonly bannerId: string;
  readonly routeKey: string;
  readonly headlineExcerpt: string;
}

export interface NavigationInteractionParams {
  readonly navItem: string;
  readonly destinationUrl: string;
  readonly navigationSurface: 'desktop_header' | 'mobile_drawer' | 'footer_directory';
}

export interface ConnectorDirectoryParams {
  readonly action: 'search' | 'filter_category' | 'inspect_connector';
  readonly categoryFilter?: string;
  readonly searchQuery?: string;
  readonly connectorName?: string;
  readonly connectorTier?: 'Available Now' | 'Enterprise';
}

function resolveViewportTier(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') {
    return 'desktop';
  }

  const width = window.innerWidth;
  if (width < 768) {
    return 'mobile';
  }
  if (width < 1024) {
    return 'tablet';
  }
  return 'desktop';
}

/**
 * Dispatches an enriched telemetry beacon to Google Analytics 4 and Microsoft Clarity.
 * Strictly discards events when analytics consent has not been granted.
 */
export function dispatchTelemetry(
  eventName: EnterpriseEventType,
  parameters: Record<string, unknown> = {},
  nonInteraction = false
): void {
  if (typeof window === 'undefined') {
    return;
  }

  // Strictly discard pre-consent or denied telemetry events
  if (!isAnalyticsAllowed()) {
    return;
  }

  try {
    const assignedVariant = getAssignedVariant();
    const payload: BaseEventPayload & Record<string, unknown> = {
      ...parameters,
      experiment_id: AGENTV_EXP_ID,
      theme_variant: assignedVariant,
      page_path: window.location.pathname,
      viewport_tier: resolveViewportTier(),
      timestamp: new Date().toISOString(),
      non_interaction: nonInteraction,
    };

    // 1. Google Analytics 4 Dispatch via gtag
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...payload,
      });
    }

    // 2. Microsoft Clarity Tagging & Custom Event Dispatch
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'theme_variant', assignedVariant);
      window.clarity('set', 'experiment_id', AGENTV_EXP_ID);
      window.clarity('event', eventName);
    }

    // 3. Open-Source Privacy-First Analytics (PostHog, Umami & Plausible)
    if (window.posthog && typeof window.posthog.capture === 'function') {
      window.posthog.capture(eventName, payload);
    }
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(eventName, payload);
    }
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, { props: payload });
    }

    // 4. Dispatch client-side custom event for developer tooling or local test harnesses
    window.dispatchEvent(
      new CustomEvent('agentv:telemetry', {
        detail: {
          eventName,
          payload,
        },
      })
    );
  } catch (error) {
    console.warn(`[AgentV Telemetry] Error dispatching event "${eventName}":`, error);
  }
}

/**
 * Canonical Analytics facade providing typed methods for all enterprise buyer actions.
 */
export const Analytics = {
  /**
   * Tracks clicks on enterprise demo / workflow assessment CTAs.
   */
  trackDemoRequest(params: DemoRequestEventParams): void {
    dispatchTelemetry('demo_cta_clicked', {
      ...params,
      cookie_key: AGENTV_EXP_COOKIE,
    });
  },

  /**
   * Tracks completed enterprise workflow brief / demo form submissions.
   */
  trackDemoSubmitted(params: DemoRequestEventParams): void {
    dispatchTelemetry('demo_form_submitted', {
      ...params,
      cookie_key: AGENTV_EXP_COOKIE,
    });
  },

  /**
   * Tracks downloads of executive briefs, architecture guides, and compliance matrices.
   */
  trackCollateralDownload(params: CollateralDownloadParams): void {
    dispatchTelemetry('collateral_downloaded', {
      ...params,
    });
  },

  /**
   * Tracks inspections and cryptographic verifications of the sample audit certificate.
   */
  trackEvidenceInspection(params: EvidenceRecordParams): void {
    dispatchTelemetry('evidence_record_interaction', {
      ...params,
    });
  },

  /**
   * Tracks reading and engagement with Risk Monitor intelligence analyses.
   */
  trackRiskMonitorRead(params: RiskMonitorParams): void {
    dispatchTelemetry('risk_monitor_view', {
      ...params,
    });
  },

  /**
   * Tracks interactions with the representative illustrative simulation gate on the homepage.
   */
  trackSimulationToggle(params: SimulationInteractionParams): void {
    dispatchTelemetry('simulation_interaction', {
      ...params,
    });
  },

  /**
   * Tracks impressions, clicks, and dismissals of the route-relevant ThinStrip banner.
   */
  trackBannerInteraction(params: BannerInteractionParams): void {
    dispatchTelemetry(
      'banner_interaction',
      {
        ...params,
      },
      params.action === 'impression' // Non-interaction event for impressions
    );
  },

  /**
   * Tracks clicks on global navigation links, breadcrumbs, and footer links.
   */
  trackNavigationClick(params: NavigationInteractionParams): void {
    dispatchTelemetry('navigation_interaction', {
      ...params,
    });
  },

  /**
   * Tracks searches and category filtering across the 51 supported system connectors directory.
   */
  trackConnectorSearch(params: ConnectorDirectoryParams): void {
    dispatchTelemetry('connector_directory_interaction', {
      ...params,
    });
  },

  /**
   * Explicitly dispatches a custom low-level telemetry event.
   */
  trackCustom(eventName: EnterpriseEventType, customParams: Record<string, unknown> = {}): void {
    dispatchTelemetry(eventName, customParams);
  },
};