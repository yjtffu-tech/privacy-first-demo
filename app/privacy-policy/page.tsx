import type { Metadata } from 'next';
import { Shield, Lock, Eye, Server } from 'lucide-react';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${SITE_NAME} handles data. Your files are processed in your browser and are not uploaded to our servers.`,
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: `How ${SITE_NAME} handles data.`,
    images: [{
      url: `/api/og?title=${encodeURIComponent('Privacy Policy')}&description=${encodeURIComponent(`How ${SITE_NAME} handles data.`)}&category=web`,
      width: 1200,
      height: 630,
      alt: `Privacy Policy | ${SITE_NAME}`,
    }],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 mb-6">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Privacy Policy</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              What happens to your files and what data this website receives.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">Last updated: November 29, 2026</p>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="prose max-w-none">
            <div className="not-prose mb-12">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-card p-6">
                  <Lock className="h-8 w-8 text-green-600 mb-3" />
                  <h3 className="font-semibold">File Processing</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your files are processed in your browser and are not uploaded to our servers.
                  </p>
                </div>
                <div className="rounded-xl border bg-card p-6">
                  <Eye className="h-8 w-8 text-blue-600 mb-3" />
                  <h3 className="font-semibold">No Analytics or Ads</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    This site does not load analytics, advertising or third-party tracking scripts.
                  </p>
                </div>
                <div className="rounded-xl border bg-card p-6">
                  <Server className="h-8 w-8 text-purple-600 mb-3" />
                  <h3 className="font-semibold">Hosting Requests</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Your browser still makes ordinary requests to load pages and assets.
                  </p>
                </div>
              </div>
            </div>

            <h2>1. Introduction</h2>
            <p>
              Welcome to {SITE_NAME}. This policy explains what data this website receives and how files are handled. It applies to this website only. The site operator is Individual Hobbyist.
            </p>

            <h2>2. How Files Are Handled</h2>
            <p>
              Your files are processed in your browser and are not uploaded to our servers. Processing uses browser APIs such as Web Workers and Canvas; the output is generated on your device. We do not store your files and we have no access to their contents. Closing the tab clears the in-memory copies.
            </p>

            <h2>3. Information We Do Not Collect</h2>
            <ul>
              <li><strong>File contents:</strong> we do not upload, store, or inspect the files you process.</li>
              <li><strong>Accounts:</strong> no account, email address, or personal profile is required.</li>
              <li><strong>Usage analytics:</strong> we do not run product analytics or record which tools you use.</li>
              <li><strong>Advertising identifiers:</strong> no advertising network is active on this site.</li>
            </ul>

            <h2>4. Information Received by Hosting Providers</h2>
            <p>
              Like any website, this site is delivered over the network. Your browser requests HTML, JavaScript, CSS and images from our hosting provider and CDN. Those providers may process standard request data such as your IP address, user agent, requested URL and timestamp in their access logs. This is necessary to serve the site.
            </p>

            <h2>5. Third-Party Assets</h2>
            <p>
              No tool in the current release loads a script, stylesheet or WebAssembly engine from a third-party host. The FFmpeg WebAssembly engine used by the video tools is served from this site at <code>/ffmpeg-core/</code>, and the Monaco editor used by the code and JSON tools is served from this site at <code>/monaco/vs/</code>. Both are fetched from our hosting provider like any other site asset; no request is made to unpkg.com or cdn.jsdelivr.net.
            </p>

            <h2>6. Local Storage</h2>
            <p>
              If you pick a light or dark theme, we store that single preference in your browser&apos;s local storage under the key <code>theme</code>. Nothing is written before you make that choice. This value stays in your browser and is not transmitted to us. We do not set analytics or advertising cookies. For details, see the <a href="/cookie-policy">Cookie Policy</a>.
            </p>

            <h2>7. Search Console Verification</h2>
            <p>
              If a search-console verification token is configured for this deployment, it is served as a static HTML meta tag. It is not used to identify or track individual visitors.
            </p>

            <h2>8. Children&apos;s Privacy</h2>
            <p>
              This service is not directed at children under 13. We do not knowingly collect information from children.
            </p>

            <h2>9. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>use the tools without providing personal information;</li>
              <li>clear browser local storage at any time to reset preferences;</li>
              <li>contact us with privacy questions at {CONTACT_EMAIL}.</li>
            </ul>

            <h2>10. Open Source Licenses</h2>
            <p>
              This site is built on open source software. The packages included in this build, their versions and their license texts are published at <a href="/licenses">/licenses</a>. The GPL-2.0-or-later FFmpeg WebAssembly core used by video tools is served from this site&apos;s own origin at <code>/ffmpeg-core/</code>, not from a third-party CDN; its attribution and source offer are recorded there.
            </p>

            <h2>11. Changes to This Policy</h2>
            <p>
              We may update this policy and will post the revised version on this page with a new &quot;Last updated&quot; date.
            </p>

            <h2>12. Contact Us</h2>
            <p>
              Questions about this policy: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
