'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    AlertCircle,
    RotateCcw,
    FileSpreadsheet,
    Download,
    Loader2,
    Table2,
    Info,
} from 'lucide-react';
import { formatFileSize } from '@/lib/workers/types';

interface ExcelToCsvProps {
    file: File;
    onReset: () => void;
}

type Delimiter = ',' | ';' | '\t';

/** Raw keeps the number as a number; display keeps the cell's number format. */
type ValueMode = 'raw' | 'display';

interface SheetView {
    csv: string;
    rows: string[][];
    rowCount: number;
    colCount: number;
}

type State =
    | { status: 'reading' }
    | { status: 'ready' }
    | { status: 'error'; message: string };

const PREVIEW_ROWS = 25;
const PREVIEW_COLS = 12;
const CELL_LIMIT = 40;

const DELIMITERS: { value: Delimiter; label: string; hint: string }[] = [
    { value: ',', label: 'Comma', hint: ',  — most spreadsheet and database imports' },
    { value: ';', label: 'Semicolon', hint: ';  — locales that use a comma as decimal mark' },
    { value: '\t', label: 'Tab', hint: 'tab  — paste-ready for spreadsheet columns' },
];

function safeName(raw: string, fallback: string) {
    const cleaned = raw.replace(/[\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim();
    return cleaned || fallback;
}

function baseName(fileName: string) {
    return fileName.replace(/\.[^.]+$/, '');
}

function clip(value: string) {
    return value.length > CELL_LIMIT ? `${value.slice(0, CELL_LIMIT)}…` : value;
}

type Cell = import('xlsx').CellObject;
type Sheet = import('xlsx').WorkSheet;

const DATE_LIKE = /[ymdhs]/i;
// Built-in number format ids that mean "this number is a date or a time".
const DATE_FORMAT_IDS = new Set([
    14, 15, 16, 17, 18, 19, 20, 21, 22, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 45, 46, 47, 50, 51,
    52, 53, 54, 55, 56, 57, 58,
]);

/** A date or time cell: its raw serial number means nothing to a reader. */
function isDateCell(cell: Cell) {
    if (cell.t === 'd') return true;
    if (cell.t !== 'n') return false;
    if (typeof cell.z === 'string' && DATE_LIKE.test(cell.z)) return true;
    if (typeof cell.z === 'number' && DATE_FORMAT_IDS.has(cell.z)) return true;
    return typeof cell.w === 'string' && /^\d{4}[-/年]\d{1,2}[-/月]/.test(cell.w);
}

/** One cell as text, following the chosen value mode. */
function cellText(cell: Cell | undefined, mode: ValueMode): string {
    if (!cell) return '';
    if (mode === 'display') return cell.w ?? '';
    // Dates keep their label instead of turning into a serial like 46327.
    if (isDateCell(cell)) return cell.w ?? String(cell.v ?? '');
    if (cell.v === undefined || cell.v === null) return '';
    if (typeof cell.v === 'boolean') return cell.v ? 'TRUE' : 'FALSE';
    return String(cell.v);
}

/** Every populated row of the sheet as plain strings, skipping empty rows. */
function toMatrix(sheet: Sheet, mode: ValueMode): string[][] {
    const ref = sheet['!ref'];
    if (!ref) return [];
    const range = decodeRange(ref);
    const rows: string[][] = [];
    for (let r = range.s.r; r <= range.e.r; r += 1) {
        const row: string[] = [];
        for (let c = range.s.c; c <= range.e.c; c += 1) {
            const address = encodeCell(r, c);
            row.push(cellText(sheet[address] as Cell | undefined, mode));
        }
        while (row.length && row[row.length - 1] === '') row.pop();
        if (row.length) rows.push(row);
    }
    return rows;
}

function decodeRange(ref: string) {
    const [from, to = from] = ref.split(':');
    const parse = (a: string) => {
        const match = a.match(/^([A-Z]+)(\d+)$/i);
        if (!match) return { r: 0, c: 0 };
        let c = 0;
        for (const ch of match[1].toUpperCase()) c = c * 26 + (ch.charCodeAt(0) - 64);
        return { r: Number(match[2]) - 1, c: c - 1 };
    };
    return { s: parse(from), e: parse(to) };
}

function encodeCell(r: number, c: number) {
    let n = c + 1;
    let letters = '';
    while (n > 0) {
        const rem = (n - 1) % 26;
        letters = String.fromCharCode(65 + rem) + letters;
        n = Math.floor((n - 1) / 26);
    }
    return `${letters}${r + 1}`;
}

/**
 * A cell that starts with =, +, @ or a control character is prefixed with an
 * apostrophe so spreadsheet apps show it as text instead of running it.
 */
function guardFormula(value: string) {
    if (!value) return value;
    const first = value[0];
    if (first === '=' || first === '@' || first === '+' || first === '\t' || first === '\r') {
        return /^[+-]?\d/.test(value) ? value : `'${value}`;
    }
    if (first === '-' && !/^-\d/.test(value)) return `'${value}`;
    return value;
}

function encodeField(value: string, delimiter: Delimiter) {
    const guarded = guardFormula(value);
    const needsQuotes =
        guarded.includes('"') ||
        guarded.includes('\n') ||
        guarded.includes('\r') ||
        guarded.includes(delimiter);
    return needsQuotes ? `"${guarded.replace(/"/g, '""')}"` : guarded;
}

/** CRLF line endings, as RFC 4180 and older spreadsheet apps expect. */
function toCsv(rows: string[][], delimiter: Delimiter) {
    return rows.map((row) => row.map((cell) => encodeField(cell, delimiter)).join(delimiter)).join('\r\n');
}

export function ExcelToCsv({ file, onReset }: ExcelToCsvProps) {
    const workbookRef = useRef<{ XLSX: typeof import('xlsx'); wb: import('xlsx').WorkBook } | null>(null);
    const [state, setState] = useState<State>({ status: 'reading' });
    const [sheetNames, setSheetNames] = useState<string[]>([]);
    const [active, setActive] = useState(0);
    const [delimiter, setDelimiter] = useState<Delimiter>(',');
    const [valueMode, setValueMode] = useState<ValueMode>('raw');
    const [withBom, setWithBom] = useState(true);
    const [view, setView] = useState<SheetView | null>(null);
    const [zipping, setZipping] = useState(false);

    // Read the workbook once per file. The parser is imported on demand so the
    // spreadsheet library stays out of the initial page bundle.
    useEffect(() => {
        let cancelled = false;
        (async () => {
            setState({ status: 'reading' });
            setView(null);
            workbookRef.current = null;
            try {
                const buffer = await file.arrayBuffer();
                const XLSX = await import('xlsx');
                // cellNF keeps the number format, which is what tells a date
                // apart from a plain number in raw mode.
                const wb = XLSX.read(buffer, { type: 'array', cellNF: true });
                if (cancelled) return;
                if (!wb.SheetNames.length) {
                    throw new Error('This workbook contains no visible sheets.');
                }
                workbookRef.current = { XLSX, wb };
                setSheetNames(wb.SheetNames);
                setActive(0);
                setState({ status: 'ready' });
            } catch (error) {
                if (cancelled) return;
                setState({
                    status: 'error',
                    message:
                        error instanceof Error
                            ? error.message
                            : 'This file could not be read as a spreadsheet.',
                });
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [file]);

    // Rebuild the CSV text for the selected sheet and delimiter.
    useEffect(() => {
        if (state.status !== 'ready') return;
        const data = workbookRef.current;
        if (!data) return;
        const sheetName = sheetNames[active];
        const sheet = sheetName ? data.wb.Sheets[sheetName] : undefined;
        if (!sheet) {
            setView(null);
            return;
        }
        const matrix = toMatrix(sheet, valueMode);
        setView({
            csv: toCsv(matrix, delimiter),
            rows: matrix.slice(0, PREVIEW_ROWS),
            rowCount: matrix.length,
            colCount: matrix.reduce((max, row) => Math.max(max, row.length), 0),
        });
    }, [state.status, sheetNames, active, delimiter, valueMode]);

    const saveBlob = useCallback((blob: Blob, fileName: string) => {
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = fileName;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
    }, []);

    const handleDownload = useCallback(() => {
        if (!view) return;
        const body = withBom ? `\uFEFF${view.csv}` : view.csv;
        saveBlob(
            new Blob([body], { type: 'text/csv;charset=utf-8' }),
            `${safeName(baseName(file.name), 'workbook')}-${safeName(sheetNames[active] ?? 'sheet', 'sheet')}.csv`
        );
    }, [view, withBom, file.name, sheetNames, active, saveBlob]);

    const handleZip = useCallback(async () => {
        const data = workbookRef.current;
        if (!data) return;
        setZipping(true);
        try {
            const JSZip = (await import('jszip')).default;
            const zip = new JSZip();
            for (const name of data.wb.SheetNames) {
                const sheet = data.wb.Sheets[name];
                if (!sheet) continue;
                const csv = toCsv(toMatrix(sheet, valueMode), delimiter);
                zip.file(`${safeName(name, 'sheet')}.csv`, withBom ? `\uFEFF${csv}` : csv);
            }
            const blob = await zip.generateAsync({ type: 'blob' });
            saveBlob(blob, `${safeName(baseName(file.name), 'workbook')}-csv.zip`);
        } catch (error) {
            setState({
                status: 'error',
                message: error instanceof Error ? error.message : 'Could not build the archive.',
            });
        } finally {
            setZipping(false);
        }
    }, [delimiter, valueMode, withBom, file.name, saveBlob]);

    if (state.status === 'error') {
        return (
            <Card className="border-destructive bg-destructive/5 p-6">
                <div className="flex items-start gap-4">
                    <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                        <p className="font-semibold text-destructive">Could not read this workbook</p>
                        <p className="text-sm text-muted-foreground">{state.message}</p>
                        <p className="text-sm text-muted-foreground">
                            Password-protected workbooks and .xls files that use unsupported legacy
                            encodings need to be re-saved in a spreadsheet app first.
                        </p>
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
                            Parsing the workbook inside this browser tab. Large files take a moment.
                        </p>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            <Card className="p-6">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <FileSpreadsheet className="h-6 w-6 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h3 className="font-semibold truncate">{file.name}</h3>
                        <p className="text-sm text-muted-foreground">
                            {formatFileSize(file.size)} · {sheetNames.length}{' '}
                            {sheetNames.length === 1 ? 'sheet' : 'sheets'}
                            {view ? ` · active sheet has ${view.rowCount.toLocaleString()} rows, ${view.colCount} columns` : ''}
                        </p>
                    </div>
                    <Button variant="ghost" className="gap-2" onClick={onReset}>
                        <RotateCcw className="h-4 w-4" />
                        Change file
                    </Button>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="space-y-1.5 text-sm">
                        <span className="font-medium">Sheet</span>
                        <select
                            value={active}
                            onChange={(event) => setActive(Number(event.target.value))}
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                        >
                            {sheetNames.map((name, index) => (
                                <option key={`${name}-${index}`} value={index}>
                                    {name}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="space-y-1.5 text-sm">
                        <span className="font-medium">Column separator</span>
                        <select
                            value={delimiter}
                            onChange={(event) => setDelimiter(event.target.value as Delimiter)}
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                        >
                            {DELIMITERS.map((item) => (
                                <option key={item.value} value={item.value}>
                                    {item.hint}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="mt-4 space-y-1.5 text-sm">
                    <span className="font-medium">Cell values</span>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex rounded-md border p-0.5 text-xs">
                            <button
                                type="button"
                                onClick={() => setValueMode('raw')}
                                className={`rounded px-2 py-1 ${valueMode === 'raw' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
                            >
                                Raw
                            </button>
                            <button
                                type="button"
                                onClick={() => setValueMode('display')}
                                className={`rounded px-2 py-1 ${valueMode === 'display' ? 'bg-muted font-medium' : 'text-muted-foreground'}`}
                            >
                                As displayed
                            </button>
                        </div>
                        <span className="text-muted-foreground">
                            {valueMode === 'raw'
                                ? '1154.3 stays a number, so sums and pivots work straight away.'
                                : '1,154.30 keeps the cell formatting, which many readers treat as text.'}
                        </span>
                    </div>
                </div>

                <label className="mt-4 flex items-start gap-3 text-sm">
                    <input
                        type="checkbox"
                        checked={withBom}
                        onChange={(event) => setWithBom(event.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-input"
                    />
                    <span>
                        <span className="font-medium">Add a UTF-8 byte order mark</span>
                        <span className="block text-muted-foreground">
                            Keeps accented letters and Chinese characters readable when the CSV is
                            opened by double-clicking in an older Excel build.
                        </span>
                    </span>
                </label>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button className="flex-1 gap-2" onClick={handleDownload} disabled={!view}>
                        <Download className="h-4 w-4" />
                        Download current sheet as CSV
                    </Button>
                    {sheetNames.length > 1 && (
                        <Button variant="outline" className="gap-2" onClick={handleZip} disabled={zipping}>
                            {zipping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                            All {sheetNames.length} sheets as ZIP
                        </Button>
                    )}
                </div>
            </Card>

            <Card className="overflow-hidden">
                <div className="flex items-center justify-between border-b bg-muted/30 p-3">
                    <div className="flex items-center gap-2">
                        <Table2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Preview</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                        {view && view.rowCount > PREVIEW_ROWS
                            ? `First ${PREVIEW_ROWS} of ${view.rowCount.toLocaleString()} rows`
                            : view
                                ? `${view.rowCount.toLocaleString()} rows`
                                : 'No data'}
                        {view && view.colCount > PREVIEW_COLS ? ` · first ${PREVIEW_COLS} columns` : ''}
                    </span>
                </div>

                {view && view.rows.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-sm">
                            <tbody>
                                {view.rows.map((row, rowIndex) => (
                                    <tr key={rowIndex} className={rowIndex === 0 ? 'bg-muted/40 font-medium' : ''}>
                                        {Array.from({ length: Math.min(view.colCount, PREVIEW_COLS) }).map((_, colIndex) => (
                                            <td
                                                key={colIndex}
                                                className="max-w-[220px] truncate border-b border-r px-3 py-2 align-top last:border-r-0"
                                                title={row[colIndex] ?? ''}
                                            >
                                                {clip(row[colIndex] ?? '')}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-6 text-sm text-muted-foreground">
                        This sheet is empty, so the CSV would contain nothing.
                    </div>
                )}
            </Card>

            <Card className="border-dashed p-4">
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="space-y-1">
                        <p>
                            {valueMode === 'raw'
                                ? 'Numbers are written without their cell formatting, so a cell showing 1,154.30 becomes 1154.3 and stays a number elsewhere. Dates keep a readable label.'
                                : 'Values keep the text your spreadsheet app shows, so 1154.3 can come out as 1,154.30 and be read as text by other tools.'}
                        </p>
                        <p>
                            Formula cells carry the last value calculated by the app that saved the
                            file. Formulas themselves are not evaluated here.
                        </p>
                        <p>
                            A cell starting with =, +, @ or a control character gets a leading
                            apostrophe, so a spreadsheet shows it as text instead of running it.
                        </p>
                        <p>Merged cells repeat the value in the first column only, the same as a plain CSV export.</p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
