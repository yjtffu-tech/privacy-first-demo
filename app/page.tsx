import { Suspense } from 'react';
import type { Metadata } from 'next';
import { toolsConfig } from '@/lib/tools-config';
import { SITE_NAME, SITE_URL, SHOULD_NOINDEX } from '@/lib/site-config';
import { HomeClient } from './home-client';
import { HeroSection } from './hero-section';

const TITLE = `${SITE_NAME}: Free Online Tools — Files Not Uploaded`
const DESCRIPTION = `Free browser-based tools for images, PDFs, text and more. Your files are processed in your browser and are not uploaded to our servers.`

function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'free online tools', 'image converter', 'pdf compressor online', 'json formatter', 'jpg to png', 'png to jpg',
    'webp converter', 'browser-based tools', 'no upload tools', 'pdf to jpg', 'word counter online',
  ].join(', '),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_US',
    images: [
      {
        url: `${SITE_URL}/api/og?home=true&title=${encodeURIComponent(`${SITE_NAME} (${toolsConfig.length}+ Tools)`)}&description=${encodeURIComponent(DESCRIPTION)}`,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}/api/og?home=true&title=${encodeURIComponent(`${SITE_NAME} (${toolsConfig.length}+ Tools)`)}&description=${encodeURIComponent(DESCRIPTION)}`],
  },
  robots: SHOULD_NOINDEX
    ? { index: false, follow: false }
    : { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

function generateStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    // Google uses WebSite.name for the site name shown above a result, so it
    // must be the brand alone; the page title carries the marketing tail.
    name: SITE_NAME,
    alternateName: ['Leyunke', 'leyunke'],
    description: DESCRIPTION,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}

function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    description: 'Free browser-based online tools',
    url: SITE_URL,
  };
}

function generateSoftwareSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any (Browser-based)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Image format conversion',
      'Browser-based file processing',
      'Files are not uploaded to our servers',
      'No registration required',
    ],
  };
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateStructuredData()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOrganizationSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSoftwareSchema()) }}
      />

      {/* Hero is server-rendered outside Suspense so the LCP paragraph ships in
          the initial HTML instead of waiting for client JS to hydrate. */}
      <HeroSection />

      <Suspense fallback={<Loading />}>
        <HomeClient />
      </Suspense>
    </>
  );
}
