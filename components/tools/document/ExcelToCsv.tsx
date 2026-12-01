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

export function ExcelToCsv({ file, onReset }: ExcelToCsvProps) {
    const workbookRef = useRef<{ XLSX: typeof import('xlsx'); wb: import('xlsx').WorkBook } | null>(null);
    const [state, setState] = useState<State>({ status: 'reading' });
    const [sheetNames, setSheetNames] = useState<string[]>([]);
    const [active, setActive] = useState(0);
    const [delimiter, setDelimiter] = useState<Delimiter>(',');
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
                const wb = XLSX.read(buffer, { type: 'array' });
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
        const { XLSX } = data;
        const csv = XLSX.utils.sheet_to_csv(sheet, { FS: delimiter, blankrows: false });
        const matrix = XLSX.utils.sheet_to_json(sheet, {
            header: 1,
            raw: false,
            defval: '',
            blankrows: false,
        }) as string[][];
        setView({
            csv,
            rows: matrix.slice(0, PREVIEW_ROWS),
            rowCount: matrix.length,
            colCount: matrix.reduce((max, row) => Math.max(max, row.length), 0),
        });
    }, [state.status, sheetNames, active, delimiter]);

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
                const csv = data.XLSX.utils.sheet_to_csv(sheet, { FS: delimiter, blankrows: false });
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
    }, [delimiter, withBom, file.name, saveBlob]);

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
                    <Loader2 className="h-6 w-6 animate-spin text-emerald-600" />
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
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
                        <FileSpreadsheet className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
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
                    <Button className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700" onClick={handleDownload} disabled={!view}>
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
                            Cells are exported as the text your spreadsheet app displays, so number
                            formats and dates keep their appearance but lose their cell formatting.
                        </p>
                        <p>
                            Formula cells carry the last value calculated by the app that saved the
                            file. Formulas themselves are not evaluated here.
                        </p>
                        <p>Merged cells repeat the value in the first column only, the same as a plain CSV export.</p>
                    </div>
                </div>
            </Card>
        </div>
    );
}
