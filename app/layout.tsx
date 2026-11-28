import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/layout'
import { Footer } from '@/components/layout'
import { GoogleAnalytics } from 'react-next-google-tools'
import {
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SITE_URL,
  SHOULD_NOINDEX,
} from '@/lib/site-config'
import './globals.css'

const geist = Geist({
  subsets: ["latin"],
  variable: '--font-geist-sans',
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: '--font-geist-mono',
});

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

const adsenseId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ACCOUNT_ID
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Free Online Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description: 'Free browser-based tools. Your files are processed in your browser and are not uploaded to our servers.',
  keywords: ['tools', 'converter', 'image', 'pdf', 'text', 'online tools', 'browser-based', 'no upload'],
  authors: [{ name: SITE_NAME }],
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  icons: {
    icon: [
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
    'msapplication-TileColor': '#ffffff',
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
        {adsenseId && (
          <meta name="google-adsense-account" content={adsenseId} />
        )}
        {process.env.NODE_ENV === 'production' && gaId && (
          <GoogleAnalytics id={gaId} isNextJs />
        )}
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
