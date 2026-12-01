'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    AlertCircle,
    Check,
    Code2,
    Copy,
    Download,
    Eye,
    FileText,
    Info,
    Loader2,
    RotateCcw,
} from 'lucide-react';
import { formatFileSize } from '@/lib/workers/types';

interface WordToHtmlProps {
    file: File;
    onReset: () => void;
}

interface Stats {
    paragraphs: number;
    headings: number;
    tables: number;
    lists: number;
    characters: number;
    imagesDropped: number;
    nestedTables: number;
    ms: number;
}

type State =
    | { status: 'reading' }
    | { status: 'ready'; html: string; stats: Stats }
    | { status: 'error'; message: string };

type View = 'preview' | 'source';

const DOC_STYLE = `body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans SC",sans-serif;line-height:1.65;color:#1f2933;max-width:46rem;margin:2.5rem auto;padding:0 1.25rem}
h1,h2,h3,h4,h5,h6{line-height:1.25;margin:1.6em 0 .6em}
h1{font-size:2rem}h2{font-size:1.5rem}h3{font-size:1.25rem}
p,ul,ol,table{margin:0 0 1rem}
ul,ol{padding-left:1.4rem}
table{border-collapse:collapse;width:100%}
th,td{border:1px solid #cbd5e1;padding:.5rem .65rem;text-align:left;vertical-align:top}
th{background:#f8fafc}
a{color:#0f766e}`;

/** Preserve-order node helpers (fast-xml-parser with preserveOrder: true). */
type XNode = Record<string, unknown>;

function nodeOf(node: XNode): { tag: string; kids: XNode[]; attrs: Record<string, string> } | null {
    for (const key of Object.keys(node)) {
        if (key === ':@') continue;
        const value = node[key];
        return {
            tag: key,
            kids: Array.isArray(value) ? (value as XNode[]) : [],
            attrs: ((node[':@'] as Record<string, string>) ?? {}),
        };
    }
    return null;
}

function rawText(kids: XNode[]): string {
    let out = '';
    for (const kid of kids) {
        const value = kid['#text'];
        if (typeof value === 'string') out += value;
    }
    return out;
}

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function safeHref(target: string): string | null {
    const value = target.trim();
    if (!value) return null;
    if (value.startsWith('#')) return value;
    if (/^https?:/i.test(value)) return value;
    if (/^mailto:/i.test(value)) return value;
    return null;
}

interface Ctx {
    rels: Record<string, string>;
    numbering: Record<string, 'ol' | 'ul'>;
    /** styleId -> canonical style name, so localized ids still resolve. */
    styles: Record<string, string>;
    stats: Stats;
}

/** Walk run-level nodes and emit inline HTML. */
function walkRuns(nodes: XNode[], ctx: Ctx, out: string[]) {
    // Word writes links inserted through the dialog as HYPERLINK fields rather
    // than <w:hyperlink>, so the field markers are turned back into an anchor.
    let fieldLink: string | null = null;
    let linkOpen = false;

    for (const node of nodes) {
        const info = nodeOf(node);
        if (!info) continue;
        const { tag, kids, attrs } = info;

        if (tag === 'r') {
            let text = '';
            let bold = false;
            let italic = false;
            let underline = false;
            let strike = false;
            let openTag = '';
            let closeTag = '';
            for (const child of kids) {
                const inner = nodeOf(child);
                if (!inner) continue;
                if (inner.tag === 'rPr') {
                    for (const prop of inner.kids) {
                        const flag = nodeOf(prop);
                        if (!flag) continue;
                        if (flag.tag === 'b') bold = true;
                        if (flag.tag === 'i') italic = true;
                        if (flag.tag === 'u') underline = true;
                        if (flag.tag === 'strike') strike = true;
                    }
                } else if (inner.tag === 't') {
                    text += rawText(inner.kids);
                } else if (inner.tag === 'br') {
                    text += '\n';
                } else if (inner.tag === 'tab') {
                    text += '\t';
                } else if (inner.tag === 'fldChar') {
                    const type = String(inner.attrs['@_fldCharType'] ?? '');
                    if (type === 'separate' && fieldLink && !linkOpen) {
                        openTag = `<a href="${escapeHtml(fieldLink)}">`;
                        linkOpen = true;
                    } else if (type === 'end') {
                        if (linkOpen) closeTag = '</a>';
                        linkOpen = false;
                        fieldLink = null;
                    }
                } else if (inner.tag === 'instrText') {
                    const instruction = rawText(inner.kids);
                    const match = instruction.match(/HYPERLINK\s+"([^"]+)"/i);
                    if (match) fieldLink = safeHref(match[1]);
                } else if (inner.tag === 'drawing' || inner.tag === 'pict' || inner.tag === 'object') {
                    ctx.stats.imagesDropped += 1;
                }
            }
            if (!text) {
                if (openTag) out.push(openTag);
                if (closeTag) out.push(closeTag);
                continue;
            }
            let html = escapeHtml(text).replace(/\n/g, '<br>').replace(/\t/g, '&emsp;');
            if (strike) html = `<s>${html}</s>`;
            if (underline) html = `<u>${html}</u>`;
            if (italic) html = `<em>${html}</em>`;
            if (bold) html = `<strong>${html}</strong>`;
            out.push(`${openTag}${html}${closeTag}`);
        } else if (tag === 'hyperlink') {
            const relId = attrs['@_id'] ?? attrs['@_anchor'];
            const target = relId ? ctx.rels[relId] ?? (attrs['@_anchor'] ? `#${attrs['@_anchor']}` : '') : '';
            const href = target ? safeHref(target) : null;
            const buf: string[] = [];
            walkRuns(kids, ctx, buf);
            if (!buf.length) continue;
            out.push(href ? `<a href="${escapeHtml(href)}">${buf.join('')}</a>` : buf.join(''));
        } else if (tag === 'ins' || tag === 'smartTag' || tag === 'sdt' || tag === 'sdtContent' || tag === 'fldSimple' || tag === 'customXml') {
            walkRuns(kids, ctx, out);
        } else if (tag === 'del') {
            // Tracked deletions are intentionally dropped.
        }
    }
}

