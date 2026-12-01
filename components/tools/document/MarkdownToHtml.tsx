'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    AlertCircle,
    ArrowRightLeft,
    Check,
    Copy,
    Download,
    FileText,
    Loader2,
    RotateCcw,
    Upload,
} from 'lucide-react';

type View = 'preview' | 'source';

const ACCEPTED = ['.md', '.markdown', '.txt', '.text'];
const MAX_BYTES = 5 * 1024 * 1024;

const SAMPLE = `# Release notes

Pasted Markdown is converted **as you type**, with GFM tables and task lists.

| Item | Owner | Status |
| --- | --- | --- |
| Pricing page | Lin | Shipped |
| Supplier import | Wei | In review |

- [x] Heading, list and table support
- [ ] Anything else you need

> Links are kept, raw HTML is cleaned up.`;

const DOC_STYLE = `body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans SC",sans-serif;line-height:1.65;color:#1f2933;max-width:46rem;margin:2.5rem auto;padding:0 1.25rem}
h1,h2,h3,h4,h5,h6{line-height:1.25;margin:1.6em 0 .6em}
h1{font-size:2rem}h2{font-size:1.5rem}h3{font-size:1.25rem}
p,ul,ol,blockquote,table,pre{margin:0 0 1rem}
ul,ol{padding-left:1.4rem}
blockquote{border-left:3px solid #cbd5e1;margin-left:0;padding:.25rem 0 .25rem 1rem;color:#52606d}
code{background:#f1f5f9;border-radius:4px;padding:.15em .35em;font-size:.9em}
pre{background:#0f172a;color:#e2e8f0;border-radius:8px;padding:1rem;overflow:auto}
pre code{background:none;color:inherit;padding:0}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid #cbd5e1;padding:.5rem .65rem;text-align:left}
th{background:#f8fafc}
img{max-width:100%;height:auto}
a{color:#0f766e}
hr{border:0;border-top:1px solid #e2e8f0;margin:2rem 0}`;

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function documentTitle(html: string, fallback: string) {
    const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if (!heading) return fallback;
    const text = heading[1].replace(/<[^>]+>/g, '').trim();
    return text || fallback;
}

/* A Markdown file can point at any host, so an <img> in a pasted document is a
   request to a third party the moment the preview renders it: the server behind
   it learns the reader's IP address and when the page was opened. Remote images
   therefore render as a placeholder by default. Relative paths never resolve to
   the reader's own file, so they stay placeholders whatever the switch says. */

type ImageCounts = { remote: number; local: number; shown: number };

const PLACEHOLDER_BOX =
    'display:flex;flex-direction:column;gap:.2rem;margin:.25rem 0 .75rem;padding:.6rem .75rem;' +
    'border:1px dashed var(--border,#cbd5e1);border-radius:8px;background:var(--muted,#f8fafc);' +
    'font-size:.78rem;line-height:1.5;color:var(--muted-foreground,#52606d);word-break:break-word';
const PLACEHOLDER_TITLE = 'font-weight:600;color:var(--foreground,#1f2933)';
const PLACEHOLDER_URL = 'font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.72rem;word-break:break-all';
const PLACEHOLDER_ALT = 'font-style:italic;color:var(--foreground,#1f2933)';

function isRemote(src: string) {
    return /^https?:\/\//i.test(src) || /^\/\//.test(src);
}

function isInlineImage(src: string) {
    return /^data:image\//i.test(src);
}

function buildPlaceholder(src: string, alt: string, remote: boolean) {
    const box = document.createElement('span');
    box.setAttribute('style', PLACEHOLDER_BOX);
    box.setAttribute('data-md-image', remote ? 'remote' : 'local');
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', alt || src);

    const title = document.createElement('span');
    title.setAttribute('style', PLACEHOLDER_TITLE);
    title.textContent = remote ? 'Remote image, not loaded' : 'Relative image path, not loaded';
    box.appendChild(title);

    if (alt) {
        const caption = document.createElement('span');
        caption.setAttribute('style', PLACEHOLDER_ALT);
        caption.textContent = alt;
        box.appendChild(caption);
    }

    const url = document.createElement('span');
    url.setAttribute('style', PLACEHOLDER_URL);
    url.textContent = src.length > 180 ? `${src.slice(0, 180)}…` : src;
    if (src) box.appendChild(url);

    const note = document.createElement('span');
    note.textContent = remote
        ? 'Showing it would tell that server your IP address and when this page was opened.'
        : 'A relative path points at a folder next to the file, not at this page, so there is nothing to fetch here.';
    box.appendChild(note);

    return box;
}

