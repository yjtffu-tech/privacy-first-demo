'use client';

import { useState, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, RotateCcw, Download, Check, FileType, Info, FlaskConical } from 'lucide-react';
import { ProcessingStatus } from '../shared/ProcessingStatus';
import { convertDxfToPdf, type DxfToPdfResult } from '@/lib/workers/dxf-to-pdf';
import { formatFileSize, type ProgressUpdate } from '@/lib/workers/types';

interface DxfToPdfProps {
  file: File;
  onReset: () => void;
}

type ConvertState =
  | { status: 'idle' }
  | { status: 'processing'; progress: ProgressUpdate }
  | { status: 'complete'; result: DxfToPdfResult }
  | { status: 'error'; message: string };

export function DxfToPdf({ file, onReset }: DxfToPdfProps) {
  const [state, setState] = useState<ConvertState>({ status: 'idle' });

  const isDwg = /\.dwg$/i.test(file.name);

  const handleConvert = useCallback(async () => {
    try {
      setState({
        status: 'processing',
        progress: { percent: 0, stage: 'loading', message: 'Starting...' },
      });
      const result = await convertDxfToPdf(file, {
        onProgress: (progress) => setState({ status: 'processing', progress }),
      });
      if (result.success) {
        setState({ status: 'complete', result });
      } else {
        setState({ status: 'error', message: result.error || 'Failed to convert DXF' });
      }
    } catch (error) {
      setState({
        status: 'error',
        message: error instanceof Error ? error.message : 'An error occurred',
      });
    }
  }, [file]);

  const handleDownload = useCallback(() => {
    if (state.status !== 'complete' || !state.result.data) return;
    const blob = new Blob([state.result.data], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = state.result.fileName || 'drawing.pdf';
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  if (state.status === 'error') {
    return (
      <Card className="border-destructive bg-destructive/5 p-6">
        <div className="flex items-start gap-4">
          <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <p className="font-semibold text-destructive">Conversion failed</p>
            <p className="text-sm text-muted-foreground">{state.message}</p>
          </div>
        </div>
        <Button variant="outline" className="mt-4 gap-2" onClick={handleConvert}>
          <RotateCcw className="h-4 w-4" />
          Try Again
        </Button>
        <Button variant="ghost" className="mt-2 gap-2" onClick={onReset}>
          Choose a Different File
        </Button>
      </Card>
    );
  }

  if (state.status === 'processing') {
    return <ProcessingStatus progress={state.progress} fileName={file.name} />;
  }

  if (state.status === 'complete') {
    const { result } = state;
    return (
      <div className="space-y-6">
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Check className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Conversion Complete!</h3>
                <p className="text-white/90">
                  {result.format === 'dwg' ? 'DWG drawing converted to a vector PDF' : 'DXF drawing converted to a vector PDF'}
                </p>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Entities Drawn</p>
                <p className="text-xl font-bold mt-1">{result.entityCount?.toLocaleString() ?? '-'}</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <p className="text-sm text-muted-foreground">Output</p>
                <p className="text-xl font-bold mt-1">Vector PDF</p>
              </div>
            </div>
            {result.trimmed && (
              <p className="mt-4 text-xs text-muted-foreground flex items-start gap-2">
                <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                Outlying entities were trimmed so the drawing fits the page. Most geometry is preserved.
              </p>
            )}
            {result.hasNonLatinText && (
              <p className="mt-2 text-xs text-muted-foreground flex items-start gap-2">
                <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
                This drawing contains non-Latin text (e.g. Chinese). A bundled font subset is used to embed these labels; a label is omitted only if the font cannot load or a glyph is outside the subset.
              </p>
            )}
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            className="flex-1 gap-2 bg-brand-600 hover:bg-brand-700"
            onClick={handleDownload}
          >
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
          <Button variant="outline" className="gap-2" onClick={onReset}>
            <RotateCcw className="h-4 w-4" />
            Convert Another File
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/40">
            <FileType className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="font-semibold">{file.name}</h3>
            <p className="text-sm text-muted-foreground">Size: {formatFileSize(file.size)}</p>
          </div>
        </div>

        {isDwg && (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-400">
            <FlaskConical className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>
              <strong>Experimental DWG support.</strong> DWG parsing is less tested than DXF.
              For best results, save as DXF. Files up to 5 MB / 20,000 entities are accepted.
            </span>
          </div>
        )}

        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <h4 className="font-medium text-sm">About this conversion:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• DXF (ASCII &amp; binary, R12–R2018) recommended; DWG experimental</li>
            <li>• Output is a vector PDF, scalable without quality loss</li>
            <li>• Lines, arcs, fills and text are preserved</li>
            <li>• Chinese and other common CJK labels are embedded on demand</li>
            <li>• Your file stays on your device during conversion</li>
          </ul>
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          className="flex-1 gap-2 bg-brand-600 hover:bg-brand-700"
          onClick={handleConvert}
        >
          <FileType className="h-4 w-4" />
          Convert to PDF
        </Button>
        <Button variant="ghost" className="gap-2" onClick={onReset}>
          <RotateCcw className="h-4 w-4" />
          Choose Different File
        </Button>
      </div>
    </div>
  );
}
