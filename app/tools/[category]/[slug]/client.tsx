'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ToolShell } from '@/components/tools/ToolShell';
import { ToolSeoSections, type HowToStep } from '@/components/tools/ToolSeoSections';
import { RelatedTools } from '@/components/tools/RelatedTools';
import { AudioOutputNote } from '@/components/tools/audio-output-note';

// The Markdown editor works from typed input rather than an upload, so the
// generic "select a file / configure / download" wording would misdescribe it.
const MARKDOWN_STEPS = [
  {
    title: 'Paste or Open',
    body: 'Type or paste Markdown into the left pane, or open a .md file from your device.',
  },
  {
    title: 'Review the HTML',
    body: 'The right pane re-renders as you type; the source toggle shows the exact markup produced.',
  },
  {
    title: 'Copy or Download',
    body: 'Copy the fragment into a CMS, or save a standalone HTML file with its styles already inlined.',
  },
];

import {
  // Lazy-loaded per tool: only the active tool chunk is fetched.
  CompressImageSizeClient,
  ImageCropperClient,
  ExifRemoverClient,
  QrCodeClient,
  BarcodeGeneratorClient,
  PasswordGeneratorClient,
  UuidGeneratorClient,
  ProtectPdfClient,
  ExtractPdfImagesClient,
  TrimAudioClient,
  AudioEqualizerClient,
  ReverseAudioClient,
  AudioMixerClient,
  MetronomeClient,
  ChangeAudioVolumeClient,
  AudioJoinerClient,
  GifSpeedClient,
  AesEncryption,
  AgeCalculator,
  Base64Encoder,
  Base64ToImage,
  BcryptGenerator,
  BmpToJpgConverter,
  BmpToPngConverter,
  BmpToWebpConverter,
  BusinessDaysCalculator,
  CaseConverter,
  ColorConverter,
  CssFormatter,
  CssUnitConverter,
  CsvGridView,
  CsvToJson,
  ExcelToCsv,
  MarkdownToHtml,
  WordToHtml,
  DateFormatConverter,
  FindAndReplace,
  GifToJpgConverter,
  GifToPngConverter,
  GifToWebpConverter,
  HtmlEntityConverter,
  HtmlFormatter,
  IcoToPngConverter,
  ImageMetadataViewer,
  ImageResizer,
  ImageToBase64,
  ImagesToPdfConverter,
  JpgToPngConverter,
  JpgToWebpConverter,
  JsonComparison,
  JsonFormatter,
  JsonMinifier,
  JsonPathTester,
  JsonSorter,
  JsonToCsv,
  JsonToSchema,
  JsonToSql,
  JsonToTypescript,
  JsonToXml,
  JsonToYaml,
  JsonUnescape,
  JsonValidator,
  JsonViewer,
  JwtDebugger,
  LoremIpsumGenerator,
  Md5Generator,
  DxfToPdf,
  PdfCompressor,
  PdfCrop,
  PdfDeletePages,
  PdfFlatten,
  PdfGrayscale,
  PdfHeaderFooter,
  PdfMerger,
  PdfMetadataEditor,
  PdfOrganizer,
  PdfPageNumbers,
  PdfPreview,
  PdfProtect,
  PdfRotator,
  PdfSign,
  PdfSplitter,
  PdfToJpgConverter,
  PdfToPngConverter,
  PdfToText,
  PdfUnlocker,
  PdfVisualComparison,
  PdfWatermark,
  PngToJpgConverter,
  PngToWebpConverter,
  RemoveDuplicateLines,
  ShaGenerator,
  SqlFormatter,
  SvgToJpgConverter,
  SvgToPngConverter,
  SvgToWebpConverter,
  TextDiff,
  TextToSlug,
  TimeDifferenceCalculator,
  TimeZoneConverter,
  UnixTimestampConverter,
  UrlEncoder,
  UrlParser,
  UserAgentParser,
  WebpToJpgConverter,
  WebpToPngConverter,
  WeekNumberCalculator,
  WordCounter,
  XmlToJson,
  YamlToJson,
  TrimVideoClient,
  MergeVideosClient,
  CropVideoClient,
  RotateVideoClient,
  FlipVideoClient,
  ResizeVideoClient,
  LoopVideoClient,
  ChangeVideoVolumeClient,
  ChangeVideoSpeedClient,
  AddAudioToVideoClient,
  AddImageToVideoClient,
  AddTextToVideoClient,
  VideoConverterClient,
  VideoToGifClient,
} from './lazy-tools';

interface ToolPageClientProps {
  toolId: string;
  title: string;
  description: string;
  acceptedFormats: string[];
  maxFileSize: number;
  features?: string[];
  useCases?: string[];
  faq?: { question: string; answer: string }[];
  howTo?: HowToStep[];
  category: string;
  categoryLabel: string;
}

