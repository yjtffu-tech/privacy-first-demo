/**
 * Comparison copy for the /alternatives pages.
 *
 * FACT-CHECK 2026-12-05 (see output/对比页事实核查-2026-12-05.md):
 * - Competitor limits below were read from each vendor's own pricing / product
 *   page on that date. Prices are described qualitatively because they vary by
 *   region and change; no stale dollar figures are hard-coded.
 * - Claims that could not be sourced ("banned in healthcare", "aggressive
 *   paywalls", specific paywall behaviour) were removed.
 * - Our own side only lists properties verified in this repo: file-size caps
 *   come from lib/tool-index.generated.ts, in-browser processing from the tool
 *   components. No offline / open-source / compliance claims are made.
 */

export interface CompetitorData {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  competitorPros: string[];
  competitorCons: string[];
  ourAdvantages: string[];
  comparisonRows: {
    feature: string;
    us: string | boolean;
    them: string | boolean;
    note?: string;
  }[];
  recommendedTools: {
    name: string;
    description: string;
    url: string;
    badge: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const competitorsData: Record<string, CompetitorData> = {
  ilovepdf: {
    slug: 'ilovepdf',
    name: 'iLovePDF',
    category: 'PDF Tools',
    tagline: 'A Browser-Based Alternative to iLovePDF',
    metaTitle: 'iLovePDF Alternative - Browser-Based PDF Tools | No File Upload',
    metaDescription:
      'Looking for an iLovePDF alternative? Merge, split, compress and convert PDFs in your browser. No file upload and no account required.',
    competitorPros: [
      'Well-known brand with a broad selection of PDF tools',
      'Web, desktop and mobile applications',
      'Cloud storage integrations',
    ],
    competitorCons: [
      'Free plan limits which tools and batch sizes are available',
      'Free tier caps file size per task',
      'Unlimited processing requires a Premium subscription',
      'Files are processed on iLovePDF cloud servers',
    ],
    ourAdvantages: [
      'Browser-Based: PDF operations run in your browser',
      'No File Upload: documents are not sent to our servers',
      'No Daily Quota: there is no per-day task counter',
      'No Account Required: tools work without sign-up',
      'Free to Use: all tools are available without a subscription',
    ],
    comparisonRows: [
      { feature: 'File Processing Location', us: 'In your browser', them: 'On iLovePDF cloud servers' },
      { feature: 'File Upload', us: 'Not required', them: 'Required for processing' },
      { feature: 'Free Tier Tasks', us: 'No daily task counter', them: 'Limited tools and batch sizes' },
      {
        feature: 'File Size on Free Tier',
        us: 'Up to 100 MB on select PDF tools',
        them: 'Capped per task on the free tier',
      },
      { feature: 'Paid Plan', us: 'Not required', them: 'Premium subscription for unlimited use' },
      { feature: 'Account Required', us: false, them: 'For paid features' },
      { feature: 'In-Browser Processing', us: true, them: false },
    ],
    recommendedTools: [
      {
        name: 'PDF Compressor',
        description: 'Reduce PDF file size in your browser without sending the document to a server.',
        url: '/tools/pdf/pdf-compress',
        badge: 'Popular',
      },
      {
        name: 'PDF Merger',
        description: 'Combine multiple PDF files into a single document locally.',
        url: '/tools/pdf/pdf-merge',
        badge: 'Common',
      },
      {
        name: 'PDF Splitter',
        description: 'Extract specific pages or split a multi-page document.',
        url: '/tools/pdf/pdf-split',
        badge: 'Fast',
      },
      {
        name: 'PDF to JPG / PNG',
        description: 'Rasterize PDF pages into images in your browser.',
        url: '/tools/pdf/pdf-to-png',
        badge: 'Utility',
      },
    ],
    faqs: [
      {
        question: 'Why choose Leyun Tools over iLovePDF?',
        answer:
          'iLovePDF processes files on its cloud servers and limits free-tier tools and batch sizes. Leyun Tools runs PDF operations in your browser, so the document is not uploaded and there is no daily task counter.',
      },
      {
        question: 'Is Leyun Tools free without daily limits?',
        answer:
          'Yes. Every tool is available without a subscription, and we do not apply a per-day counter to merges, splits or compressions.',
      },
      {
        question: 'Do I need to upload sensitive documents to use these tools?',
        answer:
          'No. File processing happens in your browser. For regulated workloads, review your own compliance requirements before using any web-based tool.',
      },
    ],
  },
  smallpdf: {
    slug: 'smallpdf',
    name: 'Smallpdf',
    category: 'PDF Tools',
    tagline: 'A Browser-Based Alternative to Smallpdf',
    metaTitle: 'Smallpdf Alternative - Browser PDF Tools | No File Upload',
    metaDescription:
      'Looking for a Smallpdf alternative? Compress, convert and organize PDFs in your browser with no daily download counter and no upload.',
    competitorPros: [
      'Polished interface and mobile apps',
      'Electronic signature features',
      'ISO/IEC 27001 certified infrastructure (as stated by Smallpdf)',
    ],
    competitorCons: [
      'Free plan limits daily document downloads',
      'Unlimited access requires a Pro subscription',
      'Files are processed through Smallpdf cloud infrastructure',
      'Cloud storage is offered for documents on paid plans',
    ],
    ourAdvantages: [
      'No Daily Download Counter: process as many files as needed',
      'No Subscription: all tools are free to use',
      'In-Browser Processing: documents stay on your machine',
      'No Sign-Up Wall: tools work without an account',
    ],
    comparisonRows: [
      { feature: 'Daily Free Downloads', us: 'No daily counter', them: 'Limited on the free plan' },
      { feature: 'File Processing Location', us: 'In your browser', them: 'On Smallpdf servers' },
      { feature: 'Paid Plan', us: 'Not required', them: 'Pro subscription for unlimited access' },
      { feature: 'Sign-Up', us: false, them: 'Optional on the free tier' },
      { feature: 'Cloud Storage', us: 'Not offered', them: 'Available on paid plans' },
      {
        feature: 'File Size',
        us: 'Up to 100 MB on select PDF tools',
        them: 'Limited on the free tier',
      },
      { feature: 'In-Browser Processing', us: true, them: false },
    ],
    recommendedTools: [
      {
        name: 'PDF Compressor',
        description: 'Compress a PDF locally without a daily download counter.',
        url: '/tools/pdf/pdf-compress',
        badge: 'Popular',
      },
      {
        name: 'PDF Organize & Delete Pages',
        description: 'Reorder, rotate or remove pages in your browser.',
        url: '/tools/pdf/pdf-organize',
        badge: 'Flexible',
      },
      {
        name: 'Images to PDF Converter',
        description: 'Combine photos into a PDF without uploading them.',
        url: '/tools/pdf/images-to-pdf',
        badge: 'Private',
      },
      {
        name: 'PDF Page Numbers',
        description: 'Add page numbers to a document locally.',
        url: '/tools/pdf/pdf-page-numbers',
        badge: 'Utility',
      },
    ],
    faqs: [
      {
        question: 'How does Leyun Tools compare to the Smallpdf free tier?',
        answer:
          'Smallpdf limits how many documents free users can download each day. Leyun Tools applies no daily download counter and does not require a subscription.',
      },
      {
        question: 'Why are these tools free when Smallpdf has a paid plan?',
        answer:
          'Smallpdf operates a cloud processing service. Our tools run the conversion in your browser, so there is no per-document server cost to cover.',
      },
    ],
  },
  cloudconvert: {
    slug: 'cloudconvert',
    name: 'CloudConvert',
    category: 'File Converters',
    tagline: 'An In-Browser Alternative to CloudConvert',
    metaTitle: 'CloudConvert Alternative - Browser File Converter | No Daily Credit Cap',
    metaDescription:
      'Looking for a CloudConvert alternative? Convert images, PDFs and data formats in your browser, with no daily credit quota and no upload.',
    competitorPros: [
      'Supports a very wide range of niche file formats',
      'Developer API with custom conversion presets',
      'ISO 27001 certified infrastructure (as stated by CloudConvert)',
    ],
    competitorCons: [
      'Free plan includes 10 conversion credits per day',
      'Higher volumes require paid credits or a subscription',
      'Conversions run on CloudConvert cloud servers',
      'Free tier caps file size at 1 GB and processing time at 5 minutes',
    ],
    ourAdvantages: [
      'No Daily Credit Cap: convert as often as needed',
      'In-Browser Processing: no conversion queue',
      'No File Upload: files stay on your device',
      'Major Web, Image and PDF formats supported',
    ],
    comparisonRows: [
      { feature: 'Free Daily Quota', us: 'No daily cap', them: '10 conversion credits per day' },
      { feature: 'File Processing Location', us: 'In your browser', them: 'On CloudConvert servers' },
      { feature: 'Paid Plan', us: 'Not required', them: 'Credits or a monthly subscription' },
      { feature: 'Account', us: false, them: 'Required for the free plan' },
      {
        feature: 'Max File Size',
        us: 'Up to 100 MB on select tools',
        them: '1 GB on the free plan',
      },
      { feature: 'In-Browser Processing', us: true, them: false },
    ],
    recommendedTools: [
      {
        name: 'Image Resizer & Scaler',
        description: 'Resize images by pixels or percentage with adjustable output quality.',
        url: '/tools/image/image-resizer',
        badge: 'Popular',
      },
      {
        name: 'JPG to PNG Converter',
        description: 'Convert JPEG images to PNG locally.',
        url: '/tools/image/jpg-to-png',
        badge: 'Common',
      },
      {
        name: 'WebP to JPG / PNG',
        description: 'Convert WebP files to widely supported formats.',
        url: '/tools/image/webp-to-jpg',
        badge: 'Compatible',
      },
      {
        name: 'SVG to PNG Rasterizer',
        description: 'Render SVG artwork to a high-resolution PNG.',
        url: '/tools/image/svg-to-png',
        badge: 'High DPI',
      },
    ],
    faqs: [
      {
        question: 'Why switch from CloudConvert to Leyun Tools?',
        answer:
          'CloudConvert gives free users 10 conversion credits per day. Leyun Tools has no credit system, and conversions run in your browser rather than in a server queue.',
      },
      {
        question: 'Does in-browser conversion change the output quality?',
        answer:
          'Output depends on the format and the settings you choose. Our image tools expose quality controls where the format supports them, and you can inspect the result before downloading.',
      },
    ],
  },
  tinypng: {
    slug: 'tinypng',
    name: 'TinyPNG',
    category: 'Image Tools',
    tagline: 'An In-Browser Alternative to TinyPNG',
    metaTitle: 'TinyPNG Alternative - Browser Image Compression | No File Upload',
    metaDescription:
      'Looking for a TinyPNG alternative? Compress and convert images in your browser with no 20-image session cap and no server upload.',
    competitorPros: [
      'Long-established lossy PNG compression',
      'WordPress and design-tool plugins',
      'Simple drag-and-drop interface',
    ],
    competitorCons: [
      'Free web tier accepts up to 20 images per session',
      'Each image is limited to 5 MB on the free web tier',
      'Images are uploaded to Tinify servers and stored temporarily',
      'Higher limits require a paid Web Pro or Ultra plan',
    ],
    ourAdvantages: [
      'Up to 50 MB for common image formats',
      'No 20-image session cap',
      'In-Browser Processing: images are not uploaded',
      'Adjustable output quality on Image Resizer',
    ],
    comparisonRows: [
      {
        feature: 'Max Image Size',
        us: 'Up to 50 MB on image tools',
        them: '5 MB per image on the free web tier',
      },
      { feature: 'Images per Session', us: 'No 20-image cap', them: '20 images on the free web tier' },
      { feature: 'File Processing Location', us: 'In your browser', them: 'Uploaded to Tinify servers' },
      { feature: 'Account', us: false, them: 'Not needed for the free web tier' },
      { feature: 'Adjustable Quality', us: true, them: false },
      { feature: 'In-Browser Processing', us: true, them: false },
    ],
    recommendedTools: [
      {
        name: 'Image Resizer & Optimizer',
        description: 'Resize dimensions and set output quality with a live preview.',
        url: '/tools/image/image-resizer',
        badge: 'Recommended',
      },
      {
        name: 'PNG to WebP Converter',
        description: 'Convert PNG assets to WebP locally.',
        url: '/tools/image/png-to-webp',
        badge: 'Modern Web',
      },
      {
        name: 'JPG to WebP Converter',
        description: 'Convert JPEG images to WebP in your browser.',
        url: '/tools/image/jpg-to-webp',
        badge: 'Common',
      },
    ],
    faqs: [
      {
        question: 'How is this different from TinyPNG?',
        answer:
          'TinyPNG uploads images to Tinify servers and limits the free web tier to 20 images per session at 5 MB each. Leyun Tools processes images in your browser, with a 50 MB cap on common image formats.',
      },
      {
        question: 'Can I compress files larger than 5 MB?',
        answer:
          'Yes. Image tools on this site accept files up to 50 MB for common formats, and the limit is enforced in your browser before processing starts.',
      },
    ],
  },
};
