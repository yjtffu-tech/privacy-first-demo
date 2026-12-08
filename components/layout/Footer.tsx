'use client';

import Link from 'next/link';
import { Shield, Heart } from 'lucide-react';
import { toolIndex } from '@/lib/tool-index';
import { SITE_NAME } from '@/lib/site-config';

// Footer link groups. Kept to five per column and spread across every
// category on purpose: a footer that only lists image converters funnels the
// whole site's internal link equity into a handful of pages and leaves the
// audio, video, date and web tools with almost no internal references.
type FooterTool = { name: string; href: string; hot?: boolean };

const footerColumns: { heading: string; links: FooterTool[] }[] = [
  {
    heading: '🔥 Popular Tools',
    links: [
      { name: 'JPG to PNG', href: '/tools/image/jpg-to-png', hot: true },
      { name: 'PNG to JPG', href: '/tools/image/png-to-jpg', hot: true },
      { name: 'Image Resizer', href: '/tools/image/image-resizer', hot: true },
      { name: 'PDF Compressor', href: '/tools/pdf/pdf-compress', hot: true },
      { name: 'Merge PDF', href: '/tools/pdf/pdf-merge' },
    ],
  },
  {
    heading: 'Image Tools',
    links: [
      { name: 'JPG to WebP', href: '/tools/image/jpg-to-webp' },
      { name: 'PNG to WebP', href: '/tools/image/png-to-webp' },
      { name: 'SVG to PNG', href: '/tools/image/svg-to-png' },
      { name: 'GIF to PNG', href: '/tools/image/gif-to-png' },
      { name: 'BMP to PNG', href: '/tools/image/bmp-to-png' },
    ],
  },
  {
    heading: 'Document Tools',
    links: [
      { name: 'Split PDF', href: '/tools/pdf/pdf-split' },
      { name: 'PDF to PNG', href: '/tools/pdf/pdf-to-png' },
      { name: 'Unlock PDF', href: '/tools/pdf/pdf-unlock' },
      { name: 'Rotate PDF', href: '/tools/pdf/pdf-rotate' },
      { name: 'Add Page Numbers', href: '/tools/pdf/pdf-page-numbers' },
    ],
  },
  {
    heading: 'Developer Tools',
    links: [
      { name: 'JSON Formatter', href: '/tools/json/json-formatter' },
      { name: 'JSON Comparison', href: '/tools/json/json-comparison' },
      { name: 'JSON to CSV', href: '/tools/json/json-to-csv' },
      { name: 'Base64 Encoder', href: '/tools/crypto/base64-encoder' },
      { name: 'MD5 Generator', href: '/tools/crypto/md5-generator' },
    ],
  },
  {
    heading: 'Everyday Tools',
    links: [
      { name: 'Word Counter', href: '/tools/text/word-counter' },
      { name: 'Text Diff', href: '/tools/text/text-diff' },
      { name: 'Unix Timestamp', href: '/tools/date/unix-timestamp' },
      { name: 'Time Zone Converter', href: '/tools/date/time-zone-converter' },
      { name: 'Trim Audio', href: '/tools/audio/trim-audio' },
    ],
  },
];

// Category hubs. Replacing the old `?from=` / `?to=` chips keeps every
// category one click from any page without linking parameterised, non-canonical
// URLs sitewide.
const categoryLinks = [
  { name: 'Image Tools', href: '/tools/image' },
  { name: 'PDF Tools', href: '/tools/pdf' },
  { name: 'Text Tools', href: '/tools/text' },
  { name: 'JSON Tools', href: '/tools/json' },
  { name: 'Date & Time Tools', href: '/tools/date' },
  { name: 'Crypto & Security Tools', href: '/tools/crypto' },
  { name: 'Web & Code Tools', href: '/tools/web' },
  { name: 'Audio Tools', href: '/tools/audio' },
  { name: 'Video Tools', href: '/tools/video' },
];

const discoveryLinks = [
  { name: 'All Tools', href: '/tools' },
  { name: 'Alternatives to Paid Tools', href: '/alternatives' },
];

const companyLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms of Service', href: '/terms-of-service' },
  { name: 'Cookie Policy', href: '/cookie-policy' },
  { name: 'Credits', href: '/credits' },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-7">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-600 to-orange-500">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">{SITE_NAME}</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-md">
              Free browser-based tools. Your files are processed in your browser and are not uploaded to our servers. No accounts required.
            </p>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-xs text-green-700 dark:text-green-400">
                <Shield className="h-3 w-3" />
                Private by Design
              </div>
              <div className="flex items-center gap-2 rounded-full bg-blue-100 dark:bg-blue-900/30 px-3 py-1 text-xs text-blue-700 dark:text-blue-400">
                <span className="font-medium">{toolIndex.length}+</span> Free Tools
              </div>
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2">
                {column.links.map((tool) => (
                  <li key={tool.href}>
                    <Link
                      href={tool.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                    >
                      {tool.name}
                      {tool.hot && <span className="text-[10px] bg-red-500 text-white px-1 rounded">HOT</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SEO Keywords Section - Quick Access to All Tool Types */}
        <div className="mt-12 pt-8 border-t">
          <h3 className="text-sm font-semibold text-center mb-6">Browse by Category</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {[...categoryLinks, ...discoveryLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1 text-xs rounded-full bg-muted hover:bg-muted/80 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* SEO Content Section */}
        <div className="mt-12 pt-8 border-t">
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h4 className="font-semibold text-sm">Why Browser-Based?</h4>
              <p className="mt-2 text-xs text-muted-foreground">
                Many tools use Web Workers and Canvas APIs to process files in your browser.
                File processing does not upload your images or documents to our servers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm">Supported Formats</h4>
              <p className="mt-2 text-xs text-muted-foreground">
                Convert between JPG, PNG, WebP, GIF, BMP, SVG, and ICO formats.
                Compress and manipulate PDFs. Format JSON, convert timestamps, and more.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm">After the Page Loads</h4>
              <p className="mt-2 text-xs text-muted-foreground">
                The page needs an internet connection to load. After loading, file processing runs locally in your browser.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Leyunke Tools. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {companyLinks.map((link, index) => (
                <span key={link.name} className="flex items-center gap-4">
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                  {index < companyLinks.length - 1 && (
                    <span className="text-muted-foreground/50 hidden sm:inline">•</span>
                  )}
                </span>
              ))}
            </div>

            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> for privacy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
