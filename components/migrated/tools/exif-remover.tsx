"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Label } from "@/components/migrated/ui/label";
import { Select } from "@/components/migrated/ui/select";
import { Slider } from "@/components/migrated/ui/slider";
import { ImageCanvasTool } from "@/components/migrated/tool/image-canvas-tool";

/**
 * "auto" keeps the input container when it maps to something a canvas can encode
 * (JPEG stays JPEG, PNG stays PNG); everything else falls back to PNG, which is lossless
 * and avoids the black-background problem of alpha-less JPEG.
 */
type Format = "auto" | "png" | "jpeg";

export function ExifRemoverClient() {
  const [format, setFormat] = useState<Format>("auto");
  const [quality, setQuality] = useState(0.92);

  const encodesAsJpeg = (file: File | null) =>
    format === "jpeg" || (format === "auto" && file?.type === "image/jpeg");

  return (
    <ImageCanvasTool
      hint="JPEG, PNG, or WebP. The pixels are re-encoded, so embedded metadata is gone."
      downloadSuffix="clean"
      outputMime={(file) => (encodesAsJpeg(file) ? "image/jpeg" : "image/png")}
      outputExt={(file) => (encodesAsJpeg(file) ? "jpg" : "png")}
      outputQuality={(file) => (encodesAsJpeg(file) ? quality : undefined)}
      watch={[format, quality]}
      controls={() => (
        <div className="space-y-4">
          <p className="flex items-start gap-2 rounded-md border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden />
            <span>
              Only the visible pixels are kept and re-encoded. EXIF data — GPS
              location, camera model, serial number, and the time the photo was
              taken — is never written to the new file.
            </span>
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="exif-format">Output format</Label>
            <Select
              id="exif-format"
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              <option value="auto">Same as input (recommended)</option>
              <option value="png">PNG — lossless, bigger file</option>
              <option value="jpeg">JPEG — smaller, lossy re-encode</option>
            </Select>
            <p className="text-xs text-muted-foreground">
              A JPEG input shrinks back to a JPEG so the file stays a usable photo;
              PNG, WebP, or anything else is written as PNG. Re-encoding a JPEG is
              lossy — at 92% quality the difference is not visible, but the file is
              not byte-identical to the original.
            </p>
          </div>
          {format !== "png" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="exif-quality">JPEG quality</Label>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {Math.round(quality * 100)}%
                </span>
              </div>
              <Slider
                id="exif-quality"
                min={0.5}
                max={1}
                step={0.02}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
              />
            </div>
          )}
        </div>
      )}
      process={(source, canvas, file) => {
        canvas.width = source.naturalWidth;
        canvas.height = source.naturalHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas is not supported in this browser.");
        if (encodesAsJpeg(file)) {
          // JPEG has no alpha channel; flatten transparency onto white instead of black.
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(source, 0, 0);
      }}
    />
  );
}
