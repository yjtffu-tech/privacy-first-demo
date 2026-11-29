"use client";

import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { cn } from "@/lib/migrated/utils";

/**
 * Drag-and-drop + click-to-browse file input. Files are handled in the browser;
 * the selected File objects are handed straight to the tool.
 */
export function FileDropzone({
  accept,
  multiple = false,
  onFiles,
  hint,
  className,
  maxSizeMB,
}: {
  /** e.g. "image/*" or ".pdf" or "video/*" */
  accept?: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  hint?: string;
  className?: string;
  /** Optional per-file cap in megabytes. Oversized files are rejected in-browser. */
  maxSizeMB?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handle = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const files = Array.from(list);
    if (maxSizeMB) {
      const tooBig = files.find((f) => f.size > maxSizeMB * 1024 * 1024);
      if (tooBig) {
        setError(`File size (${(tooBig.size / 1024 / 1024).toFixed(1)}MB) exceeds limit of ${maxSizeMB}MB`);
        return;
      }
    }
    setError(null);
    onFiles(files);
  };

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handle(e.dataTransfer.files);
      }}
      className={cn(
        "flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-6 py-12 text-center transition-colors",
        dragging
          ? "border-accent bg-accent-muted/30"
          : "border-border bg-card hover:border-muted-foreground/40 hover:bg-muted/50",
        className,
      )}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
        <Upload className="h-5 w-5 text-muted-foreground" aria-hidden />
      </span>
      <span className="text-sm font-medium text-foreground">
        Drop {multiple ? "files" : "a file"} here or click to browse
      </span>
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      {maxSizeMB && <span className="text-[11px] text-muted-foreground">Max file size: {maxSizeMB} MB.</span>}
      <span className="text-[11px] text-muted-foreground">
        File processing runs in your browser after the page loads.
      </span>
      {error && <span role="alert" className="text-xs text-destructive">{error}</span>}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(e) => {
          handle(e.target.files);
          e.target.value = "";
        }}
      />
    </button>
  );
}
