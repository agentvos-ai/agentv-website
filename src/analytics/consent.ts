/**
 * AgentV Enterprise Marketing Platform - First-Party Consent State Manager
 *
 * Source of Truth: Blueprint v3.2 §9.1 & Implementation Plan Domain 1
 *
 * Controls telemetry initialization, Google Analytics Consent Mode v2 updates,
 * and Microsoft Clarity PII masking controls (`data-clarity-mask="true"`).
 *
 * Notice: Privacy compliance depends on the implemented consent model, applicable
 * jurisdiction, deployment configuration, and formal legal review. This module
 * provides foundational technical enforcement hooks.
 */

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

export type ConsentStatus = 'granted' | 'denied' | 'pending';

export interface ConsentPreferences {
  readonly analytics: boolean;
  readonly marketing: boolean;
  readonly functional: boolean;
  readonly updatedAt: string;
  readonly version: string;
}

/** First-party cookie key storing active consent decision */
export const AGENTV_CONSENT_COOKIE = 'agentv_consent_v1';

/** Current schema version for consent records */
export const CONSENT_SCHEMA_VERSION = '1.0.0';

/** Default consent cookie lifetime in days */
const CONSENT_COOKIE_LIFETIME_DAYS = 180; // 6 months

/** Default privacy-safe consent state (all optional categories denied until explicit opt-in) */
export const DEFAULT_CONSENT_PREFERENCES: ConsentPreferences = {
  analytics: false,
  marketing: false,
  functional: true, // Functional core state required for application operation
  updatedAt: new Date(0).toISOString(),
  version: CONSENT_SCHEMA_VERSION,
};

type ConsentListener = (preferences: ConsentPreferences) => void;
const consentListeners: Set<ConsentListener> = new Set();

/**
 * Safely parses cookie string from browser document.
 * Returns null in SSR environments or if the cookie is missing.
 */
function readCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null;
  }

  try {
    const escapedName = name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    const regex = new RegExp(`(?:^|;\\s*)${escapedName}=([^;]*)`);
    const match = document.cookie.match(regex);
    return match ? decodeURIComponent(match[1]) : null;
  } catch (error) {
    console.warn(`[AgentV Consent] Failed to read cookie "${name}":`, error);
    return null;
  }
}

/**
 * Writes persistent first-party cookie with secure default attributes.
 */
function writeCookie(name: string, value: string, days = CONSENT_COOKIE_LIFETIME_DAYS): void {
  if (typeof document === 'undefined') {
    return;
  }

  try {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    const encodedValue = encodeURIComponent(value);
    document.cookie = `${name}=${encodedValue}; expires=${expires}; path=/; SameSite=Lax; Secure`;
  } catch (error) {
    console.warn(`[AgentV Consent] Failed to write cookie "${name}":`, error);
  }
}

/**
 * Expires a first-party cookie when optional tracking consent is withdrawn.
 */