export function ToolPageClient({
  toolId,
  title,
  description,
  acceptedFormats,
  maxFileSize,
  features,
  useCases,
  faq,
  howTo,
  category,
  categoryLabel,
}: ToolPageClientProps) {

  // Migrated tools own their page body and bypass ToolShell (which carries the
  // H1 in ToolHeader). Render an equivalent server-visible heading here so the
  // page keeps one H1 in the static HTML, then append the shared SEO sections.
  const withSeo = (node: ReactNode) => (
    <>
      <header className="border-b bg-gradient-to-b from-card to-background">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground flex-wrap">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li aria-hidden="true" className="text-muted-foreground/50">/</li>
              <li><Link href="/tools" className="hover:text-foreground transition-colors">All Tools</Link></li>
              <li aria-hidden="true" className="text-muted-foreground/50">/</li>
              <li><Link href={`/tools/${category}`} className="hover:text-foreground transition-colors">{categoryLabel}</Link></li>
              <li aria-hidden="true" className="text-muted-foreground/50">/</li>
              <li><span className="text-foreground font-medium" aria-current="page">{title}</span></li>
            </ol>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            {title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground text-balance leading-relaxed">
            {description}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        {node}
      </div>
      {howTo && howTo.length > 0 && (
        <div className="mx-auto max-w-5xl px-4 sm:px-6 w-full">
          <ToolSeoSections
            title={title}
            features={features ?? []}
            useCases={useCases ?? []}
            faq={faq ?? []}
            steps={howTo}
          />
        </div>
      )}
    </>
  );

  // Render logic for special tools (+ internal linking)
  const renderSpecialTool = () => {
    const commonProps = {
      title,
      description,
      features,
      useCases,
      faq,
      category,
      categoryLabel,
    };

    switch (toolId) {
      // Image Tools
      case 'image-resizer':
        return <ImageResizer {...commonProps} acceptedFormats={acceptedFormats} maxFileSize={maxFileSize} />;

      // Multi-file tools without ToolShell
      case 'images-to-pdf':
        return <ImagesToPdfConverter {...commonProps} acceptedFormats={acceptedFormats} maxFileSize={maxFileSize} />;

      // Text Tools
      case 'word-counter':
        return <WordCounter {...commonProps} acceptedFormats={acceptedFormats} maxFileSize={maxFileSize} />;
      case 'case-converter':
        return <CaseConverter {...commonProps} acceptedFormats={acceptedFormats} maxFileSize={maxFileSize} />;
      case 'base64-to-image':
        return <Base64ToImage {...commonProps} />;
      case 'text-diff':
        return <TextDiff {...commonProps} />;
      case 'find-replace':
        return <FindAndReplace {...commonProps} />;
      case 'lorem-ipsum':
        return <LoremIpsumGenerator {...commonProps} />;
      case 'text-to-slug':
        return <TextToSlug {...commonProps} />;
      case 'remove-duplicate-lines':
        return <RemoveDuplicateLines {...commonProps} />;
      case 'unix-timestamp':
        return <UnixTimestampConverter {...commonProps} />;
      case 'time-difference':
        return <TimeDifferenceCalculator {...commonProps} />;
      case 'time-zone-converter':
        return <TimeZoneConverter {...commonProps} />;
      case 'date-format-converter':
        return <DateFormatConverter {...commonProps} />;
      case 'week-number-calculator':
        return <WeekNumberCalculator {...commonProps} />;
      case 'age-calculator':
        return <AgeCalculator {...commonProps} />;
      case 'business-days-calculator':
        return <BusinessDaysCalculator {...commonProps} />;
      case 'json-formatter':
        return <JsonFormatter {...commonProps} />;
      case 'json-comparison':
        return <JsonComparison {...commonProps} />;
      case 'json-to-csv':
        return <JsonToCsv {...commonProps} />;
      case 'csv-to-json':
        return <CsvToJson {...commonProps} />;
      case 'json-to-typescript':
        return <JsonToTypescript {...commonProps} />;
      case 'json-to-yaml':
        return <JsonToYaml {...commonProps} />;
      case 'yaml-to-json':
        return <YamlToJson {...commonProps} />;
      case 'jsonpath-tester':
        return <JsonPathTester {...commonProps} />;
      case 'json-to-xml':
        return <JsonToXml {...commonProps} />;
      case 'xml-to-json':
        return <XmlToJson {...commonProps} />;
      case 'json-to-sql':
        return <JsonToSql {...commonProps} />;
      case 'json-validator':
        return <JsonValidator {...commonProps} />;
      case 'json-to-schema':
        return <JsonToSchema {...commonProps} />;
      case 'json-viewer':
        return <JsonViewer {...commonProps} />;
      case 'json-minifier':
        return <JsonMinifier {...commonProps} />;
      case 'json-unescape':
        return <JsonUnescape {...commonProps} />;
      case 'json-sorter':
        return <JsonSorter {...commonProps} />;
      case 'md5-generator':
        return <Md5Generator {...commonProps} />;
      case 'sha-generator':
        return <ShaGenerator {...commonProps} />;
      case 'bcrypt-generator':
        return <BcryptGenerator {...commonProps} />;
      case 'aes-encryption':
        return <AesEncryption {...commonProps} />;
      case 'base64-encoder':
        return <Base64Encoder {...commonProps} />;
      case 'sql-formatter':
        return <SqlFormatter {...commonProps} />;
      case 'html-formatter':
        return <HtmlFormatter {...commonProps} />;
      case 'css-formatter':
        return <CssFormatter {...commonProps} />;
      case 'url-encoder':
        return <UrlEncoder {...commonProps} />;
      case 'url-parser':
        return <UrlParser {...commonProps} />;
      case 'user-agent-parser':
        return <UserAgentParser {...commonProps} />;
      case 'html-entity-converter':
        return <HtmlEntityConverter {...commonProps} />;
      case 'color-converter':
        return <ColorConverter {...commonProps} />;
      case 'css-unit-converter':
        return <CssUnitConverter {...commonProps} />;
      case 'jwt-debugger':
        return <JwtDebugger {...commonProps} />;

      // ── Migrated A-layer tools ──
      case 'compress-image-size':
        return withSeo(<CompressImageSizeClient />);
      case 'image-cropper':
        return withSeo(<ImageCropperClient />);
      case 'exif-remover':
        return withSeo(<ExifRemoverClient />);
      case 'qr-code':
        return withSeo(<QrCodeClient />);
      case 'barcode-generator':
        return withSeo(<BarcodeGeneratorClient />);
      case 'password-generator':
        return withSeo(<PasswordGeneratorClient />);
      case 'uuid-generator':
        return withSeo(<UuidGeneratorClient />);
      case 'protect-pdf':
        return withSeo(<ProtectPdfClient />);
      case 'extract-pdf-images':
        return withSeo(<ExtractPdfImagesClient />);
      case 'trim-audio':
        return withSeo(<TrimAudioClient />);
      case 'audio-equalizer':
        return withSeo(<AudioEqualizerClient />);
      case 'reverse-audio':
        return withSeo(<ReverseAudioClient />);
      case 'audio-mixer':
        return withSeo(<AudioMixerClient />);
      case 'metronome':
        return withSeo(<MetronomeClient />);
      case 'change-audio-volume':
        return withSeo(<ChangeAudioVolumeClient />);
      case 'audio-joiner':
        return withSeo(<AudioJoinerClient />);
      case 'gif-speed':
        return withSeo(<GifSpeedClient />);

      // ── Migrated FFmpeg video tools ──
      case 'trim-video':
        return withSeo(<TrimVideoClient />);
      case 'merge-videos':
        return withSeo(<MergeVideosClient />);
      case 'crop-video':
        return withSeo(<CropVideoClient />);
      case 'rotate-video':
        return withSeo(<RotateVideoClient />);
      case 'flip-video':
        return withSeo(<FlipVideoClient />);
      case 'resize-video':
        return withSeo(<ResizeVideoClient />);
      case 'loop-video':
        return withSeo(<LoopVideoClient />);
      case 'change-video-volume':
        return withSeo(<ChangeVideoVolumeClient />);
      case 'change-video-speed':
        return withSeo(<ChangeVideoSpeedClient />);
      case 'add-audio-to-video':
        return withSeo(<AddAudioToVideoClient />);
      case 'add-image-to-video':
        return withSeo(<AddImageToVideoClient />);
      case 'add-text-to-video':
        return withSeo(<AddTextToVideoClient />);
      case 'video-converter':
        return withSeo(<VideoConverterClient />);
      case 'video-to-gif':
        return withSeo(<VideoToGifClient />);
      default:
        return null;
    }
  };

  const specialTool = renderSpecialTool();

  let toolContent;
  if (specialTool) {
    toolContent = specialTool;
  } else {
    toolContent = (
      <ToolShell
        title={title}
        description={description}
        acceptedFormats={acceptedFormats}
        maxFileSize={maxFileSize}
        features={features}
        useCases={useCases}
        faq={faq}
        category={category}
        categoryLabel={categoryLabel}
        standalone={toolId === 'markdown-to-html' ? <MarkdownToHtml /> : undefined}
        steps={toolId === 'markdown-to-html' ? MARKDOWN_STEPS : undefined}
      >
        {({ file, onReset }) => {
          switch (toolId) {
            case 'jpg-to-png': return <JpgToPngConverter file={file} onReset={onReset} />;
            case 'jpg-to-webp': return <JpgToWebpConverter file={file} onReset={onReset} />;
            case 'png-to-jpg': return <PngToJpgConverter file={file} onReset={onReset} />;
            case 'png-to-webp': return <PngToWebpConverter file={file} onReset={onReset} />;
            case 'webp-to-png': return <WebpToPngConverter file={file} onReset={onReset} />;
            case 'webp-to-jpg': return <WebpToJpgConverter file={file} onReset={onReset} />;
            case 'gif-to-png': return <GifToPngConverter file={file} onReset={onReset} />;
            case 'gif-to-jpg': return <GifToJpgConverter file={file} onReset={onReset} />;
            case 'gif-to-webp': return <GifToWebpConverter file={file} onReset={onReset} />;
            case 'bmp-to-png': return <BmpToPngConverter file={file} onReset={onReset} />;
            case 'bmp-to-jpg': return <BmpToJpgConverter file={file} onReset={onReset} />;
            case 'bmp-to-webp': return <BmpToWebpConverter file={file} onReset={onReset} />;
            case 'svg-to-png': return <SvgToPngConverter file={file} onReset={onReset} />;
            case 'svg-to-jpg': return <SvgToJpgConverter file={file} onReset={onReset} />;
            case 'svg-to-webp': return <SvgToWebpConverter file={file} onReset={onReset} />;
            case 'ico-to-png': return <IcoToPngConverter file={file} onReset={onReset} />;
            case 'image-metadata': return <ImageMetadataViewer file={file} onReset={onReset} />;
            case 'image-to-base64': return <ImageToBase64 file={file} onReset={onReset} />;
            case 'pdf-to-png': return <PdfToPngConverter file={file} onReset={onReset} />;
            case 'pdf-to-jpg': return <PdfToJpgConverter file={file} onReset={onReset} />;
            case 'pdf-compress': return <PdfCompressor file={file} onReset={onReset} />;
            case 'pdf-split': return <PdfSplitter file={file} onReset={onReset} />;
            case 'pdf-merge': return <PdfMerger file={file} onReset={onReset} />;
            case 'pdf-organize': return <PdfOrganizer file={file} onReset={onReset} />;
            case 'pdf-unlock': return <PdfUnlocker file={file} onReset={onReset} />;
            case 'pdf-rotate': return <PdfRotator file={file} onReset={onReset} />;
            case 'pdf-page-numbers': return <PdfPageNumbers file={file} onReset={onReset} />;
            case 'pdf-metadata': return <PdfMetadataEditor file={file} onReset={onReset} />;
            case 'pdf-watermark': return <PdfWatermark file={file} onReset={onReset} />;
            case 'pdf-delete-pages': return <PdfDeletePages file={file} onReset={onReset} />;
            case 'pdf-to-text': return <PdfToText file={file} onReset={onReset} />;
            case 'pdf-grayscale': return <PdfGrayscale file={file} onReset={onReset} />;
            case 'pdf-sign': return <PdfSign file={file} onReset={onReset} />;
            case 'pdf-header-footer': return <PdfHeaderFooter file={file} onReset={onReset} />;
            case 'pdf-flatten': return <PdfFlatten file={file} onReset={onReset} />;
            case 'pdf-crop': return <PdfCrop file={file} onReset={onReset} />;
            case 'dxf-to-pdf': return <DxfToPdf file={file} onReset={onReset} />;
            case 'excel-to-csv': return <ExcelToCsv file={file} onReset={onReset} />;
            case 'word-to-html': return <WordToHtml file={file} onReset={onReset} />;
            default:
              return (
                <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
                  <p className="font-medium">Tool component not found</p>
                  <p className="mt-2 text-sm">Tool ID: {toolId}</p>
                </div>
              );
          }
        }}
      </ToolShell>
    );
  }

  // The metronome renders sound instead of a file, so the WAV note does not apply to it.
  const writesAudioFile = category === 'audio' && toolId !== 'metronome';

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">
        {toolContent}
      </div>
      {writesAudioFile && (
        <div className="mx-auto max-w-4xl px-4 sm:px-6 w-full">
          <AudioOutputNote />
        </div>
      )}
      <div className="mx-auto max-w-4xl px-4 pb-24 sm:px-6 w-full">
        <RelatedTools
          categoryId={category}
          currentToolId={toolId}
          categoryLabel={categoryLabel}
        />
      </div>
    </div>
  );
}