function headingLevel(kids: XNode[], styles: Record<string, string>): { level: number; isList: boolean; numId: string | null } {
    let level = 0;
    let isList = false;
    let numId: string | null = null;
    for (const child of kids) {
        const info = nodeOf(child);
        if (!info || info.tag !== 'pPr') continue;
        for (const prop of info.kids) {
            const item = nodeOf(prop);
            if (!item) continue;
            if (item.tag === 'pStyle') {
                // A Chinese-locale Word writes built-in headings as numeric style
                // ids ("2" for heading 1), so the id has to be resolved through
                // styles.xml before it means anything.
                const raw = String(item.attrs['@_val'] ?? '');
                const value = styles[raw] ?? raw;
                const match = value.match(/^heading\s*(\d)/i) ?? value.match(/^h(\d)$/i) ?? value.match(/^标题\s*(\d)/);
                if (match) level = Math.min(6, Math.max(1, Number(match[1])));
                if (/^title$/i.test(value)) level = 1;
            }
            if (item.tag === 'outlineLvl') {
                const depth = Number(item.attrs['@_val'] ?? 0);
                if (!level) level = Math.min(6, Math.max(1, depth + 1));
            }
            if (item.tag === 'numPr') {
                // numId="0" explicitly clears inherited numbering; treating it as
                // a list item turns ordinary paragraphs into stray bullets.
                let id: string | null = null;
                for (const detail of item.kids) {
                    const field = nodeOf(detail);
                    if (field && field.tag === 'numId') id = String(field.attrs['@_val'] ?? '');
                }
                if (id && id !== '0') {
                    isList = true;
                    numId = id;
                }
            }
        }
    }
    return { level, isList, numId };
}

