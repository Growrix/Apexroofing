/**
 * i18n stub — single locale (en) build
 * Extend this when multi-locale support is needed.
 */

export type Locale = "en";

export const defaultLocale: Locale = "en";

export function getLocale(): Locale {
  return defaultLocale;
}
