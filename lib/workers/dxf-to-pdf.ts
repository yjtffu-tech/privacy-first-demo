/**
 * DXF / DWG -> vector PDF conversion.
 *
 * Parses CAD drawings entirely in the browser with ezpzfile-cad and draws 2D
 * entities onto a vector PDF with pdf-lib. No file ever leaves the device;
 * processing stays on your device.
 *
 * DXF (ASCII and binary) is the well-tested path. DWG relies on the same
 * byte-sniffing parser and is offered as experimental, with tighter size and
 * entity limits to keep the browser responsive.
 *
 * Known limitation: text is drawn with a standard PDF font (Helvetica), so
 * non-Latin glyphs such as Chinese characters are not embedded and may not
 * render. Latin text is preserved.
 */

import type { ProgressUpdate } from './types';

export type CadSourceFormat = 'dxf' | 'dwg';

export interface DxfToPdfOptions {
  /** Lower quantile for outlier-resistant bounding box (default 0.02). */
  trimLo?: number;
  /** Upper quantile for outlier-resistant bounding box (default 0.98). */
  trimHi?: number;
  /** Max DXF file size in MB (default 25). */
  maxFileSizeMB?: number;
  /** Max DWG file size in MB (default 5; DWG is experimental). */
  maxDwgFileSizeMB?: number;
  /** Max DXF entities before refusing (default 60000). */
  maxEntities?: number;
  /** Max DWG entities before refusing (default 20000). */
  maxDwgEntities?: number;
  onProgress?: (progress: ProgressUpdate) => void;
}

export type DxfToPdfErrorCode =
  | 'unsupported'
  | 'too-large'
  | 'too-complex'
  | 'empty'
  | 'parse'
  | 'unsupported-version'
  | 'encrypted'
  | 'corrupt'
  | 'not-format'
  | 'unknown';

export interface DxfToPdfResult {
  success: boolean;
  data?: ArrayBuffer;
  fileName?: string;
  entityCount?: number;
  trimmed?: boolean;
  hasNonLatinText?: boolean;
  format?: CadSourceFormat;
  error?: string;
  errorCode?: DxfToPdfErrorCode;
}

/** Map ezpzfile-cad error codes to short, user-actionable messages. */
function messageForCadError(code: string, raw: string): string {
  switch (code) {
    case 'unsupported-version':
      return 'This DWG version is too new or unsupported. Save the drawing as an older DWG or as DXF and retry.';
    case 'encrypted':
      return 'This drawing is password-protected. Remove the password protection and retry.';
    case 'corrupt':
      return 'The file appears to be damaged or incomplete. Try re-saving it from your CAD software.';
    case 'not-format':
      return 'This does not look like a DXF or DWG drawing. Check that you selected the right file.';
    case 'too-large':
      return 'The drawing is too large for in-browser conversion. Simplify it and retry.';
    case 'missing-parts':
      return 'This drawing references external parts that are not included. Export a self-contained DXF and retry.';
    default:
      return raw || 'Could not read this CAD file.';
  }
}

type CadDrawing = {
  kind: string;
  sheets: Array<{
    items: Array<{
      kind: string;
      pts?: number[];
      cx?: number;
      cy?: number;
      r?: number;
      x?: number;
      y?: number;
      text?: string;
      size?: number;
      color?: string;
    }>;
  }>;
};

function hexToRgb(hex: string | undefined) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return { r: 0, g: 0, b: 0 };
  const n = parseInt(m[1], 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}

function quantile(sorted: number[], p: number): number {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor(sorted.length * p)));
  return sorted[idx];
}

