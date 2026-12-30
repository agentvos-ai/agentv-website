/**
 * AgentV Enterprise Marketing Platform - First-Party Experiment Engine
 *
 * Source of Truth: Blueprint v3.2 §6.2, §11.1 & Implementation Plan Domain 1
 *
 * Provides deterministic and persistent variant assignment for messaging experiments.
 * Enforces Phase 1 (50% Theme A vs 50% Theme B), supports URL overrides for QA/audit,
 * and maintains strict key synchronization with telemetry events via AGENTV_EXP_COOKIE.
 *
 * Notice: Privacy compliance depends on the implemented consent model, applicable
 * jurisdiction, deployment configuration, and formal legal review.
 */

import {
  type ThemeVariant,
  type ThemeContent,
  EXPERIMENT_CONFIG,
  THEME_REGISTRY,
  getTheme,
  isValidThemeVariant,
  getActiveVariantsForPhase,
} from '../content/experiments';
import { isAnalyticsAllowed } from '../analytics/consent';

/** First-party cookie name strictly synchronized with telemetry dispatchers */
export const AGENTV_EXP_COOKIE: string = EXPERIMENT_CONFIG.storageCookieKey;

/** Master experiment identifier synchronized across GA4 and clarity taggers */
export const AGENTV_EXP_ID: string = EXPERIMENT_CONFIG.experimentId;

/** Default cookie lifetime in days */
const COOKIE_LIFETIME_DAYS = EXPERIMENT_CONFIG.cookieLifetimeDays;

/**
 * Safe client-side reader for first-party browser cookies.
 * Returns null in SSR or if the specified key does not exist.
 */
export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') {
    return null;
  }

  try {
    const escapedName = name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    const regex = new RegExp(`(?:^|;\\s*)${escapedName}=([^;]*)`);
    const match = document.cookie.match(regex);
    return match ? decodeURIComponent(match[1]) : null;
  } catch (error) {
    console.warn(`[AgentV Experiment Engine] Failed to read cookie "${name}":`, error);
    return null;
  }
}

/**
 * Writes a first-party cookie with secure default attributes (SameSite=Lax; Secure).
 * No-ops in SSR environments.
 */
export function setCookie(name: string, value: string, days = COOKIE_LIFETIME_DAYS): void {
  if (typeof document === 'undefined') {
    return;
  }

  try {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    const encodedValue = encodeURIComponent(value);
    document.cookie = `${name}=${encodedValue}; expires=${expires}; path=/; SameSite=Lax; Secure`;
  } catch (error) {
    console.warn(`[AgentV Experiment Engine] Failed to set cookie "${name}":`, error);
  }
}

/**
 * Deletes a first-party cookie by expiring its date in the past.
 */
