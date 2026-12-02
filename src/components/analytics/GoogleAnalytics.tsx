'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  const validId = /^G-[A-Z0-9]{4,20}$/.test(measurementId);
  const isAdmin = pathname?.startsWith('/admin');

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

  if (!validId || isAdmin) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname + window.location.search,
          });
        `}
      </Script>
    </>
  );
}