/** Robust bbox: quantiles discard stray entities that would otherwise blow up the page. */
function robustBBox(items: CadDrawing['sheets'][number]['items'], lo: number, hi: number) {
  const xs: number[] = [];
  const ys: number[] = [];
  for (const it of items) {
    if ((it.kind === 'line' || it.kind === 'fill') && Array.isArray(it.pts)) {
      for (let i = 0; i + 1 < it.pts.length; i += 2) {
        xs.push(it.pts[i]);
        ys.push(it.pts[i + 1]);
      }
    } else if (it.kind === 'arc' && Number.isFinite(it.cx) && Number.isFinite(it.cy) && Number.isFinite(it.r)) {
      xs.push(it.cx! - it.r!, it.cx! + it.r!);
      ys.push(it.cy! - it.r!, it.cy! + it.r!);
    } else if (it.kind === 'text' && Number.isFinite(it.x) && Number.isFinite(it.y)) {
      xs.push(it.x!);
      ys.push(it.y!);
    }
  }
  if (!xs.length || !ys.length) return null;

  const full = {
    minX: Math.min(...xs), maxX: Math.max(...xs),
    minY: Math.min(...ys), maxY: Math.max(...ys),
  };
  const sx = [...xs].sort((a, b) => a - b);
  const sy = [...ys].sort((a, b) => a - b);
  const box = {
    minX: quantile(sx, lo), maxX: quantile(sx, hi),
    minY: quantile(sy, lo), maxY: quantile(sy, hi),
  };
  const width = box.maxX - box.minX;
  const height = box.maxY - box.minY;
  return {
    box,
    width,
    height,
    trimmed: width < full.maxX - full.minX - 0.01 || height < full.maxY - full.minY - 0.01,
  };
}

