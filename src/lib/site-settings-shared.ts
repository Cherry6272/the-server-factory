/**
 * Shared client-safe types, defaults, and pure helpers for site settings.
 * Keep this module free of server-only imports (e.g. `prisma`, `next/cache`)
 * so Client Components can import from it without pulling server code into
 * browser bundles.
 */

export type ConfiguratorSettings = {
  hideSpecLabels: boolean;
};

export const CONFIGURATOR_SETTINGS_KEY = 'configurator';

export const CONFIGURATOR_DEFAULTS: ConfiguratorSettings = {
  hideSpecLabels: false,
};

export type ContactSettings = {
  email: string;
  phone: string;
  address: string;
};

export const CONTACT_SETTINGS_KEY = 'contact';

export const CONTACT_DEFAULTS: ContactSettings = {
  email: 'sales@theserverfactory.com',
  phone: '+91 99160 48404',
  address: 'No. 8, 24th Main Road, JP Nagar 7th Phase,\nBangalore - 560078',
};

export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const plus = phone.trim().startsWith('+') ? '+' : '';
  return `tel:${plus}${digits}`;
}

export type AnalyticsSettings = {
  gaMeasurementId: string;
  gscVerification: string;
};

export const ANALYTICS_SETTINGS_KEY = 'analytics';

export const ANALYTICS_DEFAULTS: AnalyticsSettings = {
  gaMeasurementId: '',
  gscVerification: '',
};

/**
 * Matches GA4 (`G-...`), Google Tag (`GT-...`), or Google Tag Manager (`GTM-...`)
 * container IDs.
 */
export const GOOGLE_TAG_REGEX = /^(?:G|GT|GTM)-[A-Z0-9]{4,20}$/;

/**
 * Extracts the verification token if the user pasted the full HTML meta tag
 * `<meta name="google-site-verification" content="TOKEN" />`, or returns the
 * trimmed string directly.
 */
export function normalizeGscToken(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const match = trimmed.match(/content=["']([^"']+)["']/i);
  return (match ? match[1] : trimmed).trim();
}

/**
 * Normalizes a pasted Google Analytics / Google Tag / GTM ID (or snippet)
 * to uppercase `G-...` / `GT-...` / `GTM-...` form.
 */
export function normalizeGaId(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const match = trimmed.match(/\b((?:G|GT|GTM)-[A-Z0-9]{4,20})\b/i);
  return (match ? match[1] : trimmed).toUpperCase();
}