/** Swap every <img> for a placeholder unless it is self-contained or allowed. */
function rewriteImages(html: string, allowRemote: boolean): { html: string; counts: ImageCounts } {
    // A detached div still starts the image requests this function exists to
    // prevent, so the tree is built in a DOMParser document, which loads
    // nothing until the markup is inserted into the page.
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const counts: ImageCounts = { remote: 0, local: 0, shown: 0 };

    for (const img of Array.from(doc.body.querySelectorAll('img'))) {
        const src = (img.getAttribute('src') ?? '').trim();
        const alt = (img.getAttribute('alt') ?? '').trim();

        if (isInlineImage(src)) {
            img.removeAttribute('srcset');
            counts.shown += 1;
            continue;
        }
        const remote = isRemote(src);
        if (remote && allowRemote) {
            // Keep the image but tell the host as little as possible.
            img.setAttribute('referrerpolicy', 'no-referrer');
            img.setAttribute('loading', 'lazy');
            img.removeAttribute('srcset');
            counts.shown += 1;
            continue;
        }
        img.replaceWith(buildPlaceholder(src, alt, remote));
        if (remote) counts.remote += 1;
        else counts.local += 1;
    }

    return { html: doc.body.innerHTML, counts };
}

export function MarkdownToHtml() {
    const [input, setInput] = useState('');
    const [html, setHtml] = useState('');
    const [previewHtml, setPreviewHtml] = useState('');
    const [images, setImages] = useState<ImageCounts>({ remote: 0, local: 0, shown: 0 });
    const [loadRemote, setLoadRemote] = useState(false);
    const [view, setView] = useState<View>('preview');
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [busy, setBusy] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    // Convert on a short debounce so a large paste is parsed once, not on every
    // keystroke. Both libraries load on demand: the page ships without them.
    useEffect(() => {
        const source = input.trim();
        if (!source) {
            setHtml('');
            setPreviewHtml('');
            setImages({ remote: 0, local: 0, shown: 0 });
            setError(null);
            return;
        }
        let cancelled = false;
        const timer = setTimeout(async () => {
            setBusy(true);
            try {
                const { marked } = await import('marked');
                const module = await import('dompurify');
                const purify = module.default;
                const rendered = await marked.parse(source, { gfm: true, breaks: false, async: true });
                const cleaned = purify.sanitize(rendered, {
                    FORBID_TAGS: ['style', 'script', 'iframe', 'object', 'embed', 'form'],
                    FORBID_ATTR: ['style', 'onerror', 'onload'],
                });
                // Two variants from one parse: the blocked one is the output
                // that gets copied and downloaded, the other only feeds the
                // preview when the reader opts in.
                const blocked = rewriteImages(cleaned, false);
                const live = rewriteImages(cleaned, true);
                if (cancelled) return;
                setHtml(blocked.html);
                setPreviewHtml(live.html);
                setImages(blocked.counts);
                setError(null);
            } catch (problem) {
                if (cancelled) return;
                setError(problem instanceof Error ? problem.message : 'Could not parse this Markdown.');
            } finally {
                if (!cancelled) setBusy(false);
            }
        }, 300);
        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [input]);

    const handleFile = useCallback(async (file: File) => {
        if (file.size > MAX_BYTES) {
            setError(`That file is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is 5 MB.`);
            return;
        }
        const extension = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`;
        if (!ACCEPTED.includes(extension)) {
            setError(`Unsupported extension ${extension}. Use .md, .markdown or .txt.`);
            return;
        }
        setInput(await file.text());
        setError(null);
    }, []);

    const handleCopy = useCallback(async () => {
        if (!html) return;
        try {
            await navigator.clipboard.writeText(html);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setError('The clipboard is blocked by this browser. Select the source and copy manually.');
        }
    }, [html]);

    const handleDownload = useCallback(() => {
        if (!html) return;
        const doc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(documentTitle(html, 'Converted Markdown'))}</title>
<style>
${DOC_STYLE}
</style>
</head>
<body>
${html}
</body>
</html>
`;
        const url = URL.createObjectURL(new Blob([doc], { type: 'text/html;charset=utf-8' }));
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'converted.html';
        anchor.click();
        URL.revokeObjectURL(url);
    }, [html]);

    const handleReset = useCallback(() => {
        setInput('');
        setHtml('');
        setPreviewHtml('');
        setImages({ remote: 0, local: 0, shown: 0 });
        setLoadRemote(false);
        setError(null);
        if (fileRef.current) fileRef.current.value = '';
    }, []);

    return (
        <div className="w-full">
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <Button variant="outline" className="gap-2" onClick={() => fileRef.current?.click()}>
                    <Upload className="h-4 w-4" />
                    Open a .md file
                </Button>
                <input
                    ref={fileRef}
                    type="file"
                    accept={ACCEPTED.join(',')}
                    className="hidden"
                    onChange={(event) => {
                        const file = event.target.files?.[0];
                        if (file) void handleFile(file);
                    }}
                />
                <Button variant="ghost" className="gap-2" onClick={() => setInput(SAMPLE)}>
                    <FileText className="h-4 w-4" />
                    Load a sample
                </Button>
                <Button variant="ghost" className="gap-2" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4" />
                    Clear
                </Button>
                <span className="ml-auto text-xs text-muted-foreground">
                    {input.length.toLocaleString()} characters in
                </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <Card className="flex flex-col overflow-hidden">
                    <div className="flex items-center gap-2 border-b bg-muted/30 p-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Markdown</span>
                    </div>
                    <textarea
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        spellCheck={false}
                        placeholder="# Paste or type Markdown here&#10;&#10;- Lists, **bold**, tables and links all work"
                        className="min-h-[360px] flex-1 resize-y border-0 bg-transparent p-4 font-mono text-sm outline-none"
                    />
                </Card>

                <Card className="flex flex-col overflow-hidden">
                    <div className="flex items-center gap-2 border-b bg-muted/30 p-3">
                        <ArrowRightLeft className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">HTML</span>
                        {busy && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
                        <div className="ml-auto flex items-center gap-1">
                            <div className="mr-2 flex rounded-md border p-0.5 text-xs">
                                <button
                                    onClick={() => setView('preview')}
                                    className={`rounded px-2 py-1 ${view === 'preview' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
                                >
                                    Preview
                                </button>
                                <button
                                    onClick={() => setView('source')}
                                    className={`rounded px-2 py-1 ${view === 'source' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
                                >
                                    Source
                                </button>
                            </div>
                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy} disabled={!html} title="Copy HTML">
                                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleDownload} disabled={!html} title="Download HTML file">
                                <Download className="h-3.5 w-3.5" />
                            </Button>
                        </div>
                    </div>

                    <div className="min-h-[360px] flex-1 overflow-auto">
                        {error ? (
                            <div className="flex items-start gap-3 p-4 text-sm text-destructive">
                                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        ) : !html ? (
                            <p className="p-4 text-sm text-muted-foreground">
                                Output appears here as soon as there is something to convert.
                            </p>
                        ) : view === 'source' ? (
                            <pre className="whitespace-pre-wrap break-words p-4 font-mono text-xs">{html}</pre>
                        ) : (
                            <div
                                data-testid="markdown-preview"
                                className="p-4 text-sm [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-3 [&_blockquote]:text-muted-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_h1]:mt-5 [&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_hr]:my-4 [&_img]:max-w-full [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_pre]:overflow-auto [&_pre]:rounded-lg [&_pre]:bg-slate-900 [&_pre]:p-3 [&_pre]:text-xs [&_pre]:text-slate-100 [&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:px-2 [&_td]:py-1 [&_th]:border [&_th]:bg-muted [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5"
                                dangerouslySetInnerHTML={{ __html: loadRemote && previewHtml ? previewHtml : html }}
                            />
                        )}
                    </div>
                </Card>
            </div>

            {images.remote > 0 && (
                <label className="mt-4 flex items-start gap-3 rounded-lg border bg-muted/30 p-3 text-sm">
                    <input
                        type="checkbox"
                        checked={loadRemote}
                        onChange={(event) => setLoadRemote(event.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-input"
                    />
                    <span>
                        <span className="font-medium">Load remote images in the preview</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                            {images.remote === 1
                                ? 'One image in this document sits on another server.'
                                : `${images.remote} images in this document sit on other servers.`}{' '}
                            Fetching them tells those servers your IP address and when you opened
                            this page. They stay as placeholders until you tick this box, and the
                            HTML you copy or download keeps the placeholders either way.
                        </span>
                    </span>
                </label>
            )}

            {images.local > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                    {images.local === 1 ? 'One image uses a' : `${images.local} images use`} relative
                    path. Those point at a folder beside your Markdown file, not at this page, so
                    they stay as placeholders.
                </p>
            )}

            <p className="mt-4 text-xs text-muted-foreground">
                Raw HTML inside the Markdown is sanitised before it reaches the preview, so pasted
                widgets and event handlers are removed. Scripts are never executed on this page, and
                images that point at another server are replaced with a placeholder that keeps the
                address visible, in the preview and in the downloaded file.
            </p>
        </div>
    );
}
