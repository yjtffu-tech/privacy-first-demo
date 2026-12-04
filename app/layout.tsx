import React from "react"
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { ThemeProvider } from '@/components/theme-provider'
import { MonacoConfig } from '@/components/monaco-config'
import { Header } from '@/components/layout'
import { Footer } from '@/components/layout'
import {
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SITE_URL,
  SHOULD_NOINDEX,
} from '@/lib/site-config'
import './globals.css'

// Local font files avoid a network dependency during builds and page loads.
const geist = localFont({
  src: './fonts/geist-latin.woff2',
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = localFont({
  src: './fonts/geist-mono-latin.woff2',
  variable: '--font-geist-mono',
  display: 'swap',
  // Only used by B-layer code/mono spans further down the page. Preloading it
  // would compete with the first-screen font and delay LCP on mobile networks.
  preload: false,
});

export const viewport: Viewport = {
  // Matches the warm-red brand surface rather than the old neutral white, so
  // mobile browser chrome does not flash a colour the site never uses.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#dc2626' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0000' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Free Online Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description: 'Free browser-based tools. Your files are processed in your browser and are not uploaded to our servers.',
  keywords: ['tools', 'converter', 'image', 'pdf', 'text', 'online tools', 'browser-based', 'no upload'],
  authors: [{ name: SITE_NAME }],
  metadataBase: new URL(SITE_URL),
  // No site-wide canonical here on purpose. Every route declares its own, and a
  // root default silently points any future page that forgets one at the
  // homepage, which reads to crawlers as a duplicate rather than an omission.
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/android-icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon-57x57.png', sizes: '57x57' },
      { url: '/apple-icon-60x60.png', sizes: '60x60' },
      { url: '/apple-icon-72x72.png', sizes: '72x72' },
      { url: '/apple-icon-76x76.png', sizes: '76x76' },
      { url: '/apple-icon-114x114.png', sizes: '114x114' },
      { url: '/apple-icon-120x120.png', sizes: '120x120' },
      { url: '/apple-icon-144x144.png', sizes: '144x144' },
      { url: '/apple-icon-152x152.png', sizes: '152x152' },
      { url: '/apple-icon-180x180.png', sizes: '180x180' },
    ],
    other: [
      { rel: 'manifest', url: '/manifest.json' },
    ],
  },
  other: {
    'msapplication-TileColor': '#dc2626',
    'msapplication-TileImage': '/ms-icon-144x144.png',
    ...(GOOGLE_SITE_VERIFICATION
      ? { 'google-site-verification': GOOGLE_SITE_VERIFICATION }
      : {}),
  },
  openGraph: {
    title: `${SITE_NAME} | Free Online Tools`,
    description: 'Free browser-based tools. Your files are processed in your browser and are not uploaded to our servers.',
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: 'Free browser-based tools. Your files are processed in your browser and are not uploaded to our servers.',
  },
  robots: SHOULD_NOINDEX
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MonacoConfig />
          <div className="relative flex min-h-screen flex-col">
            {/* First tab stop: lets keyboard and screen-reader users jump past
                the header navigation instead of tabbing through it on every
                page. Visible only while focused. */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:outline focus:outline-2 focus:outline-ring"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
