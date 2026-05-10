/**
 * Analytics event helpers — PostHog
 * Typed event names prevent string drift across components.
 * All strings are event keys, not user-facing copy.
 */

export type AnalyticsEvent =
  | "cta_quote_clicked"
  | "cta_call_clicked"
  | "cta_emergency_clicked"
  | "quote_form_submitted"
  | "contact_form_submitted"
  | "postcode_checked"
  | "service_card_clicked"
  | "blog_article_opened"
  | "review_viewed"
  | "before_after_interacted"
  | "mobile_nav_tab_clicked"
  | "theme_toggled";

export function track(event: AnalyticsEvent, properties?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    // PostHog is initialized in AnalyticsProvider
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ph = (window as any).posthog;
    if (ph?.capture) {
      ph.capture(event, properties);
    }
  } catch {
    // Analytics should never break the UX
  }
}
