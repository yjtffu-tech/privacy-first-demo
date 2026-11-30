import type { Metadata } from 'next';
import { Cookie, CheckCircle, XCircle } from 'lucide-react';
import { SITE_NAME } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `Cookies and local storage used by ${SITE_NAME}.`,
  alternates: { canonical: '/cookie-policy' },
  openGraph: {
    title: `Cookie Policy | ${SITE_NAME}`,
    description: `Cookies and local storage used by ${SITE_NAME}.`,
    images: [{
      url: `/api/og?title=${encodeURIComponent('Cookie Policy')}&description=${encodeURIComponent(`Cookies and local storage used by ${SITE_NAME}.`)}&category=web`,
      width: 1200,
      height: 630,
      alt: `Cookie Policy | ${SITE_NAME}`,
    }],
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 mb-6">
              <Cookie className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Cookie Policy</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Which cookies and browser storage this website uses.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: November 29, 2026</p>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="prose max-w-none">
            <div className="not-prose mb-12">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border bg-card p-6">
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-green-600">
                    <CheckCircle className="h-5 w-5" /> What We Use
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Browser local storage for the theme preference, written only after you pick one</li>
                    <li>• Ordinary request logs from the hosting provider</li>
                  </ul>
                </div>
                <div className="rounded-xl border bg-card p-6">
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-red-600">
                    <XCircle className="h-5 w-5" /> What We Do Not Use
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Analytics cookies</li>
                    <li>• Advertising or remarketing cookies</li>
                    <li>• Cross-site tracking or social pixels</li>
                    <li>• A consent banner (there is nothing to consent to)</li>
                  </ul>
                </div>
              </div>
            </div>

            <h2>Cookies</h2>
            <p>
              This release does not set cookies. Analytics and advertising scripts are not part of this release.
            </p>

            <h2>Local Storage</h2>
            <p>
              If you pick a light or dark theme, the site stores that single preference in browser local storage under the key <code>theme</code>. Nothing is written before you make that choice. It stays in your browser and is not transmitted to us. You can remove it at any time through your browser&apos;s site-data settings.
            </p>

            <h2>Search Console Verification</h2>
            <p>
              When configured, a verification token is served as a static meta tag. It is not a cookie and does not identify visitors.
            </p>

            <h2>Request Logs</h2>
            <p>
              To deliver pages and assets, our hosting provider and CDN receive standard HTTP request data (IP address, user agent, requested path and timestamp). No file content is included in these requests.
            </p>

            <h2>Changes and Contact</h2>
            <p>
              Changes will be posted here with a new date. Questions: <a href="/contact">Contact page</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
