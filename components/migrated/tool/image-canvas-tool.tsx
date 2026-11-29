"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import { Panel } from "@/components/migrated/tool/panel";
import { FileDropzone } from "@/components/migrated/tool/file-dropzone";
import { Button } from "@/components/migrated/ui/button";
import { downloadBlob, formatBytes } from "@/lib/migrated/download";

export interface ImageMeta {
  width: number;
  height: number;
}

/** Output settings may be a constant or a function of the source file (e.g. "same format as input"). */
type OutputSpec<T> = T | ((file: File | null) => T);

function resolveSpec<T>(spec: OutputSpec<T>, file: File | null): T {
  return typeof spec === "function" ? (spec as (f: File | null) => T)(file) : spec;
}

/**
 * Shared shell for canvas-based image tools (invert, grayscale, sharpen, resize,
 * strip-EXIF, SVG→PNG, …). The tool supplies `process(source, canvas)` which
 * sizes and draws the result onto the canvas; it re-runs whenever the image or
 * any value in `watch` changes. The shell handles the drop zone, live preview,
 * download, object-URL cleanup, errors, and reset.
 */
export function ImageCanvasTool({
  accept = "image/*",
  hint,
  process,
  controls,
  watch = [],
  outputMime = "image/png",
  outputExt = "png",
  outputQuality,
  downloadSuffix = "edited",
  onMeta,
}: {
  accept?: string;
  hint?: string;
  /** Draw the processed result onto `canvas` (set canvas.width/height first). May be async. */
  process: (
    source: HTMLImageElement,
    canvas: HTMLCanvasElement,
    file: File | null,
  ) => void | Promise<void>;
  /** Tool-specific option UI; receives the source image's natural size. */
  controls?: (meta: ImageMeta | null) => React.ReactNode;
  /** Extra reactive deps (option state) that should re-run `process`. */
  watch?: unknown[];
  outputMime?: OutputSpec<string>;
  outputExt?: OutputSpec<string>;
  outputQuality?: OutputSpec<number | undefined>;
  downloadSuffix?: string;
  onMeta?: (meta: ImageMeta) => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [meta, setMeta] = useState<ImageMeta | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const srcUrlRef = useRef<string | null>(null);

  // Per-file output settings ("same as input" needs the source MIME). Cheap to compute each render.
  const resolvedMime = resolveSpec(outputMime, file);
  const resolvedExt = resolveSpec(outputExt, file);
  const resolvedQuality = resolveSpec(outputQuality, file);

  useEffect(
    () => () => {
      if (srcUrlRef.current) URL.revokeObjectURL(srcUrlRef.current);
    },
    [],
  );

  const handleFiles = useCallback(
    (files: File[]) => {
      const f = files[0];
      if (!f) return;
      if (!f.type.startsWith("image/")) {
        setError("That file isn't an image.");
        return;
      }
      setError(null);
      const url = URL.createObjectURL(f);
      const image = new Image();
      image.onload = () => {
        if (srcUrlRef.current) URL.revokeObjectURL(srcUrlRef.current);
        srcUrlRef.current = url;
        const m = { width: image.naturalWidth, height: image.naturalHeight };
        setFile(f);
        setImg(image);
        setMeta(m);
        onMeta?.(m);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        setError("Could not decode that image.");
      };
      image.src = url;
    },
    [onMeta],
  );

  // Live re-render whenever the image or an option changes.
  useEffect(() => {
    if (!img) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    Promise.resolve()
      .then(() => process(img, canvas, file))
      .then(() => {
        if (cancelled) return;
        canvas.toBlob(
          (b) => !cancelled && setResultSize(b?.size ?? null),
          resolvedMime,
          resolvedQuality,
        );
        setError(null);
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "Processing failed.");
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [img, resolvedMime, resolvedQuality, ...watch]);

  const download = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !file) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const base = file.name.replace(/\.[^.]+$/, "") || "image";
        downloadBlob(blob, `${base}-${downloadSuffix}.${resolvedExt}`);
      },
      resolvedMime,
      resolvedQuality,
    );
  }, [file, resolvedMime, resolvedExt, resolvedQuality, downloadSuffix]);

  const reset = useCallback(() => {
    if (srcUrlRef.current) {
      URL.revokeObjectURL(srcUrlRef.current);
      srcUrlRef.current = null;
    }
    setFile(null);
    setImg(null);
    setMeta(null);
    setResultSize(null);
    setError(null);
  }, []);

  if (!file || !img) {
    return (
      <div className="space-y-3">
        <FileDropzone accept={accept} onFiles={handleFiles} hint={hint} />
        {error && (
          <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Panel bodyClassName="flex flex-wrap items-center gap-3 p-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
          <p className="text-xs text-muted-foreground">
            {meta ? `${meta.width}×${meta.height}px · ` : ""}
            {formatBytes(file.size)}
            {resultSize != null ? ` → ${formatBytes(resultSize)}` : ""}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          New image
        </Button>
      </Panel>

      {controls && (
        <Panel title="Options" bodyClassName="p-4">
          {controls(meta)}
        </Panel>
      )}

      <Panel title="Preview" bodyClassName="flex items-center justify-center overflow-auto bg-muted/30 p-3">
        <canvas
          ref={canvasRef}
          className="mx-auto max-h-[460px] w-auto max-w-full rounded border border-border"
        />
      </Panel>

      {error && (
        <p className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <Button onClick={download}>
        <Download className="h-4 w-4" aria-hidden />
        Download {resolvedExt.toUpperCase()}
      </Button>
    </div>
  );
}
