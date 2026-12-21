import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartProvider } from '@/components/cart/CartProvider';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { TopProgressBar } from '@/components/layout/TopProgressBar';
import { AiChatWidget } from '@/components/chat/AiChatWidget';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { GOOGLE_TAG_REGEX, getAnalyticsSettings, getContactSettings } from '@/lib/site-settings';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'Server Factory',
  title: {
    default: 'Server Factory — Enterprise Servers, Workstations & Components',
    template: '%s | Server Factory',
  },
  description:
    'Server Factory (Bytechip Technologies): Buy Dell, HP, Lenovo & NVIDIA enterprise servers, GPU workstations, storage and components online. Fast delivery from Bangalore across India.',
  keywords: [
    'Server Factory', 'The Server Factory', 'Bytechip Technologies', 'servers Bangalore', 'buy servers India',
    'dedicated servers', 'GPU servers', 'rack servers Bangalore', 'JP Nagar server store',
    'Dell PowerEdge', 'HP ProLiant', 'Lenovo ThinkSystem', 'workstations', 'refurbished servers',
    'server components', 'Xeon processors', 'enterprise storage', 'server India',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Server Factory',
    title: 'Server Factory — Enterprise Servers & Workstations',
    description: 'Configure and buy enterprise servers, GPU workstations and components online from Bangalore.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Server Factory — Enterprise Servers, GPU Workstations & Storage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Server Factory — Enterprise Servers & Workstations',
    description: 'Configure and buy enterprise servers, GPU workstations and components online from Bangalore.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#061527',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [contact, analytics] = await Promise.all([
    getContactSettings(),
    getAnalyticsSettings(),
  ]);

  const googleTagId = GOOGLE_TAG_REGEX.test(analytics.gaMeasurementId)
    ? analytics.gaMeasurementId
    : '';
  const googleTagSrc = googleTagId.startsWith('GTM-')
    ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(googleTagId)}`
    : `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleTagId)}`;

  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        {googleTagId && (
          <>
            <script async src={googleTagSrc} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());if(!window.location.pathname.startsWith('/admin')){gtag('config','${googleTagId}',{page_path:window.location.pathname+window.location.search});}`,
              }}
            />
          </>
        )}
        {analytics.gscVerification && (
          <meta name="google-site-verification" content={analytics.gscVerification} />
        )}
        {/* Runtime font loading — avoids build-time Google Fonts fetch errors */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Anti-flash inline script: Dark theme default; purges legacy light key; respects explicit light choice in serverfactory_theme_mode */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{localStorage.removeItem('serverfactory.theme');var t=localStorage.getItem('serverfactory_theme_mode');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.style.colorScheme='light';}else{document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  name: 'Server Factory',
                  alternateName: ['The Server Factory', 'Server Factory India', 'Bytechip Technologies'],
                  url: siteUrl,
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: {
                      '@type': 'EntryPoint',
                      urlTemplate: `${siteUrl}/search?q={search_term_string}`,
                    },
                    'query-input': 'required name=search_term_string',
                  },
                },
                {
                  '@type': 'Organization',
                  name: 'Server Factory',
                  legalName: 'Bytechip Technologies',
                  alternateName: ['The Server Factory', 'Bytechip Technologies (The Server Factory)'],
                  url: siteUrl,
                  logo: {
                    '@type': 'ImageObject',
                    url: `${siteUrl}/icon-512.png`,
                    width: 512,
                    height: 512,
                  },
                  sameAs: [],
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'No. 8, 24th Main Road, JP Nagar 7th Phase',
                    addressLocality: 'Bangalore',
                    postalCode: '560078',
                    addressRegion: 'Karnataka',
                    addressCountry: 'IN',
                  },
                  contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'Sales & Support',
                    email: contact.email,
                    telephone: contact.phone,
                    areaServed: 'IN',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans">
        {googleTagId && (
          <Suspense fallback={null}>
            <GoogleAnalytics measurementId={googleTagId} />
          </Suspense>
        )}
        <Suspense fallback={null}>
          <TopProgressBar />
        </Suspense>
        <ThemeProvider>
          <CartProvider>
            <Navbar />
            <main className="min-h-[70vh]">{children}</main>
            <Footer contact={contact} />
            <AiChatWidget />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