export function deleteCookie(name: string): void {
  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax; Secure`;
}

/**
 * Inspects current window location for QA and review overrides.
 * Authorized parameters:
 *   - ?theme=theme_a | theme_b | theme_c | theme_d | theme_e
 *   - ?exp_variant=theme_a (legacy alias)
 */
export function resolveThemeOverrideFromUrl(): ThemeVariant | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const candidate = params.get('theme') ?? params.get('exp_variant');

    if (candidate && isValidThemeVariant(candidate)) {
      return candidate;
    }
  } catch (error) {
    console.warn('[AgentV Experiment Engine] Failed to parse URL override parameter:', error);
  }

  return null;
}

/**
 * Emits the experiment assignment telemetry beacon to Google Analytics if available.
 * Marked as non-interaction to avoid skewing enterprise bounce rate metrics.
 */
function emitAssignmentTelemetry(variant: ThemeVariant): void {
  if (typeof window === 'undefined' || !isAnalyticsAllowed()) {
    return;
  }

  try {
    const payload = {
      experiment_id: AGENTV_EXP_ID,
      theme_variant: variant,
      variant_id: variant,
      phase: EXPERIMENT_CONFIG.activePhase,
      non_interaction: true,
    };

    window.posthog?.capture('experiment_assignment', payload);
    window.umami?.track('experiment_assignment', payload);
    window.plausible?.('experiment_assignment', { props: payload });
    window.gtag?.('event', 'experiment_assignment', payload);

    window.dispatchEvent(
      new CustomEvent('agentv:telemetry', {
        detail: {
          eventName: 'experiment_assignment',
          payload,
        },
      })
    );
  } catch (error) {
    console.warn('[AgentV Experiment Engine] Failed to emit assignment telemetry:', error);
  }
}

/**
 * Core assignment resolution algorithm:
 * 1. Inspects explicit QA URL override (?theme=theme_b).
 * 2. If optional analytics consent is not granted, returns default 'theme_a' without setting cookies.
 * 3. Reads existing assigned variant from the synchronized first-party cookie.
 * 4. If no assignment exists, allocates and persists for 30 days.
 */
export function getAssignedVariant(): ThemeVariant {
  if (typeof window === 'undefined') {
    return 'theme_a';
  }

  const urlOverride = resolveThemeOverrideFromUrl();
  if (urlOverride) {
    if (isAnalyticsAllowed()) {
      setCookie(AGENTV_EXP_COOKIE, urlOverride, COOKIE_LIFETIME_DAYS);
    }
    return urlOverride;
  }

  if (!isAnalyticsAllowed()) {
    return 'theme_a';
  }

  const storedVariant = getCookie(AGENTV_EXP_COOKIE);
  if (storedVariant && isValidThemeVariant(storedVariant)) {
    return storedVariant;
  }

  const eligibleVariants = getActiveVariantsForPhase(EXPERIMENT_CONFIG.activePhase);
  const randomIndex = Math.floor(Math.random() * eligibleVariants.length);
  const newlyAssigned = eligibleVariants[randomIndex] ?? 'theme_a';

  setCookie(AGENTV_EXP_COOKIE, newlyAssigned, COOKIE_LIFETIME_DAYS);
  emitAssignmentTelemetry(newlyAssigned);

  return newlyAssigned;
}

/**
 * Resolves the complete ThemeContent record for the active visitor.
 * Defaults deterministically to Theme A if an error occurs.
 */
export function getAssignedTheme(): ThemeContent {
  const variantKey = getAssignedVariant();
  return getTheme(variantKey);
}

/**
 * Returns the currently active theme content without creating a new cookie if
 * unassigned. Useful for read-only inspection or secondary layout elements.
 */
export function peekAssignedTheme(): ThemeContent {
  if (typeof window === 'undefined') {
    return THEME_REGISTRY.theme_a;
  }

  const storedVariant = getCookie(AGENTV_EXP_COOKIE);
  if (storedVariant && isValidThemeVariant(storedVariant)) {
    return getTheme(storedVariant);
  }

  return THEME_REGISTRY.theme_a;
}

/**
 * Programmatically forces assignment to a specific variant for automated testing
 * or internal QA switchers.
 */
export function setManualThemeVariant(variant: ThemeVariant): void {
  if (!isValidThemeVariant(variant)) {
    console.error(`[AgentV Experiment Engine] Invalid theme variant key: "${variant}"`);
    return;
  }

  setCookie(AGENTV_EXP_COOKIE, variant, COOKIE_LIFETIME_DAYS);
  emitAssignmentTelemetry(variant);
}

/**
 * Clears existing experiment cookie to allow fresh allocation on next visit.
 */
export function clearExperimentAssignment(): void {
  deleteCookie(AGENTV_EXP_COOKIE);
}

/**
 * Generates an audit summary of the current experiment state.
 */
export function getExperimentStateSummary(): {
  experimentId: string;
  activePhase: string;
  assignedVariant: ThemeVariant;
  cookieKey: string;
  isUrlOverrideActive: boolean;
} {
  return {
    experimentId: AGENTV_EXP_ID,
    activePhase: EXPERIMENT_CONFIG.activePhase,
    assignedVariant: getAssignedVariant(),
    cookieKey: AGENTV_EXP_COOKIE,
    isUrlOverrideActive: resolveThemeOverrideFromUrl() !== null,
  };
}