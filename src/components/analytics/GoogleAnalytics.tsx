'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Tracks client-side Next.js App Router navigations in Google Analytics / Google Tag.
 * The tag script itself is rendered in <head> in RootLayout so Google's installation
 * verifier sees it immediately in SSR HTML.
 */
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  const validId = /^(?:G|GT|GTM)-[A-Z0-9]{4,20}$/.test(measurementId);
  const isAdmin = Boolean(pathname?.startsWith('/admin'));

  useEffect(() => {
    if (!validId) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isAdmin) return;

    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname || '/';
    window.gtag?.('config', measurementId, { page_path: pagePath });
  }, [measurementId, pathname, searchParams, validId, isAdmin]);

  return null;
}
