/**
 * States the output contract of the audio tools that write files.
 *
 * The tools render through a default AudioContext, so the export rate is
 * whatever the browser and device provide rather than a rate we pin. Saying so
 * is more useful than quoting a single figure: 44.1 kHz yields ~5.3 MB/min and
 * 48 kHz ~5.8 MB/min for 16-bit mono, which is the range shown here.
 */
export function AudioOutputNote() {
  return (
    <div className="rounded-lg border bg-muted/40 p-4 text-sm leading-relaxed">
      <p className="font-medium text-foreground">Output format: 16-bit mono WAV</p>
      <p className="mt-1 text-muted-foreground">
        The sample rate is not fixed by this site — it follows whatever your browser and
        device provide, commonly 44.1 kHz or 48 kHz. Expect roughly{' '}
        <strong className="font-medium text-foreground">5.3 to 5.8 MB per minute</strong> of
        audio depending on your device. WAV is uncompressed, so the download is usually larger
        than the MP3 or M4A you started with.
      </p>
    </div>
  )
}