function expireCookie(name: string): void {
  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax; Secure`;
}

/**
 * Retrieves the currently stored consent preferences.
 * Returns null if the user has not yet made an explicit choice.
 */
export function getStoredConsent(): ConsentPreferences | null {
  const rawCookie = readCookie(AGENTV_CONSENT_COOKIE);
  if (!rawCookie) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawCookie) as ConsentPreferences;
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.analytics === 'boolean' &&
      typeof parsed.functional === 'boolean'
    ) {
      return parsed;
    }
  } catch (error) {
    console.warn('[AgentV Consent] Invalid consent cookie payload, resetting:', error);
  }

  return null;
}

/**
 * Synchronizes consent state with Google Analytics 4 Consent Mode v2.
 */
function applyGtagConsent(preferences: ConsentPreferences): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  try {
    const analyticsStorage: ConsentStatus = preferences.analytics ? 'granted' : 'denied';
    const adStorage: ConsentStatus = preferences.marketing ? 'granted' : 'denied';

    window.gtag('consent', 'update', {
      analytics_storage: analyticsStorage,
      ad_storage: adStorage,
      ad_user_data: adStorage,
      ad_personalization: adStorage,
    });
  } catch (error) {
    console.warn('[AgentV Consent] Failed to update gtag consent mode:', error);
  }
}

/**
 * Enforces Microsoft Clarity consent signals and scans the DOM
 * to guarantee that all sensitive input elements carry PII masking.
 */
function enforceClarityPrivacy(preferences: ConsentPreferences): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    // Notify Clarity of cookie consent decision if available
    if (typeof window.clarity === 'function') {
      window.clarity('consent', preferences.analytics);
    }

    // Proactively attach data-clarity-mask="true" to all input, textarea, and form fields
    if (typeof document !== 'undefined') {
      const inputs = document.querySelectorAll('input, textarea, select, [contenteditable="true"]');
      inputs.forEach((element) => {
        if (!element.hasAttribute('data-clarity-mask')) {
          element.setAttribute('data-clarity-mask', 'true');
        }
      });
    }
  } catch (error) {
    console.warn('[AgentV Consent] Failed to enforce Clarity privacy protections:', error);
  }
}

/**
 * Dynamically injects GA4 and Microsoft Clarity vendor scripts only after
 * affirmative user consent has been verified, avoiding tracking prior to opt-in.
 */
export function loadAnalyticsVendors(preferences: ConsentPreferences): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const gaId =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GA4_MEASUREMENT_ID) || '';
  const clarityId =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_CLARITY_PROJECT_ID) || '';

  if (
    preferences.analytics &&
    gaId &&
    !gaId.includes('XXXX') &&
    !document.getElementById('agentv-ga4-script')
  ) {
    const script = document.createElement('script');
    script.id = 'agentv-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('consent', 'default', {
      analytics_storage: preferences.analytics ? 'granted' : 'denied',
      ad_storage: preferences.marketing ? 'granted' : 'denied',
      ad_user_data: preferences.marketing ? 'granted' : 'denied',
      ad_personalization: preferences.marketing ? 'granted' : 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }

  if (
    preferences.analytics &&
    clarityId &&
    !clarityId.includes('your-clarity-id') &&
    !document.getElementById('agentv-clarity-script')
  ) {
    const script = document.createElement('script');
    script.id = 'agentv-clarity-script';
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${clarityId}`;
    document.head.appendChild(script);
  }

  // Open-source privacy-friendly analytics (Umami & Plausible)
  if (preferences.analytics) {
    try {
      window.localStorage?.removeItem('umami.disabled');
      window.localStorage?.removeItem('plausible_ignore');
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }

  const umamiWebsiteId =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_UMAMI_WEBSITE_ID) || '';
  const umamiScriptUrl =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_UMAMI_SCRIPT_URL) || '';

  if (
    preferences.analytics &&
    umamiWebsiteId &&
    umamiScriptUrl &&
    !document.getElementById('agentv-umami-script')
  ) {
    const script = document.createElement('script');
    script.id = 'agentv-umami-script';
    script.defer = true;
    script.src = umamiScriptUrl;
    script.setAttribute('data-website-id', umamiWebsiteId);
    if (umamiScriptUrl.startsWith('/av-stats')) {
      script.setAttribute('data-host-url', `${window.location.origin}/av-stats`);
    }
    document.head.appendChild(script);
  }

  const plausibleDomain =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_PLAUSIBLE_DOMAIN) || '';
  const plausibleScriptUrl =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_PLAUSIBLE_SCRIPT_URL) ||
    'https://plausible.io/js/script.js';

  if (
    preferences.analytics &&
    plausibleDomain &&
    !document.getElementById('agentv-plausible-script')
  ) {
    const script = document.createElement('script');
    script.id = 'agentv-plausible-script';
    script.defer = true;
    script.src = plausibleScriptUrl;
    script.setAttribute('data-domain', plausibleDomain);
    document.head.appendChild(script);
  }

  // Open-source product analytics (PostHog, lazy-loaded in cookieless memory mode)
  const posthogKey =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_POSTHOG_KEY) || '';
  const posthogHost =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_POSTHOG_HOST) || '/av-metrics';
  const posthogUiHost =
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_POSTHOG_UI_HOST) ||
    'https://us.posthog.com';

  if (preferences.analytics && posthogKey) {
    if (window.posthog?.__loaded) {
      window.posthog.opt_in_capturing();
    } else if (!document.getElementById('agentv-posthog-loading')) {
      const marker = document.createElement('meta');
      marker.id = 'agentv-posthog-loading';
      document.head.appendChild(marker);

      void import('posthog-js')
        .then(({ default: posthog }) => {
          if (!isAnalyticsAllowed()) {
            marker.remove();
            return;
          }
          posthog.init(posthogKey, {
            api_host: posthogHost,
            ui_host: posthogUiHost,
            persistence: 'memory',
            person_profiles: 'identified_only',
            capture_pageview: true,
            capture_pageleave: true,
            session_recording: { maskAllInputs: true },
          });
          window.posthog = posthog;
        })
        .catch((err) => {
          console.warn('[AgentV Consent] Failed to load PostHog:', err);
        });
    }
  }
}

