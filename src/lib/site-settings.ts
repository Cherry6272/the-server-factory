import { unstable_cache } from 'next/cache';
import { prisma } from './prisma';
import {
  CONFIGURATOR_SETTINGS_KEY,
  CONFIGURATOR_DEFAULTS,
  CONTACT_SETTINGS_KEY,
  CONTACT_DEFAULTS,
  ANALYTICS_SETTINGS_KEY,
  ANALYTICS_DEFAULTS,
  normalizeGscToken,
  normalizeGaId,
  type ConfiguratorSettings,
  type ContactSettings,
  type AnalyticsSettings,
} from './site-settings-shared';

export * from './site-settings-shared';

/**
 * Cache tags. The contact settings are read by the ROOT LAYOUT, so without
 * caching every page view would issue an extra query and every page without
 * generateStaticParams would drop to dynamic rendering. Reads go through
 * unstable_cache; the admin save handler calls revalidateTag to purge.
 */
export const SETTINGS_CACHE_TAG = 'site-settings';

/** Never throws — a missing row or unreachable database falls back to defaults. */
export const getConfiguratorSettings = unstable_cache(
  async (): Promise<ConfiguratorSettings> => {
    const row = await prisma.siteSetting
      .findUnique({ where: { key: CONFIGURATOR_SETTINGS_KEY } })
      .catch(() => null);

    const stored = (row?.value ?? {}) as Partial<ConfiguratorSettings>;
    return {
      hideSpecLabels:
        typeof stored.hideSpecLabels === 'boolean'
          ? stored.hideSpecLabels
          : CONFIGURATOR_DEFAULTS.hideSpecLabels,
    };
  },
  ['configurator-settings'],
  // The 1h ceiling is a backstop: a transient DB error caches the defaults,
  // and without it those defaults would stick until the next admin save.
  { tags: [SETTINGS_CACHE_TAG], revalidate: 3600 }
);

/** Never throws — a missing row or unreachable database falls back to defaults. */
export const getContactSettings = unstable_cache(
  async (): Promise<ContactSettings> => {
    const row = await prisma.siteSetting
      .findUnique({ where: { key: CONTACT_SETTINGS_KEY } })
      .catch(() => null);

    const stored = (row?.value ?? {}) as Partial<ContactSettings>;
    const pick = (v: unknown, fallback: string) =>
      typeof v === 'string' && v.trim() ? v.trim() : fallback;

    return {
      email: pick(stored.email, CONTACT_DEFAULTS.email),
      phone: pick(stored.phone, CONTACT_DEFAULTS.phone),
      address: pick(stored.address, CONTACT_DEFAULTS.address),
    };
  },
  ['contact-settings'],
  { tags: [SETTINGS_CACHE_TAG], revalidate: 3600 }
);

/** Never throws — falls back to env vars or empty defaults if DB is unreachable. */
export const getAnalyticsSettings = unstable_cache(
  async (): Promise<AnalyticsSettings> => {
    const row = await prisma.siteSetting
      .findUnique({ where: { key: ANALYTICS_SETTINGS_KEY } })
      .catch(() => null);

    const stored = (row?.value ?? {}) as Partial<AnalyticsSettings>;
    const envGa = normalizeGaId(process.env.NEXT_PUBLIC_GA_ID ?? '');
    const envGsc = normalizeGscToken(process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? '');

    const gaMeasurementId =
      typeof stored.gaMeasurementId === 'string' && stored.gaMeasurementId.trim()
        ? normalizeGaId(stored.gaMeasurementId)
        : envGa;
    const gscVerification =
      typeof stored.gscVerification === 'string' && stored.gscVerification.trim()
        ? normalizeGscToken(stored.gscVerification)
        : envGsc;

    return { gaMeasurementId, gscVerification };
  },
  ['analytics-settings'],
  { tags: [SETTINGS_CACHE_TAG], revalidate: 3600 }
);
