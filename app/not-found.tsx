import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

// 404 template. Kept server-rendered with real metadata so a mistyped URL
// still returns a titled, crawlable page instead of a bare shell.
export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description:
    'This page does not exist. Browse the full list of free browser-based tools, or head back to the homepage.',
  robots: { index: false, follow: true },
};

const suggestions = [
  { href: '/tools/image', label: 'Image Tools', hint: 'Convert, compress, resize' },
  { href: '/tools/pdf', label: 'Document Tools', hint: 'Merge, split, compress PDF' },
  { href: '/tools/text', label: 'Text Tools', hint: 'Count, diff, format' },
  { href: '/tools/json', label: 'JSON Tools', hint: 'Format, validate, compare' },
  { href: '/tools/date', label: 'Date & Time', hint: 'Timestamps, durations' },
  { href: '/tools/crypto', label: 'Crypto & Security', hint: 'Hashes, passwords, UUIDs' },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl text-balance">
        This page does not exist
      </h1>
      <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
        The address may be mistyped, or the page may have moved. Every tool lives under{' '}
        <Link href="/tools" className="font-medium text-foreground underline underline-offset-4">
          /tools
        </Link>
        , and nothing else on the site requires an account.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Browse all 119 tools
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to homepage
        </Link>
      </div>

      <h2 className="mt-12 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Popular categories
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {suggestions.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-lg border p-4 transition-colors hover:bg-muted/50"
            >
              <span className="block text-sm font-medium">{item.label}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{item.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