/**
 * Persists updated consent preferences, notifies registered listeners,
 * and updates third-party telemetry tags.
 */
export function setConsentPreferences(preferences: Partial<ConsentPreferences>): void {
  const existing = getStoredConsent() ?? DEFAULT_CONSENT_PREFERENCES;
  const updated: ConsentPreferences = {
    ...existing,
    ...preferences,
    updatedAt: new Date().toISOString(),
    version: CONSENT_SCHEMA_VERSION,
  };

  writeCookie(AGENTV_CONSENT_COOKIE, JSON.stringify(updated));

  if (!updated.analytics) {
    expireCookie('agentv_exp_v2');
    window.posthog?.opt_out_capturing();
    try {
      window.localStorage?.setItem('umami.disabled', '1');
      window.localStorage?.setItem('plausible_ignore', 'true');
    } catch {
      // Ignore storage access errors
    }
    if (typeof document !== 'undefined') {
      document.getElementById('agentv-umami-script')?.remove();
      document.getElementById('agentv-plausible-script')?.remove();
      document.getElementById('agentv-posthog-loading')?.remove();
    }
    if (typeof window !== 'undefined') {
      delete window.umami;
      delete window.plausible;
    }
  }

  // Load vendors first when opted in, then synchronize consent signals
  loadAnalyticsVendors(updated);
  applyGtagConsent(updated);
  enforceClarityPrivacy(updated);

  // Notify active listeners
  consentListeners.forEach((listener) => {
    try {
      listener(updated);
    } catch (err) {
      console.warn('[AgentV Consent] Listener threw error:', err);
    }
  });
}

/**
 * Grants full consent for all optional analytics and functional categories.
 */
export function acceptAllConsent(): void {
  setConsentPreferences({
    analytics: true,
    marketing: true,
    functional: true,
  });
}

/**
 * Denies optional tracking while preserving required functional execution.
 */
export function declineAllConsent(): void {
  setConsentPreferences({
    analytics: false,
    marketing: false,
    functional: true,
  });
}

/**
 * Subscribes a callback to receive updates whenever consent status changes.
 * Returns an unsubscription function.
 */
export function subscribeToConsent(listener: ConsentListener): () => void {
  consentListeners.add(listener);
  return () => {
    consentListeners.delete(listener);
  };
}

/**
 * Checks whether analytics collection is currently authorized.
 */
export function isAnalyticsAllowed(): boolean {
  const consent = getStoredConsent();
  return consent ? consent.analytics : false;
}

/**
 * Checks if the user has pending (unresolved) consent status.
 */
export function isConsentPending(): boolean {
  return getStoredConsent() === null;
}

/**
 * Initializes privacy controls on application mount.
 * Applies default denied status to gtag before user selection.
 */
export function initializePrivacyControls(): void {
  if (typeof window === 'undefined') {
    return;
  }

  const stored = getStoredConsent();

  if (stored) {
    loadAnalyticsVendors(stored);
    applyGtagConsent(stored);
    enforceClarityPrivacy(stored);
  } else {
    // Default to denied state until explicit consent interaction
    applyGtagConsent(DEFAULT_CONSENT_PREFERENCES);
    enforceClarityPrivacy(DEFAULT_CONSENT_PREFERENCES);
  }
}