function buildHtml(bodyKids: XNode[], ctx: Ctx): string {
    const out: string[] = [];
    let listTag: 'ol' | 'ul' | null = null;

    const closeList = () => {
        if (listTag) {
            out.push(`</${listTag}>`);
            listTag = null;
        }
    };

    for (const node of bodyKids) {
        const info = nodeOf(node);
        if (!info) continue;
        const { tag, kids } = info;

        if (tag === 'p') {
            const { level, isList, numId } = headingLevel(kids, ctx.styles);
            const buf: string[] = [];
            walkRuns(kids, ctx, buf);
            const content = buf.join('');
            const plain = content.replace(/<[^>]+>/g, '').trim();

            if (isList) {
                const kind = (numId && ctx.numbering[numId]) || 'ul';
                if (listTag && listTag !== kind) closeList();
                if (!listTag) {
                    listTag = kind;
                    out.push(`<${kind}>`);
                }
                ctx.stats.lists += 1;
                out.push(`<li>${content || '&nbsp;'}</li>`);
                if (plain) ctx.stats.paragraphs += 1;
                continue;
            }

            closeList();
            if (!plain) continue;
            ctx.stats.paragraphs += 1;
            if (level) {
                ctx.stats.headings += 1;
                out.push(`<h${level}>${content}</h${level}>`);
            } else {
                out.push(`<p>${content}</p>`);
            }
        } else if (tag === 'tbl') {
            closeList();
            const rows: string[] = [];
            for (const rowNode of kids) {
                const row = nodeOf(rowNode);
                if (!row || row.tag !== 'tr') continue;
                let headerRow = false;
                const cells: string[] = [];
                for (const cellNode of row.kids) {
                    const cell = nodeOf(cellNode);
                    if (!cell) continue;
                    if (cell.tag === 'trPr') {
                        if (JSON.stringify(cell.kids).includes('tblHeader')) headerRow = true;
                        continue;
                    }
                    if (cell.tag !== 'tc') continue;
                    let span = 1;
                    let merged = false;
                    const inner: string[] = [];
                    for (const partNode of cell.kids) {
                        const part = nodeOf(partNode);
                        if (!part) continue;
                        if (part.tag === 'tcPr') {
                            for (const prop of part.kids) {
                                const item = nodeOf(prop);
                                if (!item) continue;
                                if (item.tag === 'gridSpan') span = Number(item.attrs['@_val'] ?? 1) || 1;
                                if (item.tag === 'vMerge' && (item.attrs['@_val'] ?? 'continue') === 'continue') merged = true;
                            }
                        } else if (part.tag === 'p') {
                            const buf: string[] = [];
                            walkRuns(part.kids, ctx, buf);
                            const text = buf.join('');
                            if (text.replace(/<[^>]+>/g, '').trim()) inner.push(text);
                        } else if (part.tag === 'tbl') {
                            ctx.stats.nestedTables += 1;
                        }
                    }
                    if (merged) continue;
                    const name = headerRow ? 'th' : 'td';
                    const spanAttr = span > 1 ? ` colspan="${span}"` : '';
                    cells.push(`<${name}${spanAttr}>${inner.join('<br>') || '&nbsp;'}</${name}>`);
                }
                if (cells.length) rows.push(`<tr>${cells.join('')}</tr>`);
            }
            if (rows.length) {
                ctx.stats.tables += 1;
                out.push(`<table><tbody>${rows.join('')}</tbody></table>`);
            }
        } else if (tag === 'sdt') {
            // Block-level content controls wrap paragraphs in sdtContent.
            for (const child of kids) {
                const inner = nodeOf(child);
                if (inner && inner.tag === 'sdtContent') {
                    out.push(buildHtml(inner.kids, ctx));
                }
            }
        }
    }
    closeList();
    return out.filter(Boolean).join('\n');
}

/** numId -> ordered/unordered, read from numbering.xml with tolerant regexes. */
function readNumbering(xml: string): Record<string, 'ol' | 'ul'> {
    const abstractToFormat = new Map<string, string>();
    const abstractRe = /<(?:\w+:)?abstractNum\b[^>]*\b(?:\w+:)?abstractNumId="(\d+)"[\s\S]*?<(?:\w+:)?lvl\b[^>]*\b(?:\w+:)?ilvl="0"[^>]*>[\s\S]*?<(?:\w+:)?numFmt\b[^>]*\b(?:\w+:)?val="([A-Za-z]+)"/g;
    for (const match of xml.matchAll(abstractRe)) {
        abstractToFormat.set(match[1], match[2]);
    }
    const result: Record<string, 'ol' | 'ul'> = {};
    const numRe = /<(?:\w+:)?num\b[^>]*\b(?:\w+:)?numId="(\d+)"[^>]*>[\s\S]*?<(?:\w+:)?abstractNumId\b[^>]*\b(?:\w+:)?val="(\d+)"/g;
    for (const match of xml.matchAll(numRe)) {
        const format = abstractToFormat.get(match[2]);
        result[match[1]] = format === 'bullet' || format === 'none' ? 'ul' : 'ol';
    }
    return result;
}

/** styleId -> style name. Locale-specific ids ("2") carry the real name here. */
function readStyles(xml: string): Record<string, string> {
    const result: Record<string, string> = {};
    const styleRe = /<(?:\w+:)?style\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?style>/g;
    for (const block of xml.matchAll(styleRe)) {
        const id = block[1].match(/\b(?:\w+:)?styleId="([^"]+)"/);
        const name = block[2].match(/<(?:\w+:)?name\b[^>]*\b(?:\w+:)?val="([^"]+)"/);
        if (id && name) result[id[1]] = name[1];
    }
    return result;
}