export async function convertDxfToPdf(
  file: File,
  options: DxfToPdfOptions = {}
): Promise<DxfToPdfResult> {
  const {
    trimLo = 0.02,
    trimHi = 0.98,
    maxFileSizeMB = 25,
    maxDwgFileSizeMB = 5,
    maxEntities = 60000,
    maxDwgEntities = 20000,
    onProgress,
  } = options;

  // Infer source format from the extension. openCad itself sniffs bytes, but
  // the extension lets us apply the right limits and label the result.
  const format: CadSourceFormat = /\.dwg$/i.test(file.name) ? 'dwg' : 'dxf';
  const sizeLimitMB = format === 'dwg' ? maxDwgFileSizeMB : maxFileSizeMB;
  const entityLimit = format === 'dwg' ? maxDwgEntities : maxEntities;
  const formatLabel = format.toUpperCase();

  try {
    if (typeof window === 'undefined') {
      return { success: false, format, errorCode: 'unknown', error: 'Conversion is only available in the browser.' };
    }

    onProgress?.({ percent: 0, stage: 'loading', message: 'Loading CAD parser...' });
    const [{ openCad, CadOpenError }, { PDFDocument, StandardFonts, rgb: pdfRgb }] = await Promise.all([
      import('ezpzfile-cad'),
      import('pdf-lib'),
    ]);

    if (file.size > sizeLimitMB * 1024 * 1024) {
      return {
        success: false,
        format,
        errorCode: 'too-large',
        error: `${formatLabel} file is larger than ${sizeLimitMB} MB. Please simplify the drawing and retry.`,
      };
    }

    onProgress?.({ percent: 10, stage: 'loading', message: `Reading ${formatLabel} file...` });
    const bytes = new Uint8Array(await file.arrayBuffer());

    onProgress?.({ percent: 25, stage: 'processing', message: 'Parsing drawing entities...' });
    let drawing: CadDrawing;
    try {
      drawing = (await openCad(bytes, () => {}, { name: file.name })) as CadDrawing;
    } catch (err) {
      if (err instanceof CadOpenError) {
        const code = err.code as DxfToPdfErrorCode;
        return {
          success: false,
          format,
          errorCode: code in { 'unsupported-version': 1, encrypted: 1, corrupt: 1, 'not-format': 1, 'too-large': 1, 'missing-parts': 1 }
            ? code
            : 'parse',
          error: messageForCadError(String(err.code), err.message),
        };
      }
      return {
        success: false,
        format,
        errorCode: 'parse',
        error: `Could not parse this ${formatLabel} file. Check that it is a valid ${formatLabel} drawing.`,
      };
    }

    if (drawing.kind !== '2d' || !drawing.sheets.length) {
      return {
        success: false,
        format,
        errorCode: 'unsupported',
        error: 'This file does not contain a 2D drawing sheet that can be converted to PDF.',
      };
    }

    const sheet = drawing.sheets[0];
    const items = sheet.items || [];
    if (!items.length) {
      return { success: false, format, errorCode: 'empty', error: `No drawable entities were found in this ${formatLabel} file.` };
    }
    if (items.length > entityLimit) {
      return {
        success: false,
        format,
        errorCode: 'too-complex',
        error: `Drawing has ${items.length.toLocaleString()} entities (limit ${entityLimit.toLocaleString()}). Please simplify it and retry.`,
      };
    }

    onProgress?.({ percent: 45, stage: 'processing', message: 'Measuring drawing bounds...' });
    const bbox = robustBBox(items, trimLo, trimHi);
    if (!bbox || bbox.width <= 0 || bbox.height <= 0) {
      return { success: false, format, errorCode: 'empty', error: 'Could not determine the drawing size.' };
    }

    // Fit to A4 landscape/portrait while preserving aspect ratio.
    const A4_W = 841.89;
    const A4_H = 595.28;
    const margin = 20;
    const usableW = A4_W - margin * 2;
    const usableH = A4_H - margin * 2;
    const scale = Math.min(usableW / bbox.width, usableH / bbox.height);
    const offsetX = margin + (usableW - bbox.width * scale) / 2 - bbox.box.minX * scale;
    const offsetY = margin + (usableH - bbox.height * scale) / 2 + bbox.box.maxY * scale;

    onProgress?.({ percent: 55, stage: 'processing', message: 'Drawing entities to PDF...' });
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    const page = pdf.addPage([A4_W, A4_H]);
    const tx = (x: number) => x * scale + offsetX;
    const ty = (y: number) => offsetY - y * scale;
    const colorOf = (hex: string | undefined) => {
      const c = hexToRgb(hex);
      return pdfRgb(c.r, c.g, c.b);
    };

    const chunk = Math.max(1, Math.floor(items.length / 10));
    let drawn = 0;
    let hasNonLatinText = false;

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const color = colorOf(it.color);
      if (it.kind === 'line' && Array.isArray(it.pts)) {
        for (let p = 0; p + 3 < it.pts.length; p += 4) {
          page.drawLine({
            start: { x: tx(it.pts[p]), y: ty(it.pts[p + 1]) },
            end: { x: tx(it.pts[p + 2]), y: ty(it.pts[p + 3]) },
            color,
            thickness: 0.5,
          });
        }
      } else if (it.kind === 'arc' && Number.isFinite(it.cx) && Number.isFinite(it.cy) && Number.isFinite(it.r)) {
        page.drawEllipse({
          x: tx(it.cx!), y: ty(it.cy!),
          xScale: it.r! * scale, yScale: it.r! * scale,
          color, borderWidth: 0.5,
        });
      } else if (it.kind === 'text') {
        const text = String(it.text ?? '').slice(0, 200);
        if (/[^\x00-\x7F]/.test(text)) hasNonLatinText = true;
        if (text && Number.isFinite(it.x) && Number.isFinite(it.y)) {
          page.drawText(text, {
            x: tx(it.x!), y: ty(it.y!),
            size: Math.max(4, Math.min(14, (it.size || 5) * scale)),
            font, color,
          });
        }
      } else if (it.kind === 'fill' && Array.isArray(it.pts)) {
        const pts: Array<{ x: number; y: number }> = [];
        for (let p = 0; p + 1 < it.pts.length; p += 2) {
          pts.push({ x: tx(it.pts[p]), y: ty(it.pts[p + 1]) });
        }
        for (let p = 0; p < pts.length; p++) {
          const a = pts[p];
          const b = pts[(p + 1) % pts.length];
          page.drawLine({ start: a, end: b, color, thickness: 0.5 });
        }
      }
      drawn++;
      if (i % chunk === 0) {
        onProgress?.({
          percent: 55 + Math.round((i / items.length) * 35),
          stage: 'processing',
          message: `Drawing entities ${drawn.toLocaleString()} / ${items.length.toLocaleString()}...`,
        });
      }
    }

    onProgress?.({ percent: 92, stage: 'encoding', message: 'Saving PDF...' });
    const pdfBytes = await pdf.save();
    const baseName = file.name.replace(/\.(dxf|dwg)$/i, '');

    onProgress?.({ percent: 100, stage: 'complete', message: `${formatLabel} converted to PDF.` });
    return {
      success: true,
      data: pdfBytes.buffer as ArrayBuffer,
      fileName: `${baseName}.pdf`,
      entityCount: drawn,
      trimmed: bbox.trimmed,
      hasNonLatinText,
      format,
    };
  } catch (err) {
    return {
      success: false,
      format,
      errorCode: 'unknown',
      error: err instanceof Error ? err.message : 'An unexpected error occurred.',
    };
  }
}