function readRels(xml: string): Record<string, string> {
    const result: Record<string, string> = {};
    // Attribute order varies between producers, so pull Id and Target out of
    // each element separately instead of relying on their position.
    for (const element of xml.matchAll(/<Relationship\b[^>]*\/?>/g)) {
        const block = element[0];
        const id = block.match(/\bId="([^"]+)"/);
        const target = block.match(/\bTarget="([^"]+)"/);
        if (id && target) result[id[1]] = target[1].replace(/&amp;/g, '&');
    }
    return result;
}

export function WordToHtml({ file, onReset }: WordToHtmlProps) {
    const [state, setState] = useState<State>({ status: 'reading' });
    const [view, setView] = useState<View>('preview');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            setState({ status: 'reading' });
            const started = performance.now();
            try {
                const buffer = await file.arrayBuffer();
                const JSZip = (await import('jszip')).default;
                const { XMLParser } = await import('fast-xml-parser');
                const zip = await JSZip.loadAsync(buffer);

                const documentFile = zip.file('word/document.xml');
                if (!documentFile) {
                    throw new Error('This file has no word/document.xml, so it is not a .docx package. Legacy .doc files must be re-saved as .docx first.');
                }
                const documentXml = await documentFile.async('string');

                const relFile = zip.file('word/_rels/document.xml.rels');
                const numberingFile = zip.file('word/numbering.xml');
                const stylesFile = zip.file('word/styles.xml');
                const rels = relFile ? readRels(await relFile.async('string')) : {};
                const numbering = numberingFile ? readNumbering(await numberingFile.async('string')) : {};
                const styles = stylesFile ? readStyles(await stylesFile.async('string')) : {};

                const parser = new XMLParser({
                    ignoreAttributes: false,
                    attributeNamePrefix: '@_',
                    removeNSPrefix: true,
                    preserveOrder: true,
                    // Word splits a sentence into runs and relies on the leading
                    // and trailing spaces inside <w:t xml:space="preserve">.
                    // Trimming them would glue "Bold lead-in" to the next run.
                    trimValues: false,
                    parseTagValue: false,
                });
                const parsed = parser.parse(documentXml) as XNode[];
                const root = parsed.find((node) => nodeOf(node)?.tag === 'document');
                const body = root ? nodeOf(root)?.kids.find((node) => nodeOf(node)?.tag === 'body') : null;
                const bodyKids = body ? nodeOf(body)?.kids ?? [] : [];
                if (!bodyKids.length) {
                    throw new Error('The document body is empty, so there is nothing to convert.');
                }

                const stats: Stats = {
                    paragraphs: 0,
                    headings: 0,
                    tables: 0,
                    lists: 0,
                    characters: 0,
                    imagesDropped: 0,
                    nestedTables: 0,
                    ms: 0,
                };
                const html = buildHtml(bodyKids, { rels, numbering, styles, stats });
                stats.characters = html.replace(/<[^>]+>/g, '').length;
                stats.ms = Math.round(performance.now() - started);

                if (cancelled) return;
                if (!html.trim()) {
                    throw new Error('No readable text was found. The content may live in text boxes or images, which this converter does not extract.');
                }
                setState({ status: 'ready', html, stats });
            } catch (problem) {
                if (cancelled) return;
                setState({
                    status: 'error',
                    message: problem instanceof Error ? problem.message : 'This file could not be read as a .docx document.',
                });
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [file]);

    const handleCopy = useCallback(async () => {
        if (state.status !== 'ready') return;
        try {
            await navigator.clipboard.writeText(state.html);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setView('source');
        }
    }, [state]);

    const handleDownload = useCallback(() => {
        if (state.status !== 'ready') return;
        const heading = state.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        const plainTitle = heading ? heading[1].replace(/<[^>]+>/g, '').trim() : '';
        const doc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(plainTitle || file.name.replace(/\.docx$/i, ''))}</title>
<style>
${DOC_STYLE}
</style>
</head>
<body>
${state.html}
</body>
</html>
`;
        const url = URL.createObjectURL(new Blob([doc], { type: 'text/html;charset=utf-8' }));
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = file.name.replace(/\.docx$/i, '.html');
        anchor.click();
        URL.revokeObjectURL(url);
    }, [state, file.name]);

    if (state.status === 'error') {
        return (
            <Card className="border-destructive bg-destructive/5 p-6">
                <div className="flex items-start gap-4">
                    <AlertCircle className="h-6 w-6 shrink-0 text-destructive" />
                    <div className="flex-1 space-y-2">
                        <p className="font-semibold text-destructive">Could not convert this document</p>
                        <p className="text-sm text-muted-foreground">{state.message}</p>
                    </div>
                </div>
                <Button variant="outline" className="mt-4 gap-2" onClick={onReset}>
                    <RotateCcw className="h-4 w-4" />
                    Choose another file
                </Button>
            </Card>
        );
    }

    if (state.status === 'reading') {
        return (
            <Card className="p-8">
                <div className="flex items-center gap-4">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    <div>
                        <p className="font-semibold">Reading {file.name}</p>
                        <p className="text-sm text-muted-foreground">
                            Unpacking the document package and rebuilding its structure in this tab.
                        </p>
                    </div>
                </div>
            </Card>
        );
    }

    const { html, stats } = state;

    return (
        <div className="space-y-6">
            <Card className="p-6">
                <div className="flex flex-wrap items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h3 className="truncate font-semibold">{file.name}</h3>
                        <p className="text-sm text-muted-foreground">
                            {formatFileSize(file.size)} · converted in {stats.ms} ms
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" className="gap-2" onClick={handleCopy}>
                            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            {copied ? 'Copied' : 'Copy HTML'}
                        </Button>
                        <Button className="gap-2" onClick={handleDownload}>
                            <Download className="h-4 w-4" />
                            Download .html
                        </Button>
                        <Button variant="ghost" className="gap-2" onClick={onReset}>
                            <RotateCcw className="h-4 w-4" />
                            Change file
                        </Button>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {[
                        { label: 'Paragraphs', value: stats.paragraphs.toLocaleString() },
                        { label: 'Headings', value: stats.headings.toLocaleString() },
                        { label: 'Tables', value: stats.tables.toLocaleString() },
                        { label: 'List items', value: stats.lists.toLocaleString() },
                        { label: 'Characters', value: stats.characters.toLocaleString() },
                    ].map((item) => (
                        <div key={item.label} className="rounded-lg bg-muted/50 p-3 text-center">
                            <p className="text-xs text-muted-foreground">{item.label}</p>
                            <p className="mt-1 text-lg font-semibold">{item.value}</p>
                        </div>
                    ))}
                </div>

                {(stats.imagesDropped > 0 || stats.nestedTables > 0) && (
                    <p className="mt-4 text-sm text-amber-700 dark:text-amber-500">
                        {stats.imagesDropped > 0 && `${stats.imagesDropped} image${stats.imagesDropped === 1 ? '' : 's'} removed. `}
                        {stats.nestedTables > 0 && `${stats.nestedTables} nested table${stats.nestedTables === 1 ? '' : 's'} flattened.`}
                    </p>
                )}
            </Card>

            <Card className="overflow-hidden">
                <div className="flex items-center gap-2 border-b bg-muted/30 p-3">
                    <span className="text-sm font-medium">Result</span>
                    <div className="ml-auto flex rounded-md border p-0.5 text-xs">
                        <button
                            onClick={() => setView('preview')}
                            className={`flex items-center gap-1 rounded px-2 py-1 ${view === 'preview' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
                        >
                            <Eye className="h-3 w-3" />
                            Preview
                        </button>
                        <button
                            onClick={() => setView('source')}
                            className={`flex items-center gap-1 rounded px-2 py-1 ${view === 'source' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
                        >
                            <Code2 className="h-3 w-3" />
                            HTML
                        </button>
                    </div>
                </div>
                {view === 'source' ? (
                    <pre className="max-h-[520px] overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-xs">
                        {html}
                    </pre>
                ) : (
                    <div
                        data-testid="word-preview"
                        className="max-h-[520px] overflow-auto p-4 text-sm [&_a]:text-primary [&_a]:underline [&_h1]:mt-4 [&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_table]:my-3 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:px-2 [&_td]:py-1 [&_td]:align-top [&_th]:border [&_th]:bg-muted [&_th]:px-2 [&_th]:py-1 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5"
                        dangerouslySetInnerHTML={{ __html: html }}
                    />
                )}
            </Card>

            <Card className="border-dashed p-4">
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="space-y-1">
                        <p>
                            Kept: heading levels, paragraphs, bold, italic, underline, strikethrough,
                            bullet and numbered lists, tables with merged cells and external links.
                        </p>
                        <p>
                            Dropped: colours, fonts, page layout, headers and footers, footnotes,
                            comments, tracked changes, text boxes and embedded images.
                        </p>
                        <p>
                            Only .docx packages are read. A legacy .doc file has to be re-saved as .docx
                            in a word processor before it can be opened here.
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
