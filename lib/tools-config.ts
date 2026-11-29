/**
 * Tools Configuration
 * 
 * Central registry for all tools with comprehensive SEO metadata.
 * Each tool has unique, SEO-optimized content for maximum search visibility.
 */

export interface Tool {
  id: string;
  name: string;
  slug: string;
  category: ToolCategoryId;
  categoryLabel: string;
  description: string;
  longDescription: string;
  keywords: string[];
  icon: string;
  acceptedFormats: string[];
  maxFileSize: number;
  // SEO-specific fields
  seo: {
    title: string;
    metaDescription: string;
    h1: string;
    features: string[];
    useCases: string[];
    faq: { question: string; answer: string }[];
  };
}

export type ToolCategoryId = 'image' | 'pdf' | 'text' | 'date' | 'video' | 'audio' | 'json' | 'crypto' | 'web';

export interface ToolCategory {
  id: ToolCategoryId;
  label: string;
  description: string;
  icon: string;
  color: string;
}

// ============================================
// Tool Categories
// ============================================

export const toolCategories: ToolCategory[] = [
  {
    id: 'image',
    label: 'Image Tools',
    description: 'Convert, compress, and manipulate images',
    icon: 'Image',
    color: 'bg-blue-500',
  },
  {
    id: 'pdf',
    label: 'PDF Tools',
    description: 'Split, merge, and convert PDF files',
    icon: 'FileText',
    color: 'bg-red-500',
  },
  {
    id: 'text',
    label: 'Text Tools',
    description: 'Text formatting, conversion, and analysis',
    icon: 'Type',
    color: 'bg-green-500',
  },
  {
    id: 'date',
    label: 'Date & Time',
    description: 'Timestamp, formatting, and duration tools',
    icon: 'Calendar',
    color: 'bg-orange-500',
  },
  {
    id: 'json',
    label: 'JSON Tools',
    description: 'Format, validate, and convert JSON data',
    icon: 'FileJson',
    color: 'bg-emerald-500',
  },
  {
    id: 'crypto',
    label: 'Crypto & Security',
    description: 'Hash generators, encryption, and encoding',
    icon: 'ShieldLock',
    color: 'bg-slate-600',
  },
  {
    id: 'web',
    label: 'Web Tools',
    description: 'Formatters, Generators, and Utilities',
    icon: 'Globe',
    color: 'bg-indigo-500',
  },
  {
    id: 'audio',
    label: 'Audio Tools',
    description: 'Edit, combine, and generate audio in the browser',
    icon: 'Music',
    color: 'bg-pink-500',
  },
  {
    id: 'video',
    label: 'Video Tools',
    description: 'GIF and video utilities that run in the browser',
    icon: 'Video',
    color: 'bg-purple-500',
  },
];

// ============================================
// Tools Registry with SEO Metadata
// ============================================

export const toolsConfig: Tool[] = [
  // ─────────────────────────────────────────
  // Image Resizer - Top tool for SEO
  // ─────────────────────────────────────────
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    slug: 'image-resizer',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Resize images online free. Change photo dimensions by pixels, percentage, or social media presets. No upload required.',
    longDescription: 'Free online image resizer tool to change photo dimensions instantly. Resize images by exact pixels, scale by percentage, or use built-in presets for Facebook, Instagram, Twitter, LinkedIn, YouTube thumbnails, and more. No file upload - your photos are processed in your browser and are not uploaded to our servers. Perfect for resizing images for websites, social media, email attachments, and printing.',
    keywords: [
      'image resizer',
      'resize image online',
      'photo resizer',
      'resize photo',
      'image dimension changer',
      'resize image free',
      'image size reducer',
      'picture resizer',
      'resize jpg',
      'resize png',
      'resize image for instagram',
      'resize image for facebook',
      'resize image for twitter',
      'resize image for linkedin',
      'resize image for youtube thumbnail',
      'resize images for web',
      'bulk image resizer',
      'change image size',
      'reduce image dimensions',
      'photo dimension changer',
      'online photo resizer free',
      'resize image without losing quality',
      'image scaler',
      'resize multiple images',
      'social media image resizer',
      'passport photo resizer',
      'thumbnail maker',
      'resize image to specific size',
      'crop and resize image',
      'resize picture online',
    ],
    icon: 'Maximize2',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'],
    maxFileSize: 50,
    seo: {
      title: 'Image Resizer - Resize Images Online Free | No Upload Required',
      metaDescription: 'Resize images online for free. Change photo dimensions by pixels, percentage, or social media presets. No upload needed - private by design browser-based tool.',
      h1: 'Resize Images Online - Free Photo Resizer Tool',
      features: [
        'Resize by exact pixel dimensions (width & height)',
        'Scale images by percentage (25%, 50%, 75%, 100%, 150%, 200%)',
        'Social media presets for Instagram, Facebook, Twitter, LinkedIn, YouTube',
        'Maintain aspect ratio to prevent image distortion',
        'Export to JPG, PNG, or WebP format',
        'Adjustable quality settings for optimal file size vs quality',
        'Real-time preview of resized output',
        'No file upload - browser-based processing',
        'Runs in the browser after page load',
        'Free forever with no registration required',
        'Supports batch resizing of multiple images',
        'High-quality resizing using advanced interpolation',
      ],
      useCases: [
        'Resize images for website optimization and faster page loading',
        'Prepare photos for social media (Instagram posts, Facebook covers, Twitter headers)',
        'Create YouTube video thumbnails (1280×720)',
        'Resize profile pictures and avatars',
        'Reduce image file size for email attachments',
        'Prepare passport photos and ID card images',
        'Create favicons and app icons',
        'Resize product images for e-commerce (Amazon, eBay, Etsy)',
        'Prepare images for print (posters, flyers, business cards)',
        'Optimize images for blog posts and articles',
        'Resize screenshots for documentation',
        'Create banner ads and web graphics',
      ],
      faq: [
        {
          question: 'How do I resize an image to a specific size?',
          answer: 'Upload your image, then enter the exact width and height in pixels. You can also lock the aspect ratio to maintain proportions while resizing. The image resizer will instantly generate a preview of your resized photo.',
        },
        {
          question: 'Can I resize an image without losing quality?',
          answer: 'Yes! Our image resizer uses high-quality interpolation algorithms to preserve image quality. For best results when enlarging, use PNG or WebP format, and when reducing size, JPEG with 85-92% quality provides the best balance.',
        },
        {
          question: 'What are the ideal image sizes for social media?',
          answer: 'Instagram: 1080×1080 (square), 1080×1350 (portrait), 1080×1920 (story). Facebook: 1200×630 (post), 820×312 (cover). Twitter: 1200×675 (post), 1500×500 (header). LinkedIn: 1200×627 (post). YouTube thumbnail: 1280×720.',
        },
        {
          question: 'Is this image resizer really free?',
          answer: 'Yes, completely free! No watermarks, no registration, no hidden fees. The tool runs entirely in your browser, so there are no server costs for us to pass on to you.',
        },
        {
          question: 'Are my images uploaded to a server?',
          answer: 'No! Your images are processed 100% locally in your browser using JavaScript Canvas API. File processing runs in your browser and is not uploaded to our servers.',
        },
        {
          question: 'What image formats can I resize?',
          answer: 'Our resizer supports all common image formats including JPEG/JPG, PNG, WebP, GIF, and BMP. You can also choose your output format (JPEG, PNG, or WebP) regardless of the input format.',
        },
        {
          question: 'How do I resize an image by percentage?',
          answer: 'Switch to the "Percent" tab after uploading your image. Use the slider or quick buttons (25%, 50%, 75%, 100%) to scale your image proportionally. This is perfect when you need to make an image smaller but don\'t know the exact dimensions.',
        },
        {
          question: 'Can I resize images for printing?',
          answer: 'Yes! For high-quality prints, keep the resolution at 300 DPI. For a 4×6 inch print, size your image to 1200×1800 pixels. For posters and large prints, scale up accordingly while maintaining high quality settings.',
        },
        {
          question: 'What\'s the maximum file size I can resize?',
          answer: 'You can resize images up to 50MB. Larger files may be slow to process depending on your device\'s capabilities since all processing happens locally in your browser.',
        },
        {
          question: 'Can I resize multiple images at once?',
          answer: 'Currently, you can resize one image at a time. This ensures maximum quality and gives you precise control over each image. Batch resizing feature is coming soon!',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // JPG/JPEG Converters
  // ─────────────────────────────────────────
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    slug: 'jpg-to-png',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert JPG images to PNG format with transparency support',
    longDescription: 'Free online JPG to PNG converter. Transform your JPEG images to PNG format instantly in your browser. Perfect for adding transparency, preserving quality for graphics, and creating web-ready images.',
    keywords: ['jpg to png', 'jpeg to png', 'convert jpg to png', 'jpg png converter', 'image converter', 'free online converter', 'transparent png'],
    icon: 'Image',
    acceptedFormats: ['.jpg', '.jpeg'],
    maxFileSize: 50,
    seo: {
      title: 'JPG to PNG Converter - Free Online Image Converter | No Upload Required',
      metaDescription: 'Convert JPG to PNG online for free. No upload needed - your images stay private. Add transparency support, preserve quality, and download instantly.',
      h1: 'Convert JPG to PNG Online - Free & Private',
      features: [
        'Instant conversion in your browser',
        'No file upload - private by design',
        'Preserves image quality',
        'Supports transparency',
        'Runs in the browser',
        'No registration required',
      ],
      useCases: [
        'Add transparency to images',
        'Create logos and graphics',
        'Prepare images for web design',
        'Convert photos for editing software',
      ],
      faq: [
        {
          question: 'Is my image uploaded to a server?',
          answer: 'No! Your image is processed entirely in your browser. It is processed in your browser and is not uploaded to our servers.',
        },
        {
          question: 'Will converting to PNG increase file size?',
          answer: 'PNG files are typically larger than JPG because they use lossless compression. However, they preserve all image quality and support transparency.',
        },
        {
          question: 'Can I convert multiple images at once?',
          answer: 'Currently, you can convert one image at a time. Batch conversion is coming soon!',
        },
      ],
    },
  },

  {
    id: 'jpg-to-webp',
    name: 'JPG to WebP',
    slug: 'jpg-to-webp',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert JPG to WebP for smaller file sizes and faster websites',
    longDescription: 'Convert your JPEG images to modern WebP format. Reduce file sizes by 25-35% while maintaining quality. Perfect for web optimization and faster page loading.',
    keywords: ['jpg to webp', 'jpeg to webp', 'convert jpg to webp', 'webp converter', 'image optimization', 'web performance', 'compress images'],
    icon: 'Image',
    acceptedFormats: ['.jpg', '.jpeg'],
    maxFileSize: 50,
    seo: {
      title: 'JPG to WebP Converter - Optimize Images for Web | Free Online Tool',
      metaDescription: 'Convert JPG to WebP for 25-35% smaller files. Free online converter that runs in your browser. Optimize images for faster websites.',
      h1: 'Convert JPG to WebP - Optimize for Web Performance',
      features: [
        '25-35% smaller than JPEG',
        'Maintains visual quality',
        'Supported by all modern browsers',
        'Browser-based processing',
        'Instant download',
        'No quality loss',
      ],
      useCases: [
        'Website image optimization',
        'Reduce page load times',
        'Save storage space',
        'Improve Core Web Vitals',
      ],
      faq: [
        {
          question: 'What is WebP format?',
          answer: 'WebP is a modern image format developed by Google that provides superior compression. It creates files 25-35% smaller than JPEG with equivalent quality.',
        },
        {
          question: 'Do all browsers support WebP?',
          answer: 'Yes! All modern browsers including Chrome, Firefox, Safari, and Edge support WebP. Only very old browsers lack support.',
        },
        {
          question: 'Is WebP better than JPEG?',
          answer: 'For web use, yes! WebP offers better compression, smaller file sizes, and supports transparency and animation.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // PNG Converters
  // ─────────────────────────────────────────
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    slug: 'png-to-jpg',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert PNG images to JPG format for smaller file sizes',
    longDescription: 'Free online PNG to JPG converter. Reduce file sizes while maintaining quality. Perfect for photos, sharing on social media, and email attachments.',
    keywords: ['png to jpg', 'png to jpeg', 'convert png to jpg', 'png jpg converter', 'reduce image size', 'compress png'],
    icon: 'Image',
    acceptedFormats: ['.png'],
    maxFileSize: 50,
    seo: {
      title: 'PNG to JPG Converter - Reduce File Size Online | Free & Private',
      metaDescription: 'Convert PNG to JPG online for free. Reduce file sizes significantly while keeping great quality. No upload - works in your browser.',
      h1: 'Convert PNG to JPG - Reduce File Size Instantly',
      features: [
        'Significantly smaller files',
        'High quality compression',
        'Perfect for photos',
        'No upload required',
        'Instant conversion',
        'Free forever',
      ],
      useCases: [
        'Reduce image file size',
        'Prepare for email attachments',
        'Social media sharing',
        'Save storage space',
      ],
      faq: [
        {
          question: 'Will I lose transparency when converting to JPG?',
          answer: 'Yes, JPG does not support transparency. Transparent areas will be converted to white background.',
        },
        {
          question: 'How much smaller will my file be?',
          answer: 'JPG files are typically 50-80% smaller than PNG files, especially for photographs.',
        },
        {
          question: 'Is there quality loss?',
          answer: 'Our converter uses high quality settings (92%) to minimize visible quality loss while achieving good compression.',
        },
      ],
    },
  },

  {
    id: 'png-to-webp',
    name: 'PNG to WebP',
    slug: 'png-to-webp',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert PNG to WebP for optimized web images with transparency',
    longDescription: 'Convert PNG images to WebP format. Get smaller file sizes while keeping transparency support. Ideal for web graphics, logos, and icons.',
    keywords: ['png to webp', 'convert png to webp', 'webp with transparency', 'optimize png', 'compress png', 'web graphics'],
    icon: 'Image',
    acceptedFormats: ['.png'],
    maxFileSize: 50,
    seo: {
      title: 'PNG to WebP Converter - Compress with Transparency | Free Online',
      metaDescription: 'Convert PNG to WebP and reduce file size while keeping transparency. Free browser-based converter - no upload needed.',
      h1: 'Convert PNG to WebP - Smaller Files with Transparency',
      features: [
        'Keeps transparency',
        '25-35% smaller than PNG',
        'Ideal for web graphics',
        'Lossless compression option',
        'Browser-based',
        'Private & secure',
      ],
      useCases: [
        'Optimize logos for web',
        'Compress icons and graphics',
        'Reduce website load time',
        'Create efficient web assets',
      ],
      faq: [
        {
          question: 'Does PNG to WebP keep transparency?',
          answer: 'Yes! WebP fully supports transparency (alpha channel) just like PNG.',
        },
        {
          question: 'How much smaller will my PNG become?',
          answer: 'WebP files are typically 25-35% smaller than equivalent PNG files while maintaining the same quality.',
        },
        {
          question: 'Should I use WebP for all images?',
          answer: 'For web use, yes! WebP offers the best balance of quality and file size. For archival or editing, PNG may be preferable.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // WebP Converters
  // ─────────────────────────────────────────
  {
    id: 'webp-to-png',
    name: 'WebP to PNG',
    slug: 'webp-to-png',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert WebP images to universally compatible PNG format',
    longDescription: 'Convert WebP images to PNG format for maximum compatibility. Perfect when you need to edit images in software that doesn\'t support WebP or need a universally accepted format.',
    keywords: ['webp to png', 'convert webp to png', 'webp converter', 'open webp file', 'webp to image'],
    icon: 'Image',
    acceptedFormats: ['.webp'],
    maxFileSize: 50,
    seo: {
      title: 'WebP to PNG Converter - Universal Compatibility | Free Online',
      metaDescription: 'Convert WebP to PNG for universal compatibility. Free online converter - no upload needed. Works with all software and platforms.',
      h1: 'Convert WebP to PNG - Maximum Compatibility',
      features: [
        'Universal format support',
        'Preserves transparency',
        'Lossless conversion',
        'Compatible with all software',
        'No upload needed',
        'Runs in the browser',
      ],
      useCases: [
        'Edit in Photoshop/GIMP',
        'Share with legacy systems',
        'Print preparation',
        'Archive images',
      ],
      faq: [
        {
          question: 'Why convert WebP to PNG?',
          answer: 'PNG is universally supported by all image editors and systems. Some older software cannot open WebP files.',
        },
        {
          question: 'Is there quality loss in conversion?',
          answer: 'No! Both WebP and PNG support lossless encoding, so conversion preserves 100% of image quality.',
        },
        {
          question: 'Will the file be larger?',
          answer: 'Yes, PNG files are typically larger than WebP. This is the tradeoff for universal compatibility.',
        },
      ],
    },
  },

  {
    id: 'webp-to-jpg',
    name: 'WebP to JPG',
    slug: 'webp-to-jpg',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert WebP images to widely supported JPG format',
    longDescription: 'Convert WebP images to JPEG format. Perfect for sharing on platforms that don\'t support WebP, email attachments, and legacy system compatibility.',
    keywords: ['webp to jpg', 'webp to jpeg', 'convert webp', 'webp converter', 'save webp as jpg'],
    icon: 'Image',
    acceptedFormats: ['.webp'],
    maxFileSize: 50,
    seo: {
      title: 'WebP to JPG Converter - Share Anywhere | Free Online Tool',
      metaDescription: 'Convert WebP to JPG for universal sharing. Free browser-based converter - your images stay private. Download instantly.',
      h1: 'Convert WebP to JPG - Share on Any Platform',
      features: [
        'Maximum compatibility',
        'High quality output',
        'Small file sizes',
        'Perfect for sharing',
        'Browser-based',
        'No watermarks',
      ],
      useCases: [
        'Email attachments',
        'Social media sharing',
        'Legacy system support',
        'Printing services',
      ],
      faq: [
        {
          question: 'Why convert WebP to JPG?',
          answer: 'JPG is the most universally supported image format. Some email clients, social platforms, and software may not display WebP correctly.',
        },
        {
          question: 'Will I lose transparency?',
          answer: 'Yes, JPG doesn\'t support transparency. Any transparent areas will become white.',
        },
        {
          question: 'What quality setting is used?',
          answer: 'We use 92% quality for optimal balance between file size and visual quality.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // Other Format Converters
  // ─────────────────────────────────────────
  {
    id: 'bmp-to-png',
    name: 'BMP to PNG',
    slug: 'bmp-to-png',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert BMP bitmap images to compressed PNG format',
    longDescription: 'Convert large BMP files to compressed PNG format. Dramatically reduce file sizes while preserving perfect image quality. Ideal for modernizing old image archives.',
    keywords: ['bmp to png', 'convert bmp to png', 'bmp converter', 'compress bmp', 'bitmap to png'],
    icon: 'Image',
    acceptedFormats: ['.bmp'],
    maxFileSize: 100,
    seo: {
      title: 'BMP to PNG Converter - Compress Bitmap Images | Free Online',
      metaDescription: 'Convert BMP to PNG and reduce file size by up to 90%. Free online converter - no upload needed. Preserve quality while saving space.',
      h1: 'Convert BMP to PNG - Massive File Size Reduction',
      features: [
        'Up to 90% smaller files',
        'Lossless compression',
        'Perfect quality',
        'Web-compatible output',
        'Browser-based',
        'Free forever',
      ],
      useCases: [
        'Compress old screenshots',
        'Modernize image archives',
        'Prepare BMP for web',
        'Email large images',
      ],
      faq: [
        {
          question: 'How much smaller will my BMP become?',
          answer: 'PNG compression can reduce BMP files by 70-90% depending on image content, with no quality loss.',
        },
        {
          question: 'Why are BMP files so large?',
          answer: 'BMP (Bitmap) stores pixel data uncompressed. PNG uses lossless compression to achieve much smaller sizes.',
        },
        {
          question: 'Is there any quality difference?',
          answer: 'No! PNG uses lossless compression, meaning the converted image is pixel-perfect identical to the original.',
        },
      ],
    },
  },

  {
    id: 'gif-to-png',
    name: 'GIF to PNG',
    slug: 'gif-to-png',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert GIF images to PNG with better color depth',
    longDescription: 'Convert GIF images to PNG format. Get better color depth (16 million colors vs 256) and extract still frames from animated GIFs. Perfect for creating thumbnails.',
    keywords: ['gif to png', 'convert gif to png', 'gif converter', 'extract gif frame', 'animated gif to image'],
    icon: 'Image',
    acceptedFormats: ['.gif'],
    maxFileSize: 50,
    seo: {
      title: 'GIF to PNG Converter - Better Colors & Still Frames | Free Online',
      metaDescription: 'Convert GIF to PNG for better color depth and extract frames from animations. Free browser-based tool - no upload required.',
      h1: 'Convert GIF to PNG - Enhanced Quality & Frame Extraction',
      features: [
        'Full color depth (16M colors)',
        'Extract animation frames',
        'Better transparency handling',
        'Higher quality output',
        'Browser-based',
        'Instant processing',
      ],
      useCases: [
        'Create thumbnails from GIFs',
        'Get better color quality',
        'Extract key animation frames',
        'Edit in image software',
      ],
      faq: [
        {
          question: 'What happens with animated GIFs?',
          answer: 'The converter extracts the first frame of the animation. Multi-frame extraction is coming soon!',
        },
        {
          question: 'Why convert GIF to PNG?',
          answer: 'GIF is limited to 256 colors. PNG supports 16 million colors for much better quality static images.',
        },
        {
          question: 'Will the file be larger?',
          answer: 'It depends on the image. Simple graphics may be larger in PNG; complex images with gradients will have similar or smaller size.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // Additional GIF Converters
  // ─────────────────────────────────────────
  {
    id: 'gif-to-jpg',
    name: 'GIF to JPG',
    slug: 'gif-to-jpg',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert GIF images to JPG format for universal compatibility',
    longDescription: 'Convert GIF images to JPEG format. Extract still frames from animated GIFs and save them in the most widely supported image format. Perfect for thumbnails and sharing.',
    keywords: ['gif to jpg', 'gif to jpeg', 'convert gif', 'gif converter', 'animated gif to jpg', 'extract gif frame'],
    icon: 'Image',
    acceptedFormats: ['.gif'],
    maxFileSize: 50,
    seo: {
      title: 'GIF to JPG Converter - Extract Frames to JPEG | Free Online',
      metaDescription: 'Convert GIF to JPG online for free. Extract frames from animated GIFs and save as JPEG. Browser-based, no upload needed.',
      h1: 'Convert GIF to JPG - Extract & Share',
      features: [
        'Extract first frame',
        'Universal compatibility',
        'High quality output',
        'Small file sizes',
        'Browser-based',
        'Free forever',
      ],
      useCases: [
        'Create thumbnails',
        'Share on any platform',
        'Email compatibility',
        'Print services',
      ],
      faq: [
        {
          question: 'What happens to animated GIFs?',
          answer: 'The converter extracts the first frame of the animation and saves it as a JPG image.',
        },
        {
          question: 'Will I lose transparency?',
          answer: 'Yes, JPG does not support transparency. Transparent areas become white.',
        },
        {
          question: 'Is the quality good?',
          answer: 'We use 92% quality setting for optimal balance between file size and visual quality.',
        },
      ],
    },
  },

  {
    id: 'gif-to-webp',
    name: 'GIF to WebP',
    slug: 'gif-to-webp',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert GIF images to modern WebP format',
    longDescription: 'Convert GIF images to WebP format for modern web use. Extract still frames from animated GIFs and save in an optimized format perfect for websites.',
    keywords: ['gif to webp', 'convert gif to webp', 'gif converter', 'optimize gif', 'web optimization'],
    icon: 'Image',
    acceptedFormats: ['.gif'],
    maxFileSize: 50,
    seo: {
      title: 'GIF to WebP Converter - Modern Format | Free Online Tool',
      metaDescription: 'Convert GIF to WebP for better web performance. Extract frames from animated GIFs. Free browser-based converter.',
      h1: 'Convert GIF to WebP - Web Optimized',
      features: [
        'Modern web format',
        'Smaller file sizes',
        'Great quality',
        'Extract animation frames',
        'Browser-based',
        'No upload needed',
      ],
      useCases: [
        'Web optimization',
        'Create thumbnails',
        'Modern website images',
        'Performance improvement',
      ],
      faq: [
        {
          question: 'Is WebP better than GIF?',
          answer: 'For static images, WebP offers much better compression and quality. For animations, animated WebP can also be smaller.',
        },
        {
          question: 'Do all browsers support WebP?',
          answer: 'Yes! All modern browsers support WebP including Chrome, Firefox, Safari, and Edge.',
        },
        {
          question: 'What about the animation?',
          answer: 'This tool extracts the first frame. Animated WebP conversion is coming soon!',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // Additional BMP Converters
  // ─────────────────────────────────────────
  {
    id: 'bmp-to-jpg',
    name: 'BMP to JPG',
    slug: 'bmp-to-jpg',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert BMP bitmap images to compressed JPG format',
    longDescription: 'Convert large BMP files to compressed JPEG format. Dramatically reduce file sizes while maintaining good visual quality. Ideal for sharing and web use.',
    keywords: ['bmp to jpg', 'bmp to jpeg', 'convert bmp', 'bitmap converter', 'compress bmp', 'bmp to image'],
    icon: 'Image',
    acceptedFormats: ['.bmp'],
    maxFileSize: 100,
    seo: {
      title: 'BMP to JPG Converter - Compress Bitmap to JPEG | Free Online',
      metaDescription: 'Convert BMP to JPG and reduce file size by up to 95%. Free online converter - no upload needed. Preserve quality while saving space.',
      h1: 'Convert BMP to JPG - Maximum Compression',
      features: [
        'Up to 95% smaller files',
        'High quality output',
        'Fast conversion',
        'Web-ready format',
        'Browser-based',
        'Free forever',
      ],
      useCases: [
        'Compress screenshots',
        'Share large images',
        'Email attachments',
        'Web publishing',
      ],
      faq: [
        {
          question: 'How much smaller will my BMP become?',
          answer: 'JPG compression can reduce BMP files by 90-95%, making them much easier to share and store.',
        },
        {
          question: 'Is there quality loss?',
          answer: 'JPG uses lossy compression, but at 92% quality the difference is usually imperceptible.',
        },
        {
          question: 'Why are BMP files so large?',
          answer: 'BMP stores every pixel uncompressed. A 1920x1080 image can be 6MB+ as BMP but under 500KB as JPG.',
        },
      ],
    },
  },

  {
    id: 'bmp-to-webp',
    name: 'BMP to WebP',
    slug: 'bmp-to-webp',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert BMP bitmap images to modern WebP format',
    longDescription: 'Convert large BMP files to modern WebP format. Achieve maximum compression with excellent quality. The best choice for web optimization.',
    keywords: ['bmp to webp', 'convert bmp to webp', 'bitmap to webp', 'compress bmp', 'web optimization'],
    icon: 'Image',
    acceptedFormats: ['.bmp'],
    maxFileSize: 100,
    seo: {
      title: 'BMP to WebP Converter - Maximum Compression | Free Online',
      metaDescription: 'Convert BMP to WebP for the smallest possible file size. Free browser-based converter. Perfect for web optimization.',
      h1: 'Convert BMP to WebP - Ultimate Compression',
      features: [
        'Maximum compression',
        'Excellent quality',
        'Modern format',
        'Web optimized',
        'Browser-based',
        'No upload needed',
      ],
      useCases: [
        'Web optimization',
        'Compress old images',
        'Modernize archives',
        'Reduce storage',
      ],
      faq: [
        {
          question: 'Why choose WebP over JPG?',
          answer: 'WebP typically produces 25-35% smaller files than JPG at equivalent quality, making it ideal for web use.',
        },
        {
          question: 'How much will my BMP shrink?',
          answer: 'Converting BMP to WebP can reduce file size by 95% or more, depending on image content.',
        },
        {
          question: 'Is WebP widely supported?',
          answer: 'Yes! All modern browsers and many applications now support WebP.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // SVG Converters (Rasterize)
  // ─────────────────────────────────────────
  {
    id: 'svg-to-png',
    name: 'SVG to PNG',
    slug: 'svg-to-png',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert SVG vector graphics to PNG bitmap images',
    longDescription: 'Rasterize SVG vector graphics to PNG format. Convert scalable vector files to fixed-resolution bitmap images. Perfect for when you need a standard image format.',
    keywords: ['svg to png', 'convert svg', 'svg converter', 'rasterize svg', 'vector to bitmap', 'svg to image'],
    icon: 'Image',
    acceptedFormats: ['.svg'],
    maxFileSize: 10,
    seo: {
      title: 'SVG to PNG Converter - Rasterize Vector Graphics | Free Online',
      metaDescription: 'Convert SVG to PNG online for free. Rasterize vector graphics to bitmap images. Browser-based, no upload needed.',
      h1: 'Convert SVG to PNG - Rasterize Vectors',
      features: [
        'High quality output',
        'Preserves details',
        'Transparency support',
        'Instant conversion',
        'Browser-based',
        'Free forever',
      ],
      useCases: [
        'Use in non-vector software',
        'Create social media images',
        'Email logos',
        'Print preparation',
      ],
      faq: [
        {
          question: 'What resolution will my PNG be?',
          answer: 'The PNG will match the SVG\'s defined dimensions. For best results, ensure your SVG has appropriate width/height.',
        },
        {
          question: 'Will I lose scalability?',
          answer: 'Yes, PNG is a bitmap format. Once converted, the image cannot be scaled without quality loss. Keep your original SVG for future use.',
        },
        {
          question: 'Does it support transparency?',
          answer: 'Yes! PNG fully supports transparency, so your SVG\'s transparent areas will be preserved.',
        },
      ],
    },
  },

  {
    id: 'svg-to-jpg',
    name: 'SVG to JPG',
    slug: 'svg-to-jpg',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert SVG vector graphics to JPG for universal sharing',
    longDescription: 'Rasterize SVG vector graphics to JPEG format. Convert scalable vectors to the most universally supported image format. Ideal for sharing and email.',
    keywords: ['svg to jpg', 'svg to jpeg', 'convert svg', 'vector to jpg', 'rasterize svg'],
    icon: 'Image',
    acceptedFormats: ['.svg'],
    maxFileSize: 10,
    seo: {
      title: 'SVG to JPG Converter - Vector to JPEG | Free Online Tool',
      metaDescription: 'Convert SVG to JPG for universal compatibility. Rasterize vector graphics to JPEG. Free browser-based converter.',
      h1: 'Convert SVG to JPG - Universal Format',
      features: [
        'Universal compatibility',
        'Compact file size',
        'High quality',
        'Fast conversion',
        'Browser-based',
        'No upload needed',
      ],
      useCases: [
        'Share on any platform',
        'Email attachments',
        'Social media images',
        'Document embedding',
      ],
      faq: [
        {
          question: 'What happens to transparency?',
          answer: 'JPG doesn\'t support transparency. Transparent areas will be converted to a white background.',
        },
        {
          question: 'What size will my image be?',
          answer: 'The JPG will match your SVG\'s defined width and height dimensions.',
        },
        {
          question: 'Is the quality good?',
          answer: 'Yes! We use 92% quality setting for excellent visual quality with reasonable file size.',
        },
      ],
    },
  },

  {
    id: 'svg-to-webp',
    name: 'SVG to WebP',
    slug: 'svg-to-webp',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert SVG vector graphics to modern WebP format',
    longDescription: 'Rasterize SVG vector graphics to WebP format. Create optimized web-ready images from vector files. Best choice for web performance with quality output.',
    keywords: ['svg to webp', 'convert svg to webp', 'vector to webp', 'rasterize svg', 'web optimization'],
    icon: 'Image',
    acceptedFormats: ['.svg'],
    maxFileSize: 10,
    seo: {
      title: 'SVG to WebP Converter - Modern Web Format | Free Online',
      metaDescription: 'Convert SVG to WebP for optimal web performance. Rasterize vectors to modern format. Free browser-based tool.',
      h1: 'Convert SVG to WebP - Web Optimized',
      features: [
        'Modern format',
        'Excellent compression',
        'Transparency support',
        'Web optimized',
        'Browser-based',
        'Free forever',
      ],
      useCases: [
        'Web optimization',
        'Modern websites',
        'Performance focused',
        'App images',
      ],
      faq: [
        {
          question: 'Why convert SVG to WebP instead of using SVG?',
          answer: 'Some contexts don\'t support SVG (emails, certain apps). WebP offers great compression while maintaining quality.',
        },
        {
          question: 'Does WebP support transparency like SVG?',
          answer: 'Yes! WebP fully supports transparency (alpha channel), unlike JPG.',
        },
        {
          question: 'What about scalability?',
          answer: 'Unlike SVG, WebP is a bitmap format. Keep your original SVG for cases where scalability is needed.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // ICO Converter
  // ─────────────────────────────────────────
  {
    id: 'ico-to-png',
    name: 'ICO to PNG',
    slug: 'ico-to-png',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert Windows ICO icon files to PNG format',
    longDescription: 'Convert Windows icon files to PNG format. Extract icon images for web design, graphic design, and general use. Perfect for using icons in your projects.',
    keywords: ['ico to png', 'convert ico', 'icon converter', 'windows icon', 'favicon to png', 'icon to image'],
    icon: 'Image',
    acceptedFormats: ['.ico'],
    maxFileSize: 5,
    seo: {
      title: 'ICO to PNG Converter - Convert Icons to PNG | Free Online',
      metaDescription: 'Convert ICO to PNG online for free. Extract Windows icons to PNG format. Browser-based, no upload needed.',
      h1: 'Convert ICO to PNG - Extract Icons',
      features: [
        'Extract icon images',
        'PNG with transparency',
        'High quality output',
        'Instant conversion',
        'Browser-based',
        'Free forever',
      ],
      useCases: [
        'Web design projects',
        'Graphic design',
        'Extract favicons',
        'Documentation',
      ],
      faq: [
        {
          question: 'What if my ICO has multiple sizes?',
          answer: 'The browser will use the largest/best quality version available in the ICO file.',
        },
        {
          question: 'Is transparency preserved?',
          answer: 'Yes! PNG supports transparency, so icon transparency is fully preserved.',
        },
        {
          question: 'Can I convert favicons?',
          answer: 'Yes! Favicons are ICO files, and this tool converts them to PNG perfectly.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // Image Metadata & Utilities
  // ─────────────────────────────────────────
  {
    id: 'image-metadata',
    name: 'Image Metadata Viewer',
    slug: 'image-metadata',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'View detailed metadata and properties of your images',
    longDescription: 'Free online image metadata viewer. See file info, dimensions, color depth, and more. Analyze image properties instantly in your browser without uploading.',
    keywords: ['image metadata', 'image properties', 'image info', 'exif viewer', 'image analyzer', 'image dimensions'],
    icon: 'Info',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.ico'],
    maxFileSize: 50,
    seo: {
      title: 'Image Metadata Viewer - View Image Properties | Free Online',
      metaDescription: 'View image metadata online for free. See dimensions, file size, color info, and more. private by design - no upload required.',
      h1: 'Image Metadata Viewer - Analyze Images',
      features: [
        'View dimensions & size',
        'Color information',
        'Aspect ratio',
        'File type detection',
        'Copy values easily',
        'private by design',
      ],
      useCases: [
        'Check image dimensions',
        'Analyze file properties',
        'Verify image quality',
        'Debug image issues',
      ],
      faq: [
        {
          question: 'What metadata can I see?',
          answer: 'You can see file name, size, type, dimensions, aspect ratio, megapixels, color depth, and transparency info.',
        },
        {
          question: 'Does this read EXIF data?',
          answer: 'This viewer shows basic image properties. For detailed EXIF data (camera info, GPS), a specialized EXIF tool may be needed.',
        },
        {
          question: 'Is my image uploaded?',
          answer: 'No! Your image is processed entirely in your browser. It is processed in your browser and is not uploaded to our servers.',
        },
      ],
    },
  },
  {
    id: 'image-to-base64',
    name: 'Image to Base64',
    slug: 'image-to-base64',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert images to Base64 encoded strings',
    longDescription: 'Free online image to Base64 converter. Convert any image to Data URL or raw Base64 string. Perfect for embedding images in HTML, CSS, or JSON. All processing happens in your browser.',
    keywords: ['image to base64', 'convert image to base64', 'base64 encoder', 'data url', 'embed image', 'inline image'],
    icon: 'Code',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.svg', '.ico'],
    maxFileSize: 10,
    seo: {
      title: 'Image to Base64 Converter - Encode Images | Free Online',
      metaDescription: 'Convert images to Base64 online for free. Get Data URL, HTML img tag, or CSS code. Perfect for embedding images. private by design.',
      h1: 'Convert Image to Base64',
      features: [
        'Data URL output',
        'Raw Base64 string',
        'HTML img tag',
        'CSS background code',
        'Copy & download',
        'private by design',
      ],
      useCases: [
        'Embed in HTML/CSS',
        'Store in databases',
        'Send via APIs',
        'Reduce HTTP requests',
      ],
      faq: [
        {
          question: 'Why use Base64 for images?',
          answer: 'Base64 lets you embed images directly in HTML/CSS/JSON, reducing HTTP requests and simplifying deployment.',
        },
        {
          question: 'Does Base64 increase file size?',
          answer: 'Yes, Base64 encoding increases size by about 33%. It is best for small images like icons.',
        },
        {
          question: 'What formats are supported?',
          answer: 'All common image formats: JPG, PNG, GIF, WebP, BMP, SVG, and ICO.',
        },
      ],
    },
  },
  {
    id: 'base64-to-image',
    name: 'Base64 to Image',
    slug: 'base64-to-image',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Convert Base64 strings back to image files',
    longDescription: 'Free online Base64 to image converter. Decode Base64 strings or Data URLs back to downloadable images. Supports PNG, JPEG, and WebP output formats.',
    keywords: ['base64 to image', 'decode base64', 'base64 decoder', 'data url to image', 'convert base64 to png'],
    icon: 'Image',
    acceptedFormats: [],
    maxFileSize: 10,
    seo: {
      title: 'Base64 to Image Converter - Decode Base64 | Free Online',
      metaDescription: 'Convert Base64 to image online for free. Decode Base64 strings to PNG, JPEG, or WebP. Preview and download instantly. private by design.',
      h1: 'Convert Base64 to Image',
      features: [
        'Paste Base64 string',
        'Supports data URLs',
        'Auto-detect format',
        'Download as PNG/JPEG/WebP',
        'Preview before download',
        'private by design',
      ],
      useCases: [
        'Decode embedded images',
        'Extract from APIs',
        'Debug Base64 data',
        'Convert for editing',
      ],
      faq: [
        {
          question: 'What input formats work?',
          answer: 'Both raw Base64 strings and complete data URLs (data:image/...) are supported.',
        },
        {
          question: 'Can I choose output format?',
          answer: 'Yes! Download as PNG (best quality), JPEG (smaller size), or WebP (modern format).',
        },
        {
          question: 'Is my data secure?',
          answer: 'Yes! Everything is processed in your browser. No data is sent to any server.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────
  // PDF Tools
  // ─────────────────────────────────────────
  {
    id: 'pdf-to-png',
    name: 'PDF to PNG',
    slug: 'pdf-to-png',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert PDF document pages to high-quality PNG images',
    longDescription: 'Free online PDF to PNG converter. Extract pages from your PDF documents as high-resolution PNG images. Perfect for presentations, document sharing, and archiving. All processing happens in your browser.',
    keywords: ['pdf to png', 'pdf to image', 'convert pdf to png', 'extract pdf pages', 'pdf converter', 'pdf image extractor', 'free pdf converter'],
    icon: 'FileText',
    acceptedFormats: ['.pdf'],
    maxFileSize: 50,
    seo: {
      title: 'PDF to PNG Converter - Extract PDF Pages as Images | Free Online',
      metaDescription: 'Convert PDF to PNG online for free. Extract high-quality images from PDF pages. Browser-based, no upload needed. Perfect for presentations and sharing.',
      h1: 'Convert PDF to PNG - Extract Pages as Images',
      features: [
        'High-quality output',
        'All pages extracted',
        'Adjustable resolution',
        'Browser-based',
        'No file upload',
        'Free forever',
      ],
      useCases: [
        'Create presentation slides',
        'Share document pages',
        'Archive documents as images',
        'Extract PDF graphics',
      ],
      faq: [
        {
          question: 'What resolution are the PNG images?',
          answer: 'By default, we render at 2x scale (144 DPI) for excellent quality. This produces crisp images suitable for most use cases.',
        },
        {
          question: 'Can I convert specific pages only?',
          answer: 'Currently, all pages are converted. Page range selection is coming soon!',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Absolutely! Your PDF is processed entirely in your browser. No data is ever uploaded to any server.',
        },
        {
          question: 'What about password-protected PDFs?',
          answer: 'Password-protected PDFs are not currently supported. You\'ll need to remove the password first.',
        },
      ],
    },
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    slug: 'pdf-to-jpg',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert PDF document pages to compressed JPG images',
    longDescription: 'Free online PDF to JPG converter. Extract pages from your PDF documents as compressed JPG images. Smaller file sizes than PNG, perfect for web sharing and email attachments. All processing happens in your browser.',
    keywords: ['pdf to jpg', 'pdf to jpeg', 'convert pdf to jpg', 'extract pdf pages', 'pdf converter', 'pdf image extractor', 'free pdf converter'],
    icon: 'FileText',
    acceptedFormats: ['.pdf'],
    maxFileSize: 50,
    seo: {
      title: 'PDF to JPG Converter - Extract PDF Pages as JPEG Images | Free Online',
      metaDescription: 'Convert PDF to JPG online for free. Extract compressed JPEG images from PDF pages. Smaller file sizes, perfect for sharing. Browser-based, no upload needed.',
      h1: 'Convert PDF to JPG - Extract Pages as JPEG Images',
      features: [
        'Compressed output',
        'Smaller file sizes',
        'All pages extracted',
        'Browser-based',
        'No file upload',
        'Free forever',
      ],
      useCases: [
        'Share via email',
        'Embed in documents',
        'Web publishing',
        'Social media sharing',
      ],
      faq: [
        {
          question: 'Why choose JPG over PNG?',
          answer: 'JPG files are smaller than PNG, making them ideal for sharing via email or uploading to websites. However, PNG preserves quality better for text-heavy documents.',
        },
        {
          question: 'What quality are the JPG images?',
          answer: 'We use 92% quality by default, which provides excellent visual quality while still achieving good compression.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Absolutely! Your PDF is processed entirely in your browser. No data is ever uploaded to any server.',
        },
      ],
    },
  },
  {
    id: 'pdf-compress',
    name: 'PDF Compressor',
    slug: 'pdf-compress',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Compress PDF files to reduce file size with customizable quality presets',
    longDescription: 'Free online PDF compressor. Reduce PDF file sizes with four compression presets: Extreme, High, Medium, and Low. Choose the perfect balance between file size and quality. All processing happens in your browser for maximum privacy.',
    keywords: ['pdf compressor', 'compress pdf', 'reduce pdf size', 'pdf compression', 'shrink pdf', 'optimize pdf', 'free pdf compressor', 'online pdf compressor'],
    icon: 'FileText',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'PDF Compressor - Reduce PDF Size Online | Free & Private',
      metaDescription: 'Compress PDF files online for free. Choose from 4 quality presets to reduce file size. Browser-based, no upload needed. private by design and secure.',
      h1: 'Compress PDF - Reduce File Size Instantly',
      features: [
        '4 compression presets',
        'Adjustable quality levels',
        'No file upload needed',
        'Browser-based processing',
        'private by design & secure',
        'Free forever',
      ],
      useCases: [
        'Reduce PDF for email',
        'Optimize for web upload',
        'Save storage space',
        'Share large documents',
      ],
      faq: [
        {
          question: 'What are the compression presets?',
          answer: 'We offer 4 presets: Extreme (60-80% reduction), High (40-60%), Medium (20-40%), and Low (10-20%). Choose based on your needs for file size vs quality.',
        },
        {
          question: 'Will compression affect PDF quality?',
          answer: 'Higher compression levels may reduce image quality in the PDF. Text and vector graphics remain sharp. Use Low or Medium presets for documents with important images.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Absolutely! Your PDF is processed entirely in your browser. No data is ever uploaded to any server.',
        },
        {
          question: 'What types of PDFs work best?',
          answer: 'PDFs with embedded images see the most compression. Text-only documents may not reduce as much since text is already efficient.',
        },
      ],
    },
  },
  {
    id: 'pdf-split',
    name: 'Split PDF',
    slug: 'pdf-split',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Split PDF files and extract pages',
    longDescription: 'Free online PDF splitter. Extract pages from your PDF documents easily. Select pages visually or by page number. No quality loss - extracted pages maintain original quality. All processing happens in your browser.',
    keywords: ['split pdf', 'extract pdf pages', 'separate pdf pages', 'cut pdf', 'pdf splitter', 'free pdf splitter'],
    icon: 'Split',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Split PDF - Extract Pages Online | Free & Private',
      metaDescription: 'Split PDF files online for free. Extract specific pages or ranges. Visual page selection. No quality loss. private by design and secure.',
      h1: 'Split PDF - Extract Pages Accurately',
      features: [
        'Visual page selector',
        'Extract specific ranges',
        'No quality loss',
        'Browser-based processing',
        'private by design & secure',
        'Free forever',
      ],
      useCases: [
        'Extract specific chapters',
        'Remove unwanted pages',
        'Separate merged documents',
        'Create smaller PDFs',
      ],
      faq: [
        {
          question: 'Will splitting reduce quality?',
          answer: 'No! Our tool extracts the exact original pages without re-encoding, so 100% of the quality is preserved.',
        },
        {
          question: 'How do I select pages?',
          answer: 'You can click on the page thumbnails to select pages, or type ranges like "1-5, 8" in the input box.',
        },
        {
          question: 'Can I reorder pages?',
          answer: 'Currently this tool extracts pages in their original order. For reordering, use our upcoming Organize PDF tool.',
        },
      ],
    },
  },
  {
    id: 'pdf-merge',
    name: 'Merge PDF',
    slug: 'pdf-merge',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine multiple PDF files into one document',
    longDescription: 'Free online PDF merger. Combine multiple PDF files into a single document. Drag and drop to reorder files. private by design - all processing happens in your browser.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf', 'pdf merger', 'combine pdf files', 'free pdf merger'],
    icon: 'Files',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Merge PDF - Combine PDF Files Online | Free & Private',
      metaDescription: 'Merge multiple PDF files into one online for free. Drag and drop to reorder. No upload needed. private by design and secure.',
      h1: 'Merge PDF Files - Combine Documents Instantly',
      features: [
        'Drag & drop reordering',
        'Combine unlimited files',
        'Preserve quality',
        'Browser-based processing',
        'private by design & secure',
        'Free forever',
      ],
      useCases: [
        'Combine reports',
        'Merge contracts',
        'Organize documents',
        'Create portfolios',
      ],
      faq: [
        {
          question: 'How do I change the order?',
          answer: 'Simply drag and drop the file thumbnails to arrange them in your desired order before merging.',
        },
        {
          question: 'Is there a file limit?',
          answer: 'You can merge as many files as your device memory allows. We recommend keeping total size under 500MB for best performance.',
        },
        {
          question: 'Is it secure?',
          answer: 'Yes! Your files are processed in your browser and are not uploaded to our servers. The merging process runs entire in your local browser.',
        },
      ],
    },
  },
  {
    id: 'pdf-organize',
    name: 'Organize PDF',
    slug: 'pdf-organize',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Rearrange, rotate, and delete PDF pages with drag-and-drop',
    longDescription: 'Free online PDF page organizer. Drag and drop to rearrange pages, rotate pages to any angle, and delete unwanted pages. Visual thumbnails make organizing easy. File processing runs in your browser; files are not uploaded to our servers.',
    keywords: ['organize pdf', 'rearrange pdf pages', 'reorder pdf', 'rotate pdf pages', 'delete pdf pages', 'pdf page manager', 'drag drop pdf'],
    icon: 'Layers',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Organize PDF Pages - Rearrange, Rotate & Delete | Free Online',
      metaDescription: 'Organize PDF pages online for free. Drag and drop to rearrange, rotate pages, delete unwanted pages. Visual editor with thumbnails. private by design.',
      h1: 'Organize PDF Pages - Visual Page Editor',
      features: [
        'Drag & drop reordering',
        'Visual page thumbnails',
        'Rotate pages 90°',
        'Delete unwanted pages',
        'Touch-friendly design',
        'private by design & secure',
      ],
      useCases: [
        'Reorder scanned documents',
        'Fix page sequence errors',
        'Remove blank pages',
        'Rotate sideways pages',
      ],
      faq: [
        {
          question: 'How do I rearrange PDF pages?',
          answer: 'Simply drag any page thumbnail and drop it where you want. The pages will automatically reorder. Works with both mouse and touch.',
        },
        {
          question: 'Can I rotate individual pages?',
          answer: 'Yes! Hover over any page and click the rotate button to rotate it 90° clockwise. Repeat to rotate further.',
        },
        {
          question: 'Is there a page limit?',
          answer: 'No strict limit, but larger PDFs may take longer to load thumbnails. We recommend PDFs under 100MB for best performance.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No data is ever uploaded to any server.',
        },
      ],
    },
  },
  {
    id: 'pdf-unlock',
    name: 'Unlock PDF',
    slug: 'pdf-unlock',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Remove password protection from PDF files',
    longDescription: 'Free online PDF password remover. Remove password protection from PDF files to create an unlocked copy. Enter the password once and download a password-free PDF. File processing runs in your browser; files are not uploaded to our servers.',
    keywords: ['unlock pdf', 'remove pdf password', 'pdf password remover', 'decrypt pdf', 'unprotect pdf', 'pdf unlocker', 'open protected pdf'],
    icon: 'Unlock',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Unlock PDF - Remove Password Protection | Free Online Tool',
      metaDescription: 'Remove password protection from PDF files online for free. Enter the password and get an unlocked copy. Browser-based, private by design.',
      h1: 'Unlock PDF - Remove Password Protection',
      features: [
        'Remove password protection',
        'Create unlocked copy',
        'Preserves all content',
        'Browser-based processing',
        'private by design & secure',
        'No file upload needed',
      ],
      useCases: [
        'Remove forgotten passwords',
        'Share documents without password',
        'Archive PDFs without protection',
        'Simplify document access',
      ],
      faq: [
        {
          question: 'Do I need to know the password?',
          answer: 'Yes, you must know the original password to unlock the PDF. This tool cannot crack or bypass passwords - it removes protection after you verify ownership with the correct password.',
        },
        {
          question: 'Is this legal?',
          answer: 'Yes, when used on your own documents or documents you have permission to access. This tool is meant for legitimate use cases like removing passwords from your own files.',
        },
        {
          question: 'Is my password secure?',
          answer: 'Absolutely! Your password is never sent to any server. All processing happens entirely in your browser.',
        },
        {
          question: 'What types of PDF encryption are supported?',
          answer: 'This tool supports standard PDF password encryption (both user and owner passwords). It may not work with some advanced DRM systems.',
        },
      ],
    },
  },
  {
    id: 'pdf-rotate',
    name: 'Rotate PDF',
    slug: 'pdf-rotate',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Rotate PDF pages by 90°, 180°, or 270°',
    longDescription: 'Free online PDF rotator. Rotate all pages or select specific pages to rotate. Preview changes before saving. Supports 90°, 180°, and 270° rotation. File processing runs in your browser; files are not uploaded to our servers.',
    keywords: ['rotate pdf', 'pdf rotator', 'turn pdf pages', 'flip pdf', 'rotate pdf online', 'pdf page rotation', 'fix pdf orientation'],
    icon: 'RotateCw',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Rotate PDF Pages - 90°, 180°, 270° | Free Online Tool',
      metaDescription: 'Rotate PDF pages online for free. Select pages or rotate all at once. Preview rotation before saving. private by design browser processing.',
      h1: 'Rotate PDF Pages - Visual Editor',
      features: [
        'Rotate 90°, 180°, or 270°',
        'Visual page previews',
        'Select individual pages',
        'Rotate all at once',
        'Preview before saving',
        'private by design & secure',
      ],
      useCases: [
        'Fix scanned documents',
        'Correct landscape pages',
        'Rotate photos in PDF',
        'Fix upside-down pages',
      ],
      faq: [
        {
          question: 'Can I rotate individual pages?',
          answer: 'Yes! Click on pages to select them, then use the rotation buttons. Or use quick rotate to rotate all pages at once.',
        },
        {
          question: 'What rotation angles are supported?',
          answer: 'You can rotate pages by 90° clockwise, 180° (upside down), or 90° counter-clockwise (270°).',
        },
        {
          question: 'Is the rotation permanent?',
          answer: 'Yes, the rotation is saved permanently in the downloaded PDF. Your original file is never modified.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are uploaded to any server.',
        },
      ],
    },
  },
  {
    id: 'pdf-page-numbers',
    name: 'Add Page Numbers',
    slug: 'pdf-page-numbers',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Add page numbers to your PDF documents',
    longDescription: 'Free online tool to add page numbers to PDF files. Choose position, format, and styling. Preview before saving. File processing runs in your browser; files are not uploaded to our servers.',
    keywords: ['add page numbers pdf', 'pdf page numbering', 'number pdf pages', 'pdf pagination', 'insert page numbers'],
    icon: 'Hash',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Add Page Numbers to PDF | Free Online Tool',
      metaDescription: 'Add page numbers to PDF files online for free. Choose position, format, and style. Preview before saving. private by design browser processing.',
      h1: 'Add Page Numbers to PDF',
      features: [
        '6 position options',
        '4 number formats',
        'Custom font size',
        'Adjustable margins',
        'Preview before saving',
        'private by design & secure',
      ],
      useCases: [
        'Number document pages',
        'Prepare for printing',
        'Organize reports',
        'Format manuscripts',
      ],
      faq: [
        {
          question: 'Where can page numbers be placed?',
          answer: 'You can place page numbers in 6 positions: top-left, top-center, top-right, bottom-left, bottom-center, or bottom-right.',
        },
        {
          question: 'What number formats are available?',
          answer: 'Choose from: simple numbers (1, 2, 3), "Page N", "N of Total", or "Page N of Total".',
        },
        {
          question: 'Can I skip certain pages?',
          answer: 'Currently all pages are numbered, but you can set a custom starting number.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are uploaded to any server.',
        },
      ],
    },
  },
  {
    id: 'pdf-metadata',
    name: 'Edit PDF Metadata',
    slug: 'pdf-metadata',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'View and edit PDF document metadata',
    longDescription: 'Free online PDF metadata editor. View and edit title, author, subject, keywords, and more. See creation and modification dates. File processing runs in your browser; files are not uploaded to our servers.',
    keywords: ['pdf metadata editor', 'edit pdf properties', 'pdf title author', 'pdf document info', 'change pdf metadata'],
    icon: 'Settings',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Edit PDF Metadata - Title, Author, Keywords | Free Online Tool',
      metaDescription: 'Edit PDF metadata online for free. Change title, author, subject, keywords and more. View document dates. private by design browser processing.',
      h1: 'Edit PDF Metadata & Properties',
      features: [
        'Edit title & author',
        'Set subject & keywords',
        'View creation date',
        'Update producer info',
        'Track changes',
        'private by design & secure',
      ],
      useCases: [
        'Update document info',
        'Add author credits',
        'Organize with keywords',
        'Prepare for publishing',
      ],
      faq: [
        {
          question: 'What metadata can I edit?',
          answer: 'You can edit title, author, subject, keywords, creator application, and PDF producer.',
        },
        {
          question: 'Can I change the creation date?',
          answer: 'No, creation and modification dates are read-only for integrity. The modification date updates automatically when you save.',
        },
        {
          question: 'Will editing metadata affect content?',
          answer: 'No, editing metadata only changes document properties. Your PDF content remains completely unchanged.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are uploaded to any server.',
        },
      ],
    },
  },
  // PDF Watermark
  {
    id: 'pdf-watermark',
    name: 'Add PDF Watermark',
    slug: 'pdf-watermark',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Add text or image watermarks to PDF documents',
    longDescription: 'Free online PDF watermark tool. Add custom text or image watermarks to your PDF files. Control position, opacity, and size. Perfect for branding, marking drafts, or protecting documents. All processing in your browser.',
    keywords: ['pdf watermark', 'add watermark to pdf', 'pdf stamp', 'watermark pdf online', 'pdf branding', 'text watermark pdf'],
    icon: 'Droplets',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Add Watermark to PDF - Text & Image Watermarks | Free Online Tool',
      metaDescription: 'Add watermarks to PDF files online for free. Insert text or image watermarks with custom positioning and opacity. private by design browser processing.',
      h1: 'Add Watermark to PDF Documents',
      features: [
        'Text & image watermarks',
        'Adjustable opacity',
        '8 position options',
        'Diagonal placement',
        'Custom font size',
        'private by design & secure',
      ],
      useCases: [
        'Mark draft documents',
        'Add company branding',
        'Protect content',
        'Label confidential files',
      ],
      faq: [
        {
          question: 'Can I add image watermarks?',
          answer: 'Yes! You can add both text watermarks and image watermarks (PNG or JPEG) to your PDF documents.',
        },
        {
          question: 'Can I control watermark opacity?',
          answer: 'Yes, you can adjust the opacity from 5% to 100% to make the watermark subtle or prominent.',
        },
        {
          question: 'Where can I position the watermark?',
          answer: 'Choose from 8 positions: center, diagonal, corners, or edge centers. Diagonal is great for draft stamps.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are ever uploaded to any server.',
        },
      ],
    },
  },
  // PDF Delete Pages
  {
    id: 'pdf-delete-pages',
    name: 'Delete PDF Pages',
    slug: 'pdf-delete-pages',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Remove unwanted pages from PDF documents',
    longDescription: 'Free online tool to delete pages from PDF files. Select and remove unwanted pages with visual previews. Easy-to-use interface with thumbnail previews. All processing happens locally in your browser.',
    keywords: ['delete pdf pages', 'remove pages from pdf', 'pdf page remover', 'extract pdf pages', 'pdf editor remove pages'],
    icon: 'Trash2',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Delete PDF Pages - Remove Pages from PDF | Free Online Tool',
      metaDescription: 'Delete pages from PDF files online for free. Visual page selection with thumbnails. Remove unwanted pages easily. private by design browser processing.',
      h1: 'Delete Pages from PDF Documents',
      features: [
        'Visual page thumbnails',
        'Multi-page selection',
        'Click to select/deselect',
        'Instant preview',
        'Preserve quality',
        'private by design & secure',
      ],
      useCases: [
        'Remove blank pages',
        'Delete cover pages',
        'Extract specific content',
        'Clean up scanned documents',
      ],
      faq: [
        {
          question: 'Can I delete multiple pages at once?',
          answer: 'Yes! Click on multiple pages to select them, then delete all selected pages with one click.',
        },
        {
          question: 'Can I undo the deletion?',
          answer: 'The original file is not modified. You download a new PDF with the selected pages removed. Keep your original as backup.',
        },
        {
          question: 'Is there a page limit?',
          answer: 'You can delete pages from PDFs with up to 100MB in size. Very large documents process directly in your browser.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed in your browser and is not uploaded to our servers. All processing happens locally in your browser.',
        },
      ],
    },
  },
  // PDF to Text
  {
    id: 'pdf-to-text',
    name: 'PDF to Text',
    slug: 'pdf-to-text',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Extract text content from PDF files',
    longDescription: 'Free online PDF to text converter. Extract all text content from PDF documents. Get word count, character count, and page-by-page text. Download as TXT file or copy to clipboard. Works entirely in your browser.',
    keywords: ['pdf to text', 'extract text from pdf', 'pdf text extractor', 'convert pdf to txt', 'pdf to plain text'],
    icon: 'FileText',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'PDF to Text - Extract Text from PDF | Free Online Converter',
      metaDescription: 'Extract text from PDF files online for free. Convert PDF to plain text with word and character count. Download as TXT. private by design browser processing.',
      h1: 'Extract Text from PDF Documents',
      features: [
        'Full text extraction',
        'Word & character count',
        'Page-by-page view',
        'Copy to clipboard',
        'Download as TXT',
        'private by design & secure',
      ],
      useCases: [
        'Extract quotes from documents',
        'Copy text for editing',
        'Convert PDFs for analysis',
        'Make content searchable',
      ],
      faq: [
        {
          question: 'Does it work with scanned PDFs?',
          answer: 'This tool extracts text-based content. For scanned PDFs (images), you would need OCR which requires server processing.',
        },
        {
          question: 'Is formatting preserved?',
          answer: 'Plain text is extracted without formatting. This is ideal for copying content into other applications.',
        },
        {
          question: 'Can I extract text from specific pages?',
          answer: 'Currently, text is extracted from all pages. You can then select and copy the portions you need.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are uploaded to any server.',
        },
      ],
    },
  },
  // Images to PDF
  {
    id: 'images-to-pdf',
    name: 'Images to PDF',
    slug: 'images-to-pdf',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Combine multiple images into a single PDF document',
    longDescription: 'Free online image to PDF converter. Combine JPG, PNG, WebP, and other images into a single PDF document. Drag to reorder, choose page size and orientation. Perfect for creating photo albums, portfolios, or documents. All processing in your browser.',
    keywords: ['images to pdf', 'jpg to pdf', 'png to pdf', 'combine images to pdf', 'photo to pdf', 'image converter pdf'],
    icon: 'Images',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp'],
    maxFileSize: 50,
    seo: {
      title: 'Images to PDF - Combine Photos into PDF | Free Online Converter',
      metaDescription: 'Convert images to PDF online for free. Combine multiple JPG, PNG, WebP photos into a single PDF. Drag to reorder. private by design browser processing.',
      h1: 'Convert Images to PDF Document',
      features: [
        'Multiple image formats',
        'Drag to reorder',
        'A4, Letter, or fit to image',
        'Portrait or landscape',
        'Preserve image quality',
        'private by design & secure',
      ],
      useCases: [
        'Create photo albums',
        'Build portfolios',
        'Combine scanned pages',
        'Package images for sharing',
      ],
      faq: [
        {
          question: 'What image formats are supported?',
          answer: 'We support JPG, JPEG, PNG, WebP, GIF, and BMP image formats.',
        },
        {
          question: 'Can I reorder the images?',
          answer: 'Yes! Drag and drop images to arrange them in your preferred order before creating the PDF.',
        },
        {
          question: 'What page sizes are available?',
          answer: 'Choose A4, US Letter, Fit to Image (maintains aspect ratio), or Original Size (page matches image dimensions).',
        },
        {
          question: 'Is my data secure?',
          answer: 'Yes! All images are processed entirely in your browser. Nothing is uploaded to any server.',
        },
      ],
    },
  },
  // PDF Grayscale
  {
    id: 'pdf-grayscale',
    name: 'PDF to Grayscale',
    slug: 'pdf-grayscale',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Convert colored PDF documents to black and white',
    longDescription: 'Free online PDF grayscale converter. Convert colored PDF documents to black and white. Reduce file size and prepare for printing. Adjustable quality settings. All processing happens locally in your browser.',
    keywords: ['pdf grayscale', 'pdf to black and white', 'convert pdf grayscale', 'pdf color to bw', 'remove color from pdf'],
    icon: 'Palette',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'PDF to Grayscale - Convert PDF to Black and White | Free Online',
      metaDescription: 'Convert PDF to grayscale online for free. Remove colors for black and white printing. Reduce file size. private by design browser processing.',
      h1: 'Convert PDF to Grayscale',
      features: [
        'Full color removal',
        'Adjustable quality',
        'Reduced file size',
        'Print-ready output',
        'Preserve readability',
        'private by design & secure',
      ],
      useCases: [
        'Prepare for B&W printing',
        'Reduce ink costs',
        'Create archive copies',
        'Professional documents',
      ],
      faq: [
        {
          question: 'Will text remain readable?',
          answer: 'Yes! We use a luminance-based conversion that preserves contrast and keeps text perfectly readable.',
        },
        {
          question: 'Does it reduce file size?',
          answer: 'Generally yes, as grayscale images require less data than color images. Results vary by document.',
        },
        {
          question: 'Can I adjust the output quality?',
          answer: 'Yes, you can adjust the quality from 50% to 100%. Higher quality means larger file size.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are ever uploaded to any server.',
        },
      ],
    },
  },
  // PDF Sign
  {
    id: 'pdf-sign',
    name: 'Sign PDF',
    slug: 'pdf-sign',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Add signature images to PDF documents',
    longDescription: 'Free online PDF signing tool. Add your signature image to PDF documents. Position anywhere on the page, adjust size, and apply to single or all pages. Perfect for contracts, forms, and official documents. All processing in your browser.',
    keywords: ['sign pdf', 'add signature to pdf', 'pdf signature', 'electronic signature pdf', 'esign pdf online'],
    icon: 'PenTool',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Sign PDF - Add Signature to PDF | Free Online Tool',
      metaDescription: 'Add signature to PDF online for free. Upload your signature image and place it on documents. Adjust size and position. private by design browser processing.',
      h1: 'Add Signature to PDF Documents',
      features: [
        'Upload signature image',
        '7 position options',
        'Adjustable size',
        'Apply to all pages',
        'PNG & JPG signatures',
        'private by design & secure',
      ],
      useCases: [
        'Sign contracts',
        'Complete forms',
        'Authorize documents',
        'Add approval stamps',
      ],
      faq: [
        {
          question: 'What signature formats are supported?',
          answer: 'You can use PNG or JPEG images. PNG with transparent background works best for professional results.',
        },
        {
          question: 'Can I sign multiple pages?',
          answer: 'Yes! Choose to add your signature to just the first page or apply it to all pages in the document.',
        },
        {
          question: 'Is this a legal electronic signature?',
          answer: 'This adds an image of your signature. For legally binding signatures, consider services like DocuSign or Adobe Sign.',
        },
        {
          question: 'Is my document secure?',
          answer: 'Yes! Your PDF and signature are processed entirely in your browser. Nothing is uploaded to any server.',
        },
      ],
    },
  },
  // PDF Header Footer
  {
    id: 'pdf-header-footer',
    name: 'PDF Header & Footer',
    slug: 'pdf-header-footer',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Add headers and footers to PDF documents',
    longDescription: 'Free online PDF header and footer tool. Add custom headers and footers with page numbers to your PDF documents. Position text left, center, or right. Skip title pages. All processing happens locally in your browser.',
    keywords: ['pdf header footer', 'add page numbers pdf', 'pdf footer', 'pdf header', 'page number pdf'],
    icon: 'AlignCenter',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Add Header & Footer to PDF - Page Numbers | Free Online Tool',
      metaDescription: 'Add headers and footers to PDF online for free. Include page numbers, custom text, and positioning options. private by design browser processing.',
      h1: 'Add Header & Footer to PDF',
      features: [
        'Custom header text',
        'Custom footer text',
        'Page number formats',
        'Left/center/right alignment',
        'Skip first page option',
        'private by design & secure',
      ],
      useCases: [
        'Add page numbers',
        'Include document title',
        'Add copyright notices',
        'Professional formatting',
      ],
      faq: [
        {
          question: 'What page number formats are available?',
          answer: 'Choose from simple numbers (1, 2, 3), "Page 1", "1 of 10", or "Page 1 of 10" formats.',
        },
        {
          question: 'Can I skip the first page?',
          answer: 'Yes! Enable the "Skip first page" option to exclude title or cover pages from headers/footers.',
        },
        {
          question: 'Can I add both header and footer?',
          answer: 'Absolutely! Add a header, footer, or both with independent text, positioning, and page numbers.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are ever uploaded to any server.',
        },
      ],
    },
  },
  // PDF Flatten
  {
    id: 'pdf-flatten',
    name: 'Flatten PDF',
    slug: 'pdf-flatten',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Flatten PDF form fields and convert to static content',
    longDescription: 'Free online PDF flattening tool. Convert interactive form fields into static content. Make filled forms uneditable, reduce file size, and ensure consistent appearance. All processing happens locally in your browser.',
    keywords: ['flatten pdf', 'pdf form flatten', 'lock pdf forms', 'make pdf uneditable', 'pdf static content'],
    icon: 'Layers',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Flatten PDF - Lock Form Fields | Free Online Tool',
      metaDescription: 'Flatten PDF forms online for free. Convert form fields to static content. Make PDFs uneditable and reduce file size. private by design browser processing.',
      h1: 'Flatten PDF Form Fields',
      features: [
        'Convert forms to static',
        'Lock field values',
        'Reduce file size',
        'Consistent appearance',
        'Preserve content',
        'private by design & secure',
      ],
      useCases: [
        'Submit filled forms',
        'Archive completed documents',
        'Prevent editing',
        'Prepare for printing',
      ],
      faq: [
        {
          question: 'What does flattening do?',
          answer: 'Flattening converts interactive form fields (text boxes, checkboxes, dropdowns) into static, uneditable content.',
        },
        {
          question: 'Can I unflatten a PDF?',
          answer: 'No, flattening is permanent. The original form structure is removed. Always keep a backup of your original file.',
        },
        {
          question: 'Will my content be affected?',
          answer: 'The visible content stays exactly the same. Only the interactive elements are converted to static content.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are ever uploaded to any server.',
        },
      ],
    },
  },
  // PDF Crop
  {
    id: 'pdf-crop',
    name: 'Crop PDF',
    slug: 'pdf-crop',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Trim margins and borders from PDF pages',
    longDescription: 'Free online PDF cropping tool. Remove unwanted margins and borders from PDF pages. Uniform or individual side cropping. Visual preview of crop area. All processing happens locally in your browser.',
    keywords: ['crop pdf', 'trim pdf margins', 'remove pdf borders', 'pdf page cropper', 'resize pdf pages'],
    icon: 'Crop',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Crop PDF Pages - Trim Margins | Free Online Tool',
      metaDescription: 'Crop PDF pages online for free. Remove unwanted margins and borders. Uniform or custom cropping options. private by design browser processing.',
      h1: 'Crop PDF Page Margins',
      features: [
        'Uniform cropping',
        'Individual side control',
        'Visual preview',
        'Point-based precision',
        'Apply to all pages',
        'private by design & secure',
      ],
      useCases: [
        'Remove large margins',
        'Trim scanned borders',
        'Resize for printing',
        'Clean up documents',
      ],
      faq: [
        {
          question: 'What units are used for cropping?',
          answer: 'Crop values are in points (1 inch = 72 points). A value of 36 removes half an inch from that side.',
        },
        {
          question: 'Can I crop different amounts from each side?',
          answer: 'Yes! Choose "Custom Crop" to set different values for top, bottom, left, and right sides.',
        },
        {
          question: 'Will it crop all pages?',
          answer: 'Yes, the crop settings are applied to all pages in the document uniformly.',
        },
        {
          question: 'Is my PDF secure?',
          answer: 'Yes! Your PDF is processed entirely in your browser. No files are ever uploaded to any server.',
        },
      ],
    },
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    slug: 'word-counter',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Count words, characters, sentences, and paragraphs in your text files',
    longDescription: 'Free online word counter tool. Upload any text file to instantly analyze its content. Get detailed statistics including word count, character count, sentence count, reading time, and more. Works locally in your browser.',
    keywords: ['word counter', 'character count', 'text analyzer', 'word count tool', 'count words in file', 'reading time calculator'],
    icon: 'Type',
    acceptedFormats: ['.txt', '.md', '.json', '.xml', '.csv'],
    maxFileSize: 10,
    seo: {
      title: 'Word Counter - Count Words & Characters in Text Files | Free Online',
      metaDescription: 'Free online word counter tool. Upload text files and get instant statistics: words, characters, sentences, paragraphs, and reading time. private by design and secure.',
      h1: 'Word Counter - Text File Analyzer',
      features: [
        'Instant analysis',
        'Word & character count',
        'Sentence & paragraph count',
        'Reading time estimation',
        'Supports multiple formats',
        'Private by Design',
      ],
      useCases: [
        'Checking essay length',
        'Analyzing blog posts',
        'SEO content optimization',
        'Code documentation metrics',
      ],
      faq: [
        {
          question: 'What file formats are supported?',
          answer: 'We support common text formats including .txt, .md (Markdown), .json, .xml, and .csv files.',
        },
        {
          question: 'Is there a file size limit?',
          answer: 'Yes, currently we accept files up to 10MB to ensure fast processing directly in your browser.',
        },
        {
          question: 'Do you store my text?',
          answer: 'No. Your text is processed entirely within your web browser. It is not uploaded to our servers.',
        },
        {
          question: 'How is reading time calculated?',
          answer: 'We estimate reading time based on an average reading speed of 200 words per minute.',
        },
      ],
    },
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    slug: 'case-converter',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Convert text between different letter cases (UPPER, lower, Title, Camel, etc.)',
    longDescription: 'Free online case converter tool. Instantly convert text between Uppercase, Lowercase, Title Case, Sentence case, PascalCase, camelCase, snake_case, and kebab-case. Works locally in your browser for maximum privacy.',
    keywords: ['case converter', 'text case converter', 'uppercase to lowercase', 'title case generator', 'sentence case', 'camelcase converter', 'snake case', 'kebab case'],
    icon: 'Type',
    acceptedFormats: ['.txt'],
    maxFileSize: 10,
    seo: {
      title: 'Case Converter - Convert Text Case Online | Free & Private',
      metaDescription: 'Convert text case instantly online. Support for Uppercase, Lowercase, Title Case, camelCase, snake_case and more. free and private.',
      h1: 'Case Converter - Transform Text Case',
      features: [
        'Instant conversion',
        'Supports 8+ case styles',
        'Bulk text processing',
        'Copy to clipboard',
        'Download as file',
        'Private by Design',
      ],
      useCases: [
        'Fixing accidental caps lock',
        'Programming variable naming',
        'Title formatting for content',
        'Data cleaning',
      ],
      faq: [
        {
          question: 'What case styles are supported?',
          answer: 'We support Uppercase, Lowercase, Title Case, Sentence case, PascalCase, camelCase, snake_case, and kebab-case.',
        },
        {
          question: 'Is there a character limit?',
          answer: 'No strict limit. The tool runs in your browser so it can handle as much text as your computer memory allows.',
        },
        {
          question: 'Do you save my text?',
          answer: 'No. All processing happens locally in your web browser. Your text is processed in your browser and is not uploaded to our servers.',
        },
      ],
    },
  },
  {
    id: 'text-diff',
    name: 'Text Diff/Compare',
    slug: 'text-diff',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Compare two texts side-by-side and highlight differences',
    longDescription: 'Free online text comparison tool. Compare two texts side-by-side with line-by-line diff highlighting. See additions, deletions, and modifications instantly. Perfect for code reviews, document comparison, and content editing.',
    keywords: ['text diff', 'text compare', 'diff tool', 'compare text', 'text difference', 'side by side comparison', 'text comparison tool'],
    icon: 'GitCompare',
    acceptedFormats: [],
    maxFileSize: 10,
    seo: {
      title: 'Text Diff/Compare - Side-by-Side Comparison | Free Online Tool',
      metaDescription: 'Compare two texts online for free. Line-by-line diff with highlighted changes. See additions, deletions, and modifications. private by design browser processing.',
      h1: 'Text Diff & Comparison Tool',
      features: [
        'Side-by-side comparison',
        'Line-by-line diff view',
        'Highlight additions/deletions',
        'Show modifications',
        'Change statistics',
        'private by design & secure',
      ],
      useCases: [
        'Compare document versions',
        'Review code changes',
        'Check content edits',
        'Verify translations',
      ],
      faq: [
        {
          question: 'How does the comparison work?',
          answer: 'The tool compares texts line-by-line and highlights lines that are added (green), deleted (red), or modified (yellow).',
        },
        {
          question: 'Can I compare code?',
          answer: 'Yes! The monospace font and line numbers make it perfect for comparing code snippets or configuration files.',
        },
        {
          question: 'Is my text data secure?',
          answer: 'Yes! All comparison happens in your browser. Your text is not uploaded to any server.',
        },
      ],
    },
  },

  {
    id: 'find-replace',
    name: 'Find & Replace',
    slug: 'find-replace',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Bulk find and replace text with Regex support',
    longDescription: 'Free online bulk find and replace tool. Search and replace text patterns instantly. Supports regular expressions (Regex), case sensitivity, and whole word matching. Perfect for code refactoring and content editing.',
    keywords: ['find and replace', 'search replace', 'regex replace', 'text replacer', 'bulk replace', 'string substitution'],
    icon: 'Replace',
    acceptedFormats: [],
    maxFileSize: 10,
    seo: {
      title: 'Find & Replace Tool - Bulk Text Replacement | Fre Online',
      metaDescription: 'Bulk find and replace text online for free. Support for Regex, case sensitivity, and whole word matching. Instant results with match statistics. private by design.',
      h1: 'Bulk Find & Replace Tool with Regex',
      features: [
        'Regular Expression (Regex) support',
        'Case sensitive matching',
        'Whole word matching',
        'Real-time match counting',
        'Instant result preview',
        'One-click copy result',
      ],
      useCases: [
        'Refactor code variables',
        'Update content templates',
        'Clean up data formatting',
        'Complex regex substitutions',
      ],
      faq: [
        {
          question: 'How to use Regular Expressions (Regex)?',
          answer: 'Toggle the "Regular Expression" switch. You can now use standard JavaScript RegEx patterns. For example, use \\d+ to match matching numbers, ^Start to match the start of a line, or \\w+ to match words.',
        },
        {
          question: 'Can I use capturing groups?',
          answer: 'Yes! You can use parentheses () to create capturing groups in the Find field, and reference them in the Replace field using $1, $2, etc. For example, Find: (\\w+)-(\\d+) and Replace: $2-$1 will swap the word and number.',
        },
        {
          question: 'Common Regex Examples',
          answer: '• Remove all numbers: \\d+ • Find emails: [\\w.-]+@[\\w.-]+\\.[a-z]{2,} • Match start of line: ^ • Match end of line: $',
        },
        {
          question: 'Is it case sensitive?',
          answer: 'By default no, but you can enable "Match Case" for strict case sensitivity.',
        },
        {
          question: 'Is my text private?',
          answer: 'Absolutely. All processing happens in your browser. Nothing is ever sent to a server.',
        },
      ],
    },
  },

  {
    id: 'lorem-ipsum',
    name: 'Lorem Ipsum Generator',
    slug: 'lorem-ipsum',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Generate placeholder text for designs and mockups',
    longDescription: 'Free online Lorem Ipsum generator. Create placeholder text for your designs, mockups, and prototypes settings. Generate paragraphs, sentences, or words. Copy to clipboard instantly.',
    keywords: ['lorem ipsum generator', 'placeholder text', 'dummy text', 'text generator', 'lorem ipsum', 'design mockups'],
    icon: 'FileText',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Lorem Ipsum Generator - Free Placeholder Text Tool',
      metaDescription: 'Generate Lorem Ipsum dummy text for free. Create paragraphs, sentences, or words for your designs. Instant copy and download.',
      h1: 'Lorem Ipsum Text Generator',
      features: [
        'Generate paragraphs, sentences, or words',
        'Customizable text length',
        'Start with "Lorem ipsum" option',
        'Instant copy to clipboard',
        'Download as text file',
        'No limits',
      ],
      useCases: [
        'Web design mockups',
        'Print layout prototypes',
        'Content placeholders',
        'Typography testing',
      ],
      faq: [
        {
          question: 'What is Lorem Ipsum?',
          answer: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry, used as a placeholder since the 1500s.',
        },
        {
          question: 'Is the text random?',
          answer: 'It is based on a standard Latin text by Cicero, but randomized to look like natural sentence structures.',
        },
        {
          question: 'Can I generate words only?',
          answer: 'Yes! Select the "Words" tab to generate a specific number of random Latin words.',
        },
      ],
    },
  },

  {
    id: 'text-to-slug',
    name: 'Text to Slug',
    slug: 'text-to-slug',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Convert text to SEO-friendly URL slugs',
    longDescription: 'Free online Text to Slug converter. Transform any text into SEO-friendly URL slugs instantly. Normalize characters, remove stop words, and customize separators. Perfect for bloggers, developers, and SEO specialists.',
    keywords: ['text to slug', 'slug generator', 'url slug converter', 'seo friendly url', 'string to slug', 'clean url generator'],
    icon: 'Link',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Text to Slug Converter - SEO URL Generator | Free Online',
      metaDescription: 'Convert text to URL slugs online for free. SEO-friendly formatting, custom separators, and stop word removal. Instant preview and copy.',
      h1: 'Text to URL Slug Converter',
      features: [
        'SEO-friendly formatting',
        'Custom separators (- or _)',
        'Remove special characters',
        'Unicode normalization (e.g. é → e)',
        'Optional stop words removal',
        'Instant conversion',
      ],
      useCases: [
        'Blog post URLs',
        'Product page links',
        'File naming conventions',
        'Database keys',
      ],
      faq: [
        {
          question: 'What is a URL slug?',
          answer: 'A slug is the part of a URL that identifies a particular page on a website in a human-readable form.',
        },
        {
          question: 'How does it handle special characters?',
          answer: 'It automatically removes special characters and accents (e.g., converts "Café" to "cafe") for clean, safe URLs.',
        },
        {
          question: 'What stop words are removed?',
          answer: 'Common words like "a", "an", "the", "and", "or", etc., which are often unnecessary for SEO-friendly URLs.',
        },
      ],
    },
  },

  {
    id: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    slug: 'remove-duplicate-lines',
    category: 'text',
    categoryLabel: 'Text Tools',
    description: 'Remove duplicate lines from text lists',
    longDescription: 'Free online tool to remove duplicate lines from text. Clean up lists, data sets, and logs instantly. Supports case sensitivity and whitespace trimming options. Get unique lines in seconds.',
    keywords: ['remove duplicates', 'duplicate lines remover', 'deduplicate text', 'unique lines', 'remove repeat lines', 'clean text list'],
    icon: 'Layers',
    acceptedFormats: [],
    maxFileSize: 10,
    seo: {
      title: 'Remove Duplicate Lines - Deduplicate Text Online | Free Tool',
      metaDescription: 'Remove duplicate lines from text lists online for free. Clean up data, emails, or logs. Options for case sensitivity and trimming. Instant results.',
      h1: 'Remove Duplicate Lines from Text',
      features: [
        'Instant deduplication',
        'Case sensitive option',
        'Trim whitespace support',
        'Original vs Unique stats',
        'Copy result instantly',
        'private by design',
      ],
      useCases: [
        'Clean email lists',
        'Deduplicate data logs',
        'Filter unique values',
        'Prepare data for Excel/CSV',
      ],
      faq: [
        {
          question: 'Does it remove empty lines?',
          answer: 'Empty lines are treated as valid lines. If you have multiple empty lines, all but one will be removed if they are duplicates.',
        },
        {
          question: 'Is it case sensitive?',
          answer: 'By default, no (A = a). You can enable "Case Sensitive" to treat "Text" and "text" as different lines.',
        },
        {
          question: 'Does it sort the output?',
          answer: 'No, this tool preserves the original order of the first occurrence of each line. Use the "Sort Lines" tool if you need sorting.',
        },
      ],
    },
  },

  {
    id: 'unix-timestamp',
    name: 'Unix Timestamp Converter',
    slug: 'unix-timestamp',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Convert Unix Timestamps to Human-Readable Dates',
    longDescription: 'Free online Unix Timestamp converter. Convert seconds or milliseconds to human-readable dates and vice versa. View current epoch time, generate specific timestamps, and format dates instantly.',
    keywords: ['unix timestamp', 'epoch converter', 'timestamp to date', 'date to timestamp', 'unix time', 'epoch time'],
    icon: 'Clock',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Unix Timestamp Converter - Epoch Time Tool | Free Online',
      metaDescription: 'Convert Unix timestamps to human-readable dates and vice versa. Support for seconds and milliseconds. View current epoch time live.',
      h1: 'Unix Timestamp Converter & Epoch Time',
      features: [
        'Live Unix timestamp clock',
        'Timestamp to Date conversion',
        'Date to Timestamp generation',
        'Seconds & Milliseconds support',
        'Local & UTC time display',
        'One-click copy',
      ],
      useCases: [
        'Debug API timestamps',
        'Convert database dates',
        'Calculate event times',
        'Generate expirations',
      ],
      faq: [
        {
          question: 'What is a Unix Timestamp?',
          answer: 'It is the number of seconds that have elapsed since January 1, 1970 (UTC), not counting leap seconds.',
        },
        {
          question: 'Does it support milliseconds?',
          answer: 'Yes! The tool automatically detects if you enter a 13-digit timestamp (milliseconds) vs a 10-digit one (seconds).',
        },
        {
          question: 'Is it accurate?',
          answer: 'Yes, it uses your browser\'s native Date engine, so it handles time zones and leap years correctly for your system.',
        },
      ],
    },
  },

  {
    id: 'time-difference',
    name: 'Time Difference Calculator',
    slug: 'time-difference',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Calculate duration between two dates',
    longDescription: 'Free online Time Difference calculator. Calculate the exact duration between two dates and times. Get results in years, months, days, hours, minutes, and seconds. Perfect for planning, countdowns, and age calculation.',
    keywords: ['time difference', 'duration calculator', 'date difference', 'days between dates', 'time span', 'age calculator'],
    icon: 'Calendar',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Time Difference Calculator - Calculate Duration | Free Tool',
      metaDescription: 'Calculate the difference between two dates and times online. Get exact duration in years, months, days, hours, and minutes. free and accurate.',
      h1: 'Time Difference & Duration Calculator',
      features: [
        'Precise duration calculation',
        'Years/Months/Days breakdown',
        'Total days/hours/minutes stats',
        'Negative duration handling',
        'Instant updates',
        'Copy results easily',
      ],
      useCases: [
        'Calculate age exact to the minute',
        'Project management durations',
        'Event countdowns',
        'Time tracking intervals',
      ],
      faq: [
        {
          question: 'Does it count leap years?',
          answer: 'Yes, the calculation relies on standard calendar rules, so leap years and variable month lengths are handled correctly.',
        },
        {
          question: 'Can I calculate backwards?',
          answer: 'Yes! If the end date is before the start date, the tool will show the negative duration.',
        },
        {
          question: 'Is it accurate across time zones?',
          answer: 'The tool uses your local browser time for both inputs, so the relative difference is preserved accurately.',
        },
      ],
    },
  },

  {
    id: 'time-zone-converter',
    name: 'Time Zone Converter',
    slug: 'time-zone-converter',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Convert time across multiple time zones',
    longDescription: 'Free online Time Zone Converter. Add multiple cities and time zones to compare times instantly. Interactive slider to plan meetings across global time zones. Real-time conversion.',
    keywords: ['time zone converter', 'timezone map', 'world time', 'meeting planner', 'time difference', 'global clock'],
    icon: 'Globe',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Time Zone Converter - Global Meeting Planner | Free Tool',
      metaDescription: 'Convert time across multiple international time zones instantly. Interactive slider for meeting planning. Compare local times for unlimited cities.',
      h1: 'Time Zone Converter & World Clock',
      features: [
        'Add unlimited cities/zones',
        'Interactive time slider',
        'Visual daylight representation',
        'Automatic Daylight Saving',
        'Local time detection',
        'Meeting planner view',
      ],
      useCases: [
        'Schedule international meetings',
        'Check webinar times',
        'Coordinate remote teams',
        'Travel planning',
      ],
      faq: [
        {
          question: 'Does it handle Daylight Saving Time (DST)?',
          answer: 'Yes, it uses your browser\'s internationalization API which automatically handles DST rules for every selected region.',
        },
        {
          question: 'Can I add any city?',
          answer: 'We support all major IANA time zones (e.g., America/New_York, Asia/Tokyo). You can add as many as you need.',
        },
        {
          question: 'How do I plan a meeting?',
          answer: 'Use the slider to drag the time forward or backward. You can instantly see what time it will be in all your selected cities simultaneously.',
        },
      ],
    },
  },

  {
    id: 'date-format-converter',
    name: 'Date Format Converter',
    slug: 'date-format-converter',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Parse and format dates into standard strings',
    longDescription: 'Free online Date Format Converter. Parse dates from natural language or ISO formats and convert them to standard ISO 8601, UTC, local, and custom date strings. Developer friendly tool.',
    keywords: ['date formatter', 'iso 8601 converter', 'date parser', 'utc date', 'local date string', 'date to string'],
    icon: 'Calendar',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Date Format Converter - ISO, UTC, Local | Free Tool',
      metaDescription: 'Convert any date to standard formats like ISO 8601, UTC, and locale strings. Parse natural language dates instantly. Developer friendly.',
      h1: 'Date Format Converter & Parser',
      features: [
        'Parse natural language dates',
        'Convert to ISO 8601',
        'Convert to UTC / GMT',
        'Convert to Unix Timestamp',
        'Locale-specific formatting',
        'Instant copy',
      ],
      useCases: [
        'Standardize date formats for APIs',
        'Debug date strings',
        'Convert timestamps to human text',
        'Localize dates',
      ],
      faq: [
        {
          question: 'What input formats are supported?',
          answer: 'We support anything the JavaScript Date object accepts, including ISO strings (YYYY-MM-DD), short dates (MM/DD/YYYY), and long dates (January 1, 2024).',
        },
        {
          question: 'Is it local or server time?',
          answer: 'The conversion happens in your browser based on your system\'s local time zone, unless the input string specifies a timezone.',
        },
        {
          question: 'Can I convert to JSON format?',
          answer: 'Yes, the tool provides the .toJSON() output which is the standard ISO string format used in JSON APIs.',
        },
      ],
    },
  },

  {
    id: 'week-number-calculator',
    name: 'Week Number Calculator',
    slug: 'week-number-calculator',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Find ISO week number for any date',
    longDescription: 'Free online Week Number Calculator. Find the current ISO 8601 week number or calculate the week number for any specific date. See week start and end dates.',
    keywords: ['week number', 'iso week', 'current week', 'week calculator', 'what week is it'],
    icon: 'Calendar',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Week Number Calculator - Current ISO Level | Free Tool',
      metaDescription: 'Find the current week number or calculate the ISO week number for any date. Useful for planning and business schedules.',
      h1: 'ISO Week Number Calculator',
      features: [
        'Current ISO week display',
        'Date to Week conversion',
        'Week range dates (Mon-Sun)',
        'Progress through year',
      ],
      useCases: [
        'Business planning',
        'Production schedules',
        'Payroll calculation',
      ],
      faq: [
        {
          question: 'What is an ISO week?',
          answer: 'ISO 8601 weeks start on Monday. Week 1 is the first week with at least 4 days in the new year.',
        },
      ],
    },
  },
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    slug: 'age-calculator',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Calculate exact age & next birthday',
    longDescription: 'Free online Age Calculator. Calculate your age in years, months, and days. Find out how many days until your next birthday and see total days lived.',
    keywords: ['age calculator', 'birthday calculator', 'how old am i', 'exact age', 'next birthday'],
    icon: 'Calendar',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Age Calculator - Exact Age & Birthday | Free Tool',
      metaDescription: 'Calculate your exact age in years, months, and days. See how long until your next birthday and total days lived.',
      h1: 'Age Calculator & Birthday Countdown',
      features: [
        'Exact age (Y/M/D)',
        'Next birthday countdown',
        'Total days lived',
        'Day of birth info',
      ],
      useCases: [
        'Birthday planning',
        'Fun facts',
        'Legal age verification',
      ],
      faq: [
        {
          question: 'Is it accurate?',
          answer: 'Yes, it accounts for leap years and exact calendar days.',
        },
      ],
    },
  },
  {
    id: 'business-days-calculator',
    name: 'Business Days Calculator',
    slug: 'business-days-calculator',
    category: 'date',
    categoryLabel: 'Date & Time',
    description: 'Calculate working days between dates',
    longDescription: 'Free online Business Days Calculator. Calculate working days between two dates, excluding weekends and custom holidays. Perfect for project planning.',
    keywords: ['business days', 'working days', 'work days calculator', 'exclude weekends', 'days between dates'],
    icon: 'Calendar',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Business Days Calculator - Working Days | Free Tool',
      metaDescription: 'Calculate the number of working days between two dates. Option to exclude weekends and add custom holidays.',
      h1: 'Business Days Calculator',
      features: [
        'Exclude weekends',
        'Custom holidays support',
        'Total business days',
        'Calendar vs Business days',
      ],
      useCases: [
        'Project deadlines',
        'Shipping estimates',
        'Leave calculation',
      ],
      faq: [
        {
          question: 'Does it include the start date?',
          answer: 'The calculation counts full days between the start and end. It typically includes the start date if it is a working day, standard for business counts.',
        },
      ],
    },
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    slug: 'json-formatter',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Beautify, minify, and validate JSON',
    longDescription: 'Free online JSON Formatter and Validator. Beautify your JSON code with proper indentation, minify it to save space, and validate syntax errors instantly.',
    keywords: ['json formatter', 'json beautifier', 'json validator', 'json minifier', 'pretty print json', 'format json online'],
    icon: 'FileJson',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON Formatter & Validator - Beautify & Minify | Free Tool',
      metaDescription: 'Format, beautify, and minify JSON code online. Validate JSON syntax errors instantly. Free developer tool for cleaner code.',
      h1: 'Online JSON Formatter & Validator',
      features: [
        'Beautify JSON (Pretty Print)',
        'Minify JSON (Compress)',
        'Validate Syntax Errors',
        'Tree View (Coming Soon)',
        'Adjustable Indentation',
        'One-click Copy',
      ],
      useCases: [
        'Debugging API responses',
        'Formatting config files',
        'Compressing JSON for storage',
        'Checking JSON validity',
      ],
      faq: [
        {
          question: 'Is my JSON data sent to a server?',
          answer: 'No, all processing happens locally in your browser. Your data is private and secure.',
        },
        {
          question: 'How do I handle large files?',
          answer: 'The editor is optimized for performance, but very large files (Mb+) might be slow. We recommend sticking to <5MB chunks.',
        },
      ],
    },
  },
  {
    id: 'json-comparison',
    name: 'JSON Comparison',
    slug: 'json-comparison',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Compare two JSON objects and highlight differences',
    longDescription: 'Free online JSON comparison tool. Compare two JSON objects side-by-side with detailed diff highlighting. See additions, deletions, and modifications instantly. Perfect for API response comparison, configuration file validation, and debugging JSON changes.',
    keywords: ['json comparison', 'json diff', 'json compare', 'compare json', 'json difference', 'side by side comparison', 'json comparison tool'],
    icon: 'GitCompare',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 10,
    seo: {
      title: 'JSON Comparison Tool - Compare JSON Objects Side-by-Side | Free Online',
      metaDescription: 'Compare two JSON objects online for free. Side-by-side diff with highlighted changes. See additions, deletions, and modifications. private by design browser processing.',
      h1: 'JSON Comparison & Diff Tool',
      features: [
        'Side-by-side JSON comparison',
        'Flattened key-by-key diff view',
        'Highlight additions/deletions/modifications',
        'Change statistics and summary',
        'JSON validation with error reporting',
        'Deep object comparison with nested key handling',
        'One-click copy functionality',
        'private by design & secure',
      ],
      useCases: [
        'Compare API responses and schemas',
        'Validate configuration file changes',
        'Debug JSON data updates',
        'Review API contract changes',
        'Compare before/after database exports',
        'Verify JSON migration changes',
        'Quality assurance and testing',
      ],
      faq: [
        {
          question: 'How does JSON comparison differ from text comparison?',
          answer: 'JSON comparison parses objects and compares keys and values, so structural changes are clearly highlighted. Text comparison line-by-line, which can obscure JSON changes due to formatting differences. JSON comparison handles nested objects and arrays intelligently.',
        },
        {
          question: 'How are nested objects handled?',
          answer: 'Nested objects are flattened using dot notation (e.g., "user.address.city"). This makes it easy to see exactly which fields have changed, even deeply nested ones.',
        },
        {
          question: 'What do the statistics mean?',
          answer: 'New Keys: Keys present in the modified JSON only. Removed Keys: Keys present in the original JSON only. Modified: Existing keys with changed values. Unchanged: Keys with the same value.',
        },
        {
          question: 'Can I compare empty or null objects?',
          answer: 'Yes, the tool handles null values, empty objects, and arrays correctly. This is useful for detecting when fields are removed or nullified.',
        },
        {
          question: 'Is my JSON data secure?',
          answer: 'Yes! All comparison happens in your browser. Your JSON is not uploaded to any server, ensuring complete data privacy.',
        },
        {
          question: 'Can I compare large JSON files?',
          answer: 'Yes, the tool supports files up to 10MB. Very large files may be slower depending on your device, since all processing happens locally in your browser.',
        },
      ],
    },
  },
  {
    id: 'json-to-csv',
    name: 'JSON to CSV',
    slug: 'json-to-csv',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert JSON array to CSV',
    longDescription: 'Free online JSON to CSV Converter. Convert JSON objects and arrays into Comma Separated Values (CSV). Flattens nested objects automatically.',
    keywords: ['json to csv', 'json converter', 'convert json', 'csv export', 'flatten json'],
    icon: 'FileSpreadsheet',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON to CSV Converter - Free Online Tool',
      metaDescription: 'Convert JSON to CSV format online. Automatically flatters nested objects and handles arrays. Download or copy CSV output instantly.',
      h1: 'Convert JSON to CSV Online',
      features: [
        'Automatic flattening of nested objects',
        'Handles arrays of objects',
        'Smart quoting for CSV',
        'One-click Download',
      ],
      useCases: [
        'Exporting data to Excel',
        'Data analysis',
        'Reporting',
      ],
      faq: [
        {
          question: 'How are nested objects handled?',
          answer: 'Nested objects are flattened using DOT notation (e.g. user.address.city).',
        },
      ],
    },
  },
  {
    id: 'csv-to-json',
    name: 'CSV to JSON',
    slug: 'csv-to-json',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert CSV to JSON array',
    longDescription: 'Free online CSV to JSON Converter. Convert Comma Separated Values (CSV) to JSON array of objects. Supports headers and dynamic typing.',
    keywords: ['csv to json', 'csv converter', 'convert csv', 'json export', 'parse csv'],
    icon: 'FileJson',
    acceptedFormats: ['.csv', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'CSV to JSON Converter - Free Online Tool',
      metaDescription: 'Convert CSV files to JSON format online. Parse CSV to JSON array of objects instantly. Handles headers and numbers.',
      h1: 'Convert CSV to JSON Online',
      features: [
        'Parse CSV to JSON array',
        'Auto-detect headers',
        'Auto-detect numbers and booleans',
        'One-click Download',
      ],
      useCases: [
        'Importing data from Excel',
        'Data migration',
        'Frontend data mocking',
      ],
      faq: [
        {
          question: 'Are quotes handled securely?',
          answer: 'Yes, we use a robust parser that handles quoted fields and newlines correctly.',
        },
      ],
    },
  },
  {
    id: 'json-to-typescript',
    name: 'JSON to TypeScript',
    slug: 'json-to-typescript',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert JSON to TypeScript Interfaces',
    longDescription: 'Free online JSON to TypeScript Converter. Instantly generate TypeScript interfaces or types from your JSON objects. Simplifies API typing.',
    keywords: ['json to typescript', 'json to ts', 'typescript interface generator', 'convert json to type', 'json type'],
    icon: 'FileCode',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON to TypeScript Converter - Generate Interfaces Online',
      metaDescription: 'Convert JSON to TypeScript interfaces or types instantly. Auto-detect types for arrays and nested objects. Copy-paste ready code.',
      h1: 'Convert JSON to TypeScript Interfaces',
      features: [
        'Generate TypeScript Interfaces or Types',
        'Auto-detect nested objects',
        'Auto-detect array types',
        'Custom Root Name',
      ],
      useCases: [
        'Generating API response types',
        'Typing legacy JSON data',
        'Quick scaffolding',
      ],
      faq: [
        {
          question: 'Does it handle nested objects?',
          answer: 'Yes, it recursively generates interfaces for nested objects.',
        },
      ],
    },
  },
  {
    id: 'json-to-yaml',
    name: 'JSON to YAML',
    slug: 'json-to-yaml',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert JSON to YAML format',
    longDescription: 'Free online JSON to YAML Converter. Transform JSON objects into YAML format. Useful for configuration files, Kubernetes manifests, and more.',
    keywords: ['json to yaml', 'yaml converter', 'json converter', 'kubernetes yaml', 'config conversion'],
    icon: 'FileCode',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON to YAML Converter - Free Online Tool',
      metaDescription: 'Convert JSON to YAML format online. Validate JSON and generate clean YAML. Support for large files and nested structures.',
      h1: 'Convert JSON to YAML Online',
      features: [
        'Convert JSON to YAML',
        'Validate JSON syntax',
        'Clean, indented output',
        'Copy and Download',
      ],
      useCases: [
        'Kubernetes configuration',
        'CI/CD pipelines',
        'App configuration files',
      ],
      faq: [
        {
          question: 'Does it support arrays?',
          answer: 'Yes, arrays are converted to YAML list syntax.',
        },
      ],
    },
  },
  {
    id: 'yaml-to-json',
    name: 'YAML to JSON',
    slug: 'yaml-to-json',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert YAML to JSON format',
    longDescription: 'Free online YAML to JSON Converter. Transform YAML documents into JSON objects. Support for clean conversion and file input.',
    keywords: ['yaml to json', 'json converter', 'yaml converter', 'parse yaml', 'yaml parser'],
    icon: 'FileJson',
    acceptedFormats: ['.yaml', '.yml', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'YAML to JSON Converter - Free Online Tool',
      metaDescription: 'Convert YAML to JSON format online. Parse YAML configurations to standard JSON. Fast, secure, and client-side processing.',
      h1: 'Convert YAML to JSON Online',
      features: [
        'Convert YAML to JSON',
        'Validate YAML syntax',
        'Auto-detect structure',
        'Copy and Download',
      ],
      useCases: [
        'Configuration management',
        'Data migration',
        'API testing',
      ],
      faq: [
        {
          question: 'Are aliases supported?',
          answer: 'Yes, standard YAML aliases and anchors are resolved.',
        },
      ],
    },
  },
  {
    id: 'jsonpath-tester',
    name: 'JSONPath Tester',
    slug: 'jsonpath-tester',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Test and evaluate JSONPath expressions online',
    longDescription: 'Free online JSONPath Tester and Evaluator. Query, extract, and filter data from JSON documents with live syntax checking and cheatsheet examples. Private and client-side only.',
    keywords: ['jsonpath tester', 'jsonpath evaluator', 'online jsonpath', 'jsonpath query', 'json query tool', 'json filter online'],
    icon: 'Search',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSONPath Tester & Evaluator - Free Online Tool',
      metaDescription: 'Test and evaluate JSONPath expressions online in real-time. Extract and filter JSON data without sending your data to any server.',
      h1: 'Online JSONPath Tester and Evaluator',
      features: [
        'Real-time JSONPath query evaluation',
        'Syntax error detection & line markers',
        'Interactive query cheatsheet with one-click examples',
        'Distraction-free Fullscreen mode with ESC shortcut',
        'Browser-based processing for private API payloads',
      ],
      useCases: [
        'Testing API payload queries before writing backend code',
        'Extracting specific nested fields from large JSON logs',
        'Learning and debugging complex JSONPath syntax expressions',
      ],
      faq: [
        {
          question: 'Is my JSON payload uploaded to a server?',
          answer: 'No. All JSONPath evaluations execute locally in your browser using pure JavaScript Web APIs.',
        },
        {
          question: 'Which JSONPath syntax specifications are supported?',
          answer: 'All standard JSONPath operators including recursive descent (..), wildcards (*), array slices ([-1:], [0:2]), and filter expressions (?(@.price < 10)).',
        },
      ],
    },
  },
  {
    id: 'json-to-xml',
    name: 'JSON to XML',
    slug: 'json-to-xml',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert JSON to XML format online',
    longDescription: 'Free online JSON to XML Converter. Transform JSON objects into formatted, well-formed XML documents with custom root nodes and attribute mapping. Private client-side processing.',
    keywords: ['json to xml', 'json to xml converter', 'convert json to xml online', 'json xml transformer', 'json2xml'],
    icon: 'FileCode2',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON to XML Converter - Free Online Tool',
      metaDescription: 'Convert JSON to XML online instantly. Transform JSON data into clean, formatted XML documents with custom root tags and attributes.',
      h1: 'Convert JSON to XML Online',
      features: [
        'Instant JSON to XML transformation',
        'Custom root element tag support',
        'XML attribute prefix mapping (@_ prefix)',
        'Beautified, indented XML output',
        'Copy and download formatted .xml files',
      ],
      useCases: [
        'Migrating modern REST JSON APIs to legacy SOAP/XML systems',
        'Generating Android XML resource files from JSON data',
        'Formatting structured feeds and sitemaps',
      ],
      faq: [
        {
          question: 'How are attributes handled during JSON to XML conversion?',
          answer: 'Properties prefixed with @_ (e.g. {"@_id": "123"}) are automatically compiled into XML tag attributes.',
        },
        {
          question: 'Can I add a custom root XML tag?',
          answer: 'Yes, you can specify any custom root tag in the options toolbar (e.g. <catalog> or <root>).',
        },
      ],
    },
  },
  {
    id: 'xml-to-json',
    name: 'XML to JSON',
    slug: 'xml-to-json',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert XML to JSON format online',
    longDescription: 'Free online XML to JSON Converter. Parse XML documents into JSON objects with attribute preservation, value type inference, and clean formatting. private by design in-browser tool.',
    keywords: ['xml to json', 'xml to json converter', 'convert xml to json online', 'parse xml to json', 'xml2json'],
    icon: 'FileJson',
    acceptedFormats: ['.xml', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'XML to JSON Converter - Free Online Tool',
      metaDescription: 'Convert XML to JSON online with attribute preservation and type inference. Fast, accurate, and completely private in your browser.',
      h1: 'Convert XML to JSON Online',
      features: [
        'Accurate XML to JSON parsing',
        'XML syntax validation before conversion',
        'Optional attribute preservation or flattening',
        'Automatic number and boolean type inference',
        'Dual Monaco editor with side-by-side comparison',
      ],
      useCases: [
        'Parsing SOAP responses and RSS feeds into JSON for frontend consumption',
        'Modernizing legacy XML data stores into NoSQL JSON databases',
        'Inspecting and debugging XML payloads with JSON syntax highlighting',
      ],
      faq: [
        {
          question: 'Are XML attributes preserved in the generated JSON?',
          answer: 'Yes. Attributes are converted into keys prefixed with @_ (e.g. <item id="1"> becomes {"@_id": 1}). You can also disable attribute parsing with a single click.',
        },
        {
          question: 'Does it auto-detect numbers and booleans?',
          answer: 'Yes. Strings representing numbers or booleans (like "44.95" or "true") are automatically parsed into native JSON types.',
        },
      ],
    },
  },
  {
    id: 'json-to-sql',
    name: 'JSON to SQL',
    slug: 'json-to-sql',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Convert JSON to SQL INSERT and CREATE TABLE statements',
    longDescription: 'Free online JSON to SQL Converter. Generate SQL INSERT statements and CREATE TABLE DDL queries from JSON arrays. Supports PostgreSQL, MySQL, and SQLite dialects.',
    keywords: ['json to sql', 'json to sql converter', 'json to table', 'generate sql from json', 'json to database', 'json insert generator'],
    icon: 'Database',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON to SQL Converter - Free Online Tool',
      metaDescription: 'Convert JSON to SQL online. Generate CREATE TABLE DDL and batch INSERT statements for PostgreSQL, MySQL, and SQLite.',
      h1: 'Convert JSON to SQL Online',
      features: [
        'Automatic column type inference (INTEGER, NUMERIC, VARCHAR, BOOLEAN, JSONB)',
        'Batch INSERT statement generation',
        'CREATE TABLE DDL query generation',
        'Multi-dialect support: PostgreSQL, MySQL, and SQLite',
        'Safe SQL value escaping and identifier sanitization',
      ],
      useCases: [
        'Seeding relational databases from API mock responses',
        'Migrating MongoDB or document store exports into PostgreSQL/MySQL',
        'Generating test fixtures and database migrations',
      ],
      faq: [
        {
          question: 'Which SQL dialects are supported?',
          answer: 'PostgreSQL, MySQL, and SQLite dialects are supported, with appropriate quoting and syntax differences.',
        },
        {
          question: 'How are missing or optional keys handled?',
          answer: 'The converter scans every record in your JSON array to identify all unique columns and inserts NULL for missing properties.',
        },
      ],
    },
  },
  {
    id: 'json-validator',
    name: 'JSON Validator & Fixer',
    slug: 'json-validator',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Validate JSON syntax and auto-fix formatting errors',
    longDescription: 'Free online JSON Validator, Linter and Auto-Fixer. Detect syntax errors with line/column accuracy and instantly repair trailing commas, single quotes, comments, and unquoted keys.',
    keywords: ['json validator', 'validate json online', 'json linter', 'fix invalid json', 'json error checker', 'json fixer'],
    icon: 'CheckCircle2',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON Validator & Fixer - Free Online Tool',
      metaDescription: 'Validate and auto-fix JSON online. Detect syntax errors with line and column accuracy, repair trailing commas, and format JSON instantly.',
      h1: 'Online JSON Validator and Syntax Fixer',
      features: [
        'Real-time JSON syntax validation with line & column error markers',
        'One-click Auto-Fix for trailing commas, single quotes, and Python literals',
        'Removal of single-line and multi-line comments',
        'Document metrics: total lines, key count, nesting depth, and byte size',
        'Beautify and Minify tools included',
      ],
      useCases: [
        'Fixing invalid JSON copied from Python dictionaries or JavaScript objects',
        'Finding invisible syntax errors (trailing commas, unescaped quotes) in large files',
        'Validating configuration files before deploying code',
      ],
      faq: [
        {
          question: 'What kind of JSON errors can the Auto-Fix feature repair?',
          answer: 'It automatically repairs trailing commas, single quotes around strings/keys, unquoted keys, single-line/multi-line comments, and Python literals (True, False, None).',
        },
        {
          question: 'Does this tool support large JSON files?',
          answer: 'Yes. With Monaco editor and Web Worker processing, it smoothly handles multi-megabyte JSON documents.',
        },
      ],
    },
  },
  {
    id: 'json-to-schema',
    name: 'JSON to JSON Schema',
    slug: 'json-to-schema',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Generate JSON Schema from sample JSON',
    longDescription: 'Free online JSON to JSON Schema Generator. Automatically infer Draft-07, 2020-12, or Draft-04 JSON Schema specifications from your JSON payload with required field control.',
    keywords: ['json to schema', 'json schema generator', 'generate json schema online', 'json schema draft 07', 'json2schema'],
    icon: 'Binary',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON to JSON Schema Generator - Free Online Tool',
      metaDescription: 'Generate JSON Schema from sample JSON online. Infer Draft-07, 2020-12, or Draft-04 schemas with required fields and strict validation.',
      h1: 'Generate JSON Schema from JSON Online',
      features: [
        'Automatic schema inference from sample data',
        'Support for Draft-07, 2020-12, and Draft-04 specifications',
        'Format detection for email, date-time, and URIs',
        'Toggle for marking all fields required',
        'Toggle for disallowing additional properties (strict validation)',
      ],
      useCases: [
        'Designing OpenAPI / Swagger contracts from sample payloads',
        'Generating request validation schemas for backend APIs (Fastify, Ajv, Zod)',
        'Documenting data exchange structures across engineering teams',
      ],
      faq: [
        {
          question: 'Which JSON Schema draft versions are supported?',
          answer: 'JSON Schema Draft-07, 2020-12 (latest modern draft), and Draft-04 (legacy systems).',
        },
        {
          question: 'Does it detect formats like dates and emails?',
          answer: 'Yes. String values matching ISO 8601 timestamps, email addresses, and HTTP URLs automatically get formatted as date-time, email, and uri.',
        },
      ],
    },
  },
  {
    id: 'json-viewer',
    name: 'JSON Viewer',
    slug: 'json-viewer',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Interactive JSON Tree Visualizer & Explorer',
    longDescription: 'Free online JSON Viewer and Tree Visualizer. Explore, search, and navigate complex JSON data structures with collapsible tree nodes, type badges, depth limits, and one-click JSON path copy.',
    keywords: ['json viewer', 'json visualizer', 'json tree view', 'view json online', 'json explorer', 'json tree online', 'format json tree'],
    icon: 'ListTree',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON Viewer & Tree Visualizer - Free Online Tool',
      metaDescription: 'Interactive JSON viewer and tree visualizer online. Search keys and values, collapse/expand nodes, inspect data types, and copy JSON paths. private by design.',
      h1: 'Online JSON Viewer and Tree Visualizer',
      features: [
        'Interactive collapsible/expandable JSON tree visualizer',
        'Real-time search & filter through keys and primitive values',
        'Color-coded type badges (string, number, boolean, array, object, null)',
        'One-click JSON path copy (e.g. $.store.book[0].title)',
        'Preset depth collapsing (Levels 1, 2, 3, or All)',
        'Split view, Tree-only view, and Monaco Code-only view',
      ],
      useCases: [
        'Inspecting nested API payloads and database dumps',
        'Locating specific fields within 10,000+ line JSON payloads',
        'Extracting exact dot-notation JSON paths for frontend code',
      ],
      faq: [
        {
          question: 'Can I search inside large JSON objects in the tree?',
          answer: 'Yes! The search bar filters keys and values in real time, automatically expanding matching branches.',
        },
        {
          question: 'How do I copy a path to a specific field?',
          answer: 'Hover over any node in the tree view and click the "Path" badge to copy its exact JSON path to your clipboard.',
        },
      ],
    },
  },
  {
    id: 'json-minifier',
    name: 'JSON Minifier',
    slug: 'json-minifier',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Compress and minify JSON to reduce payload size',
    longDescription: 'Free online JSON Minifier and Compressor. Strip whitespace, comments, and empty lines to reduce payload size. Live byte savings calculation and NDJSON export mode.',
    keywords: ['json minifier', 'minify json', 'compress json', 'compact json online', 'shrink json', 'json compressor'],
    icon: 'Shrink',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON Minifier & Compressor - Free Online Tool',
      metaDescription: 'Minify and compress JSON online. Strip whitespace and comments, view live byte savings and percentage reduction, and export to NDJSON. browser-based.',
      h1: 'Online JSON Minifier and Compressor',
      features: [
        'Instant whitespace and comment removal',
        'Live compression metrics: byte count and percentage saved',
        'Optional non-ASCII Unicode escaping (\\uXXXX)',
        'Newline Delimited JSON (NDJSON / JSONL) export mode',
        'One-click copy and .min.json file download',
      ],
      useCases: [
        'Minifying API payloads for faster network transmission',
        'Reducing storage requirements for JSON config and cache files',
        'Preparing JSON datasets for BigQuery / Elasticsearch in NDJSON format',
      ],
      faq: [
        {
          question: 'What is the benefit of minifying JSON?',
          answer: 'Minifying removes unnecessary spaces, newlines, and tabs, reducing file size by 30% to 60% for faster network transfer and lower bandwidth consumption.',
        },
        {
          question: 'Does minifying alter the data values?',
          answer: 'No. Minification preserves all keys, values, and data types identically while stripping cosmetic formatting.',
        },
      ],
    },
  },
  {
    id: 'json-unescape',
    name: 'JSON Unescape & Stringify',
    slug: 'json-unescape',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Unescape stringified JSON or escape JSON into code literals',
    longDescription: 'Free online JSON Unescaper and String Escape Tool. Convert escaped JSON strings into formatted JSON or escape JSON objects for JavaScript, Python, cURL, Java, and SQL.',
    keywords: ['json unescape', 'unescape json string', 'escape json online', 'json stringify online', 'unescape json online', 'escape json for bash'],
    icon: 'ArrowLeftRight',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON Unescape & Escape Stringifier - Free Online Tool',
      metaDescription: 'Unescape stringified JSON into formatted objects or escape JSON for JavaScript, Python, cURL, Java, and SQL. Fast and private by design in your browser.',
      h1: 'Online JSON Unescape and Stringifier Tool',
      features: [
        'Bidirectional conversion: Unescape String to JSON & Escape JSON to String',
        'Language presets: JavaScript, Python, cURL CLI command, Java/C#, and SQL',
        'Handles multi-level escaping and escaped quote slashes',
        'Dual Monaco editor with side-by-side comparison',
        'Swap input and output with a single click',
      ],
      useCases: [
        'Cleaning escaped JSON logs copied from CloudWatch, Datadog, or server logs',
        'Escaping JSON payloads for cURL commands in bash scripts',
        'Embedding JSON literals inside Python or Java source files',
      ],
      faq: [
        {
          question: 'What is escaped JSON?',
          answer: 'Escaped JSON represents a JSON document stored inside a string literal, where quotes are prefixed with backslashes (e.g. "{\\"key\\": \\"value\\"}").',
        },
        {
          question: 'Can this tool unescape JSON without outer quotes?',
          answer: 'Yes. The tool automatically detects whether outer quotes are present or omitted and unescapes all internal escape sequences.',
        },
      ],
    },
  },
  {
    id: 'json-sorter',
    name: 'JSON Sorter',
    slug: 'json-sorter',
    category: 'json',
    categoryLabel: 'JSON Tools',
    description: 'Sort and alphabetize JSON keys recursively',
    longDescription: 'Free online JSON Sorter. Alphabetize and sort JSON keys ascending or descending for clean git diffs and organized configurations. Pin primary keys and sort array values.',
    keywords: ['json sorter', 'sort json keys', 'alphabetize json', 'sort json online', 'order json keys', 'sort json recursively'],
    icon: 'ArrowDownAZ',
    acceptedFormats: ['.json', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'JSON Sorter - Alphabetize JSON Keys Online | Free Tool',
      metaDescription: 'Sort and alphabetize JSON keys online recursively. Ascending (A-Z) or descending (Z-A) sorting, pin primary keys, and sort arrays for clean Git diffs.',
      h1: 'Online JSON Sorter & Key Alphabetizer',
      features: [
        'Recursive sorting of nested JSON object keys',
        'Ascending (A → Z) and Descending (Z → A) sort directions',
        'Pin primary keys (id, name, type, status) at the top of objects',
        'Optional sorting of primitive array items (strings and numbers)',
        'Dual Monaco editor view for before-and-after comparison',
      ],
      useCases: [
        'Organizing package.json and tsconfig.json configurations',
        'Standardizing i18n localization translation key files',
        'Creating clean, readable Git commits without arbitrary key diff noise',
      ],
      faq: [
        {
          question: 'Does this tool sort nested objects?',
          answer: 'Yes. The sorter traverses deeply nested objects recursively, sorting every level according to your preferences.',
        },
        {
          question: 'Can I keep the "id" key at the top of objects?',
          answer: 'Yes. Enabling the "Pin id/name First" option keeps primary identifiers (id, name, type, status) at the very top of each object while alphabetizing the rest.',
        },
      ],
    },
  },
  {
    id: 'md5-generator',
    name: 'MD5 Generator',
    slug: 'md5-generator',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Generate MD5 hash from text',
    longDescription: 'Free online MD5 Hash Generator. Calculate the MD5 checksum of any text string instantly. Fast, secure, and client-side only.',
    keywords: ['md5 generator', 'md5 hash', 'hash generator', 'md5 checksum', 'crypto tools'],
    icon: 'Fingerprint',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'MD5 Hash Generator - Free Online Tool',
      metaDescription: 'Generate MD5 hash from text online. Calculate MD5 checksums instantly. Secure client-side processing.',
      h1: 'Online MD5 Hash Generator',
      features: [
        'Instant MD5 generation',
        'Secure client-side hashing',
        'Copy to clipboard',
        'Uppercase/Lowercase output',
      ],
      useCases: [
        'Verifying file integrity',
        'Generating unique identifiers',
        'Legacy system compatibility',
      ],
      faq: [
        {
          question: 'Is it secure?',
          answer: 'The hashing happens in your browser. No data is sent to server. Note that MD5 is considered cryptographically broken for security, but useful for checksums.',
        },
      ],
    },
  },
  {
    id: 'sha-generator',
    name: 'SHA Generator',
    slug: 'sha-generator',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Generate SHA-1, SHA-256, SHA-512 hashes',
    longDescription: 'Free online SHA Hash Generator. Support for SHA-1, SHA-256, SHA-512, and SHA-3 algorithms. Secure client-side hashing.',
    keywords: ['sha generator', 'sha-256 generator', 'sha-512 hash', 'crypto hashing', 'secure hash'],
    icon: 'Fingerprint',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'SHA Hash Generator - SHA-256, SHA-512 Online',
      metaDescription: 'Generate SHA-1, SHA-256, SHA-512 hashes online. Secure, client-side cryptographic hashing tool for developers.',
      h1: 'Online SHA Hash Generator',
      features: [
        'Support for SHA-1, SHA-256, SHA-512, SHA-3',
        'Instant generation',
        'Secure client-side processing',
        'Uppercase/Lowercase output',
      ],
      useCases: [
        'Data integrity verification',
        'Password hashing (educational)',
        'Signature generation',
      ],
      faq: [
        {
          question: 'Which SHA version should I use?',
          answer: 'SHA-256 is the industry standard for most security applications. SHA-1 is considered weak and should be avoided for security.',
        },
      ],
    },
  },
  {
    id: 'bcrypt-generator',
    name: 'Bcrypt Generator',
    slug: 'bcrypt-generator',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Generate and verify Bcrypt paasswords',
    longDescription: 'Free online Bcrypt Hash Generator & Verifier. Securely hash passwords with salt rounds and verify existing hashes against passwords. Client-side processing.',
    keywords: ['bcrypt generator', 'password hash', 'bcrypt verify', 'password security', 'hash verifier'],
    icon: 'Lock',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Bcrypt Generator & Verifier - Hash Passwords Online',
      metaDescription: 'Generate secure Bcrypt password hashes online with custom salt rounds. Verify passwords against hashes instantly. Client-side privacy.',
      h1: 'Online Bcrypt Hash Generator & Verifier',
      features: [
        'Generate Bcrypt hashes',
        'Verify passwords against hashes',
        'Custom salt rounds (cost factor)',
        'Secure client-side processing',
      ],
      useCases: [
        'Generating test user passwords',
        'Verifying hash correctness',
        'Understanding salt rounds',
      ],
      faq: [
        {
          question: 'Is my password sent to a server?',
          answer: 'No, all hashing and verification happens locally in your browser using bcryptjs.',
        },
      ],
    },
  },
  {
    id: 'aes-encryption',
    name: 'AES Encryption',
    slug: 'aes-encryption',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Encrypt and Decrypt text with AES',
    longDescription: 'Free online AES Encryption tool. Encrypt text with a secret key using Advanced Encryption Standard (AES). Decrypt encrypted strings back to text.',
    keywords: ['aes encryption', 'aes decrypt', 'encrypt text', 'online encryption', 'crypto-js'],
    icon: 'Shield',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'AES Encryption & Decryption - Secure Text Online',
      metaDescription: 'Encrypt and decrypt text online using AES algorithm. Secure client-side encryption with a custom secret key.',
      h1: 'Online AES Encryption Tool',
      features: [
        'AES Encryption & Decryption',
        'Custom Secret Key',
        'Client-side security (Zero knowledge)',
        'Copy/Paste support',
      ],
      useCases: [
        'Sending secret messages',
        'Securing sensitive notes',
        'Testing encryption logic',
      ],
      faq: [
        {
          question: 'Is it safe?',
          answer: 'Yes, encryption happens in your browser. However, for highly sensitive data, consider standard local tools.',
        },
      ],
    },
  },
  {
    id: 'base64-encoder',
    name: 'Base64 Encoder/Decoder',
    slug: 'base64-encoder',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Encode and Decode Base64 strings',
    longDescription: 'Free online Base64 Encoder and Decoder. Convert text to Base64 format and decode Base64 strings back to text. Supports UTF-8 characters.',
    keywords: ['base64 encoder', 'base64 decoder', 'encode base64', 'decode base64', 'base64 converter'],
    icon: 'FileCode',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Base64 Encoder & Decoder - Online Converter',
      metaDescription: 'Encode and decode Base64 strings online. Support for UTF-8 text. Fast, secure, and easy to use.',
      h1: 'Online Base64 Encoder & Decoder',
      features: [
        'Encode text to Base64',
        'Decode Base64 to text',
        'UTF-8 support',
        'Instant conversion',
      ],
      useCases: [
        'Encoding data for transmission',
        'Decoding API responses',
        'Debugging Base64 strings',
      ],
      faq: [
        {
          question: 'Does it support images?',
          answer: 'This tool is optimized for text. For images, use our Image to Base64 tool (coming soon).',
        },
      ],
    },
  },
  {
    id: 'jwt-debugger',
    name: 'JWT Debugger',
    slug: 'jwt-debugger',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Decode, Verify and Debug JWTs',
    longDescription: 'Free online JWT Debugger. Decode JSON Web Tokens (JWT) to view header and payload. Verify signatures with your secret key. Supports HS256.',
    keywords: ['jwt debugger', 'jwt decode', 'verify jwt', 'json web token', 'jwt verification'],
    icon: 'ShieldCheck',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'JWT Debugger - Decode & Verify JSON Web Tokens',
      metaDescription: 'Decode and Verify JWTs online. Debug JSON Web Tokens, inspect claims, and check signatures (HS256). Browser-based.',
      h1: 'Online JWT Debugger',
      features: [
        'Decode Header & Payload',
        'Verify Signature (HS256)',
        'Pretty print JSON',
        'Visual validation',
      ],
      useCases: [
        'Debugging authentication issues',
        'Inspecting token claims',
        'Verifying token signatures',
      ],
      faq: [
        {
          question: 'Is my secret key safe?',
          answer: 'Yes, signature verification happens locally in your browser. Your secret key is never sent to any server.',
        },
      ],
    },
  },
  {
    id: 'sql-formatter',
    name: 'SQL Formatter',
    slug: 'sql-formatter',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Format and beautify SQL queries',
    longDescription: 'Free online SQL Formatter. Beautify your SQL queries for better readability. Supports various dialects including MySQL, PostgreSQL, and more.',
    keywords: ['sql formatter', 'beautify sql', 'sql beautifier', 'format sql query', 'mysql formatter', 'postgresql formatter'],
    icon: 'Database',
    acceptedFormats: ['.sql', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'SQL Formatter - Beautify SQL Queries Online',
      metaDescription: 'Format and beautify your SQL queries online. Support for multiple dialects including MySQL, PostgreSQL, and SQL Server. Free, fast and private.',
      h1: 'Online SQL Formatter',
      features: [
        'Multiple SQL dialects',
        'Custom indentation',
        'Keyword casing options',
        'Minification support',
      ],
      useCases: [
        'Improving code readability',
        'Debugging complex queries',
        'Formatting generated SQL',
      ],
      faq: [
        {
          question: 'Which dialects are supported?',
          answer: 'We support Standard SQL, MySQL, PostgreSQL, MariaDB, Oracle, SQLite, SQL Server, and BigQuery.',
        },
      ],
    },
  },
  {
    id: 'html-formatter',
    name: 'HTML Formatter',
    slug: 'html-formatter',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Beautify and format HTML code',
    longDescription: 'Free online HTML Formatter. Beautify your HTML code with custom indentation and formatting rules. Perfect for web developers.',
    keywords: ['html formatter', 'beautify html', 'html beautifier', 'format html', 'minify html'],
    icon: 'FileCode',
    acceptedFormats: ['.html', '.htm', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'HTML Formatter - Beautify HTML Online',
      metaDescription: 'Format and beautify your HTML code online. Clean up messy HTML, fix indentation, and improve readability. Free and private.',
      h1: 'Online HTML Formatter & Beautifier',
      features: [
        'Clean indentation',
        'Preserve newlines option',
        'Minification support',
        'Real-time preview',
      ],
      useCases: [
        'Cleaning up minified HTML',
        'Fixing broken indentation',
        'Preparing code for production',
      ],
      faq: [
        {
          question: 'Does it support inline scripts?',
          answer: 'Yes, it can format JavaScript and CSS within <script> and <style> tags.',
        },
      ],
    },
  },
  {
    id: 'css-formatter',
    name: 'CSS Formatter',
    slug: 'css-formatter',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Beautify and format CSS styles',
    longDescription: 'Free online CSS Formatter. Beautify your CSS stylesheets for better organization and readability. Supports minification and custom indentation.',
    keywords: ['css formatter', 'beautify css', 'css beautifier', 'format css', 'minify css'],
    icon: 'Palette',
    acceptedFormats: ['.css', '.txt'],
    maxFileSize: 5,
    seo: {
      title: 'CSS Formatter - Beautify CSS Online',
      metaDescription: 'Format and beautify your CSS code online. Improve style organization and readability. Supports minification. Free and private.',
      h1: 'Online CSS Formatter & Beautifier',
      features: [
        'Standard CSS formatting',
        'Newline between rules',
        'Minification support',
        'Custom indentation',
      ],
      useCases: [
        'Cleaning up minified CSS',
        'Standardizing style sheets',
        'Debugging layout issues',
      ],
      faq: [
        {
          question: 'Does it support SCSS/LESS?',
          answer: 'It is optimized for standard CSS, but can handle many SCSS/LESS features as well.',
        },
      ],
    },
  },
  {
    id: 'url-encoder',
    name: 'URL Encoder/Decoder',
    slug: 'url-encoder',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Encode and decode URLs and components',
    longDescription: 'Free online URL Encoder and Decoder. Safely encode text for use in URLs or decode percent-encoded strings back to plain text. Fast, secure, and client-side only.',
    keywords: ['url encoder', 'url decoder', 'percent encoding', 'uri component', 'encode uri', 'decode uri'],
    icon: 'Link',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'URL Encoder & Decoder - Online Tool | Free & Private',
      metaDescription: 'Encode and decode URLs and URI components online for free. Percent-encoding for safe transmission. private by design and secure.',
      h1: 'Online URL Encoder & Decoder',
      features: [
        'Safe percent-encoding',
        'Accurate decoding',
        'Swap input and output',
        'Secure client-side processing',
      ],
      useCases: [
        'Preparing query parameters',
        'Decoding web addresses',
        'Data transmission safety',
      ],
      faq: [
        {
          question: 'What is URL encoding?',
          answer: 'URL encoding (also known as percent-encoding) is a mechanism for encoding information in a Uniform Resource Identifier (URI). It converts non-ASCII characters and special characters into a format that can be safely transmitted over the internet.',
        },
      ],
    },
  },
  {
    id: 'url-parser',
    name: 'URL Parser',
    slug: 'url-parser',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Parse URLs into their base components',
    longDescription: 'Free online URL Parser. Break down any URL into its protocol, hostname, port, path, and query parameters. Visual interface for exploring URL structure.',
    keywords: ['url parser', 'parse url', 'url structure', 'query param parser', 'hostname checker', 'uri parser'],
    icon: 'Globe',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'URL Parser - Break Down URLs Online | Free & Private',
      metaDescription: 'Break down any URL into its component parts online for free. Inspect protocols, hostnames, paths, and query parameters. private by design.',
      h1: 'Online URL Parser & Structure Viewer',
      features: [
        'Visual component breakdown',
        'Query parameter extraction',
        'Copy individual parts',
        'One-click clear',
      ],
      useCases: [
        'Debugging complex URLs',
        'Extracting query parameters',
        'Learning URL structure',
      ],
      faq: [
        {
          question: 'Does it support relative URLs?',
          answer: 'The tool is designed for absolute URLs. If you enter a partial URL, it will attempt to parse it assuming it belongs to a secure origin.',
        },
      ],
    },
  },
  {
    id: 'user-agent-parser',
    name: 'User Agent Parser',
    slug: 'user-agent-parser',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Parse User Agent strings for browser and device info',
    longDescription: 'Free online User Agent Parser. Identify browser name, version, operating system, and device type from any User Agent string. Automatically detects your own browser string.',
    keywords: ['user agent parser', 'ua parser', 'browser sniffer', 'device info from ua', 'os detection', 'identify browser'],
    icon: 'Monitor',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'User Agent Parser - Browser & Device Detection | Free Online',
      metaDescription: 'Analyze User Agent strings online for free. Identify browsers, OS, and devices instantly. private by design and secure.',
      h1: 'Online User Agent Parser',
      features: [
        'Detailed browser analysis',
        'OS and device detection',
        'One-click "My UA" tool',
        'Visual status indicators',
      ],
      useCases: [
        'Debugging browser-specific issues',
        'Analyzing web logs',
        'Testing device detection logic',
      ],
      faq: [
        {
          question: 'What is a User Agent?',
          answer: 'A User Agent is a string that a web browser sends to a server to identify itself, its version, and the operating system it is running on. This helps servers deliver content optimized for that specific environment.',
        },
      ],
    },
  },
  {
    id: 'html-entity-converter',
    name: 'HTML Entity Converter',
    slug: 'html-entity-converter',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Encode and decode HTML entities',
    longDescription: 'Free online HTML Entity Converter. Safely encode special characters into HTML entities or decode entities back to plain text. Essential for web development and escaping content.',
    keywords: ['html entity converter', 'html encode', 'html decode', 'escape html', 'unescape html', 'html special characters'],
    icon: 'Code',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'HTML Entity Converter - Encode & Decode Entities Online',
      metaDescription: 'Encode and decode HTML entities online for free. Safely escape HTML characters or unescape entities back to plain text. private by design and secure.',
      h1: 'Online HTML Entity Converter',
      features: [
        'Secure HTML encoding',
        'Accurate entity decoding',
        'Real-time conversion',
        'Intuitive interface',
      ],
      useCases: [
        'Escaping HTML for display',
        'Decoding web content',
        'Email template debugging',
      ],
      faq: [
        {
          question: 'What are HTML entities?',
          answer: 'HTML entities are sequences of characters that represent special characters in HTML. For example, "&lt;" represents the "<" character. They are used to display characters that would otherwise be interpreted as HTML tags.',
        },
      ],
    },
  },
  {
    id: 'color-converter',
    name: 'Color Converter',
    slug: 'color-converter',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Convert between HEX, RGB, HSL, and CMYK formats',
    longDescription: 'Free online Color Converter. Convert any color between HEX, RGB, HSL, and CMYK formats instantly. Includes a visual color picker for easy selection.',
    keywords: ['color converter', 'hex to rgb', 'rgb to hex', 'hsl converter', 'cmyk converter', 'web color tool', 'color picker'],
    icon: 'Palette',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Color Converter - HEX, RGB, HSL, CMYK Online Tool',
      metaDescription: 'Convert colors between multiple formats online for free. Support for HEX, RGB, HSL, and CMYK. Visual color picker included. Fast and private.',
      h1: 'Online Color Converter & Picker',
      features: [
        'HEX, RGB, HSL, CMYK support',
        'Visual color picker',
        'Instant conversion',
        'One-click copy',
      ],
      useCases: [
        'UI/UX design',
        'Web development',
        'Print design (CMYK)',
      ],
      faq: [
        {
          question: 'What is CMYK used for?',
          answer: 'CMYK (Cyan, Magenta, Yellow, Key/Black) is a subtractive color model used in color printing. It is essential for ensuring colors look correct when printed on paper.',
        },
      ],
    },
  },
  {
    id: 'css-unit-converter',
    name: 'CSS Unit Converter',
    slug: 'css-unit-converter',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Convert between PX, REM, EM, and viewport units',
    longDescription: 'Free online CSS Unit Converter. Convert pixels to rem, em, vw, vh, and more instantly. Adjustable base font size for accurate web development and responsive design.',
    keywords: ['css unit converter', 'px to rem', 'px to em', 'px to vw', 'responsive design tool', 'web units', 'rem calculator'],
    icon: 'Ruler',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'CSS Unit Converter - PX to REM, EM, VW Online',
      metaDescription: 'Convert CSS units online for free. Rapid conversion between PX, REM, EM, VW, and VH. Adjustable base font size. Perfect for responsive web design.',
      h1: 'Online CSS Unit Converter',
      features: [
        'PX to REM/EM conversion',
        'Viewport unit support',
        'Custom base font size',
        'Real-time calculation',
      ],
      useCases: [
        'Responsive layout design',
        'Standardizing font sizes',
        'Mobile-first development',
      ],
      faq: [
        {
          question: 'Why use REM instead of PX?',
          answer: 'REM units are relative to the root font size, making them better for accessibility. When a user changes their browser font size settings, REM-based layouts will scale proportionally, whereas PX-based layouts stay fixed.',
        },
      ],
    },
  },
// BEGIN GENERATED MIGRATED TOOLS (scripts/gen-tool-registry.mjs)
  {
    id: 'compress-image-size',
    name: 'Compress Image Size',
    slug: 'compress-image-size',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Shrink PNG/JPG/WebP with a live quality slider and side-by-side preview.',
    longDescription: 'Compress Image Size reduces a photo\'s file size with a live quality slider and an optional width cap, showing the original and compressed versions side by side. As you drag the slider the image is re-encoded instantly and the new file size updates in real time, so you can trade quality for weight with your eyes on the result. It runs entirely in your browser, your image is not uploaded to our servers, and the download is a JPEG.',
    keywords: ['compress', 'image', 'optimize', 'quality', 'resize', 'jpeg', 'size'],
    icon: 'Minimize2',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    maxFileSize: 50,
    seo: {
      title: 'Compress Image Size - Shrink PNG/JPG/WebP with a live quality slider and side-by-side preview',
      metaDescription: 'Compress Image Size reduces a photo\'s file size with a live quality slider and an optional width cap, showing the original and compressed versions side ...',
      h1: 'Compress Image Size - Browser-Based Tool',
      features: ['Add your image: Drop a PNG, JPG, or WebP onto the drop zone. It loads immediately and the width cap defaults to the image\'s native width so nothing is upscaled.', 'Set the target quality: Drag the quality slider from 10 to 100 percent. The image is re-encoded on the fly and the compressed preview and size counter update as you go.', 'Cap the width if needed: Enter a maximum width in pixels to scale the image down proportionally. The tool never upscales past the source resolution.', 'Compare side by side: Review the original and compressed images next to each other, along with the original size, compressed size, and the percentage of disk space saved.', 'Download the JPEG: Click Download compressed image to save the result as a JPEG, named after your original file with a -compressed suffix.'],
      useCases: ['Get a photo under an email or upload size limit', 'Lighten large images so a web page loads faster', 'Resize a high-resolution photo down to a sensible width', 'Reduce a phone photo before sharing it in a chat', 'Trade a little quality for a much smaller file with instant visual feedback', 'Batch through several images quickly, one at a time, without any tool to install'],
      faq: [
        { question: 'Is Compress Image Size free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my image uploaded to a server?', answer: 'No. The image is re-encoded on a local canvas in your browser, so it not uploaded to our servers.' },
        { question: 'What format is the output?', answer: 'The compressed image is always a JPEG. JPEG\'s lossy compression is what lets the quality slider shrink the file so effectively, which is ideal for photos.' },
        { question: 'Will it make my image blurry?', answer: 'Only if you push the quality low. Because the preview updates live, you can see exactly where compression starts to show and stop at a setting that still looks good.' },
        { question: 'Does it enlarge small images?', answer: 'No. The width cap defaults to the native width and the tool never upscales beyond the source resolution, so you only ever scale down.' }
      ],
    },
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    slug: 'image-cropper',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Crop an image to any region or aspect ratio, right in your browser.',
    longDescription: 'Image Cropper lets you trim any photo or graphic down to just the region you want, straight in your browser. Drag a box over the image to select an area, or lock it to a common aspect ratio like 1:1, 4:3, 16:9, or 3:2 for perfectly proportioned crops. The selection maps to the image\'s true pixels, so what you cut is exactly what you get. Nothing is uploaded — your image not uploaded to our servers.',
    keywords: ['image', 'crop', 'cut', 'trim', 'aspect'],
    icon: 'Crop',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    maxFileSize: 50,
    seo: {
      title: 'Image Cropper - Crop an image to any region or aspect ratio, right in your browser',
      metaDescription: 'Image Cropper lets you trim any photo or graphic down to just the region you want, straight in your browser. Drag a box over the image to select an area...',
      h1: 'Image Cropper - Browser-Based Tool',
      features: ['Add your image: Drop a PNG, JPEG, or WebP onto the dropzone, or click to browse. The image appears on the canvas at full resolution, ready to crop.', 'Choose an aspect ratio: Leave it on Free to crop any shape, or pick 1:1, 4:3, 16:9, or 3:2. When a ratio is set, the selection box stays perfectly proportioned as you drag.', 'Select the crop area: Drag on the image to draw the crop box. The area outside dims so you can see the result, and the live dimensions show the exact pixel size and position.', 'Fine-tune the numbers: Type exact X, Y, Width, and Height values for pixel-perfect crops, or click Select whole image to reset the box to the full frame.', 'Crop and download: Click Crop & download PNG to save a lossless cut, or Download as JPEG for a smaller file. The output is the exact region you selected.'],
      useCases: ['Crop a profile picture to a perfect square', 'Trim a screenshot down to the important part', 'Reframe a photo to 16:9 for a video thumbnail or slide', 'Remove borders, watermarks, or dead space from an image', 'Cut a product shot to a consistent 4:3 for a catalog', 'Extract one detail from a larger picture at full resolution'],
      faq: [
        { question: 'Is Image Cropper free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my image uploaded to a server?', answer: 'No. The image is decoded and cropped entirely in your browser using an HTML canvas, so it not uploaded to our servers.' },
        { question: 'Does cropping lose any quality?', answer: 'No. Cropping copies the selected pixels at full resolution. Save as PNG to keep the exact pixels lossless; JPEG re-encodes for a smaller file.' },
        { question: 'Can I crop to an exact size in pixels?', answer: 'Yes. Type precise Width and Height (and X/Y offset) into the number fields, or drag freely and then adjust the values for pixel-perfect results.' },
        { question: 'What image formats are supported?', answer: 'Any format your browser can display — including PNG, JPEG, WebP, and GIF (first frame). You can export the crop as PNG or JPEG.' }
      ],
    },
  },
  {
    id: 'exif-remover',
    name: 'EXIF Remover',
    slug: 'exif-remover',
    category: 'image',
    categoryLabel: 'Image Tools',
    description: 'Strip EXIF metadata (location, camera, date) from a photo.',
    longDescription: 'EXIF Remover strips the hidden metadata that cameras and phones bake into your photos — GPS coordinates, the exact date and time, the camera or phone model, and its serial number. It works by decoding the image and re-encoding only the visible pixels onto a fresh canvas, which leaves every metadata tag behind. The output keeps the input container by default: a JPEG stays a JPEG, and any format the canvas cannot write falls back to PNG, which is lossless. Re-encoding a JPEG is lossy — the quality slider sits at 92%, where the difference is not visible, but the result is not byte-identical to the original. Because it all runs in your browser, the photo is not uploaded to our servers, so cleaning it up is genuinely private.',
    keywords: ['exif', 'metadata', 'privacy', 'strip', 'remove'],
    icon: 'ShieldCheck',
    acceptedFormats: ['.jpg', '.jpeg', '.png', '.webp'],
    maxFileSize: 50,
    seo: {
      title: 'EXIF Remover - Strip EXIF metadata (location, camera, date) from a photo',
      metaDescription: 'EXIF Remover strips the hidden metadata that cameras and phones bake into your photos — GPS coordinates, the exact date and time, the camera or phone mo...',
      h1: 'EXIF Remover - Browser-Based Tool',
      features: ['Add your photo: Drag a JPEG, PNG, or WebP onto the drop zone, or click to browse. The image is decoded locally so its pixels can be re-encoded without the metadata.', 'Choose an output format: PNG gives a lossless, definitively metadata-free file. JPEG keeps it a smaller photo-style file with an adjustable quality slider. Either way, no EXIF is written to the result.', 'Preview the clean image: The picture looks identical because only the invisible metadata is removed — the visible pixels are untouched (aside from optional JPEG compression you control).', 'Download the stripped image: Click Download to save the cleaned photo, named after your original file with a -clean suffix. Share it knowing the location and camera details are gone.'],
      useCases: ['Remove GPS location before posting a photo publicly', 'Strip the camera model and serial number from an image', 'Clear the original capture date and time from a picture', 'Sanitize screenshots and photos before sharing them online', 'Protect your home or workplace location in a listing photo', 'Meet a platform or client requirement to submit metadata-free images'],
      faq: [
        { question: 'Is EXIF Remover free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my photo uploaded to a server?', answer: 'No. The image is decoded onto a local canvas and re-encoded in your browser, so the photo — and its metadata — not uploaded to our servers.' },
        { question: 'How does it actually remove the metadata?', answer: 'The tool draws your image onto an HTML canvas, which keeps only the raw pixels, then exports a brand-new file from that canvas. EXIF, GPS, and other metadata blocks live outside the pixel data, so they simply aren\'t carried over into the new file.' },
        { question: 'Does removing EXIF change how the photo looks?', answer: 'No visible change with PNG, which is lossless. With JPEG, the pixels are re-compressed at the quality you choose, so very low settings can soften detail slightly. In all cases the metadata is gone.' },
        { question: 'Which metadata gets removed?', answer: 'All embedded metadata is dropped, including GPS location, the capture date and time, camera and lens model, serial number, exposure settings, and orientation and software tags. You get a clean image with just the picture itself.' }
      ],
    },
  },
  {
    id: 'qr-code',
    name: 'QR Code Generator',
    slug: 'qr-code',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Turn any text or URL into a downloadable QR code.',
    longDescription: 'QR Code Generator turns any text, link, or short message into a scannable QR code you can download and use anywhere. Type your content, tune the size, error-correction level, and colours, and watch the code update live. Save it as a crisp PNG for print and screens or as an SVG that scales to any dimension without blurring. It runs entirely in your browser, so whatever you encode stays on your device.',
    keywords: ['qr', 'code', 'generate', 'url', 'scan'],
    icon: 'QrCode',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'QR Code Generator - Turn any text or URL into a downloadable QR code',
      metaDescription: 'QR Code Generator turns any text, link, or short message into a scannable QR code you can download and use anywhere. Type your content, tune the size, e...',
      h1: 'QR Code Generator - Browser-Based Tool',
      features: ['Enter your content: Type or paste a URL, plain text, contact details, Wi-Fi credentials, or any short string into the Text or URL box. The QR code regenerates as you type.', 'Set the size: Use the Size slider to choose an output resolution from 128 up to 1024 pixels. Larger sizes are better for print; smaller ones are fine for on-screen use.', 'Pick an error-correction level: Choose L, M, Q, or H. Higher levels let the code still scan when part of it is damaged or covered — useful if you overlay a logo — at the cost of a denser pattern.', 'Customise the colours: Set the foreground and background colours to match your brand. Keep strong contrast (dark on light works best) so scanners read it reliably.', 'Download PNG or SVG: Click PNG for a ready-to-use raster image, or SVG for a vector file that stays sharp at any size. Both download instantly to your device.'],
      useCases: ['Link to a website, landing page, or app download from a poster or flyer', 'Add a scannable menu, price list, or brochure to a printed sheet', 'Share Wi-Fi details or contact info without typing', 'Put a payment or donation link on packaging or a receipt', 'Add a quick link to business cards, stickers, or product labels', 'Drop a code into a slide deck so an audience can jump straight to a resource'],
      faq: [
        { question: 'Is the QR Code Generator free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my text or link sent to a server?', answer: 'No. The QR code is generated entirely in your browser, so whatever you encode not uploaded to our servers and is not uploaded to our servers.' },
        { question: 'Do the QR codes expire or stop working?', answer: 'No. These are static QR codes — the content is baked directly into the pattern. They will keep scanning forever and never depend on our servers or a redirect.' },
        { question: 'Should I download PNG or SVG?', answer: 'Use PNG for quick use on screens or when a tool needs a raster image. Choose SVG when you need to print large or resize the code, since vector files stay perfectly sharp at any dimension.' },
        { question: 'Why won\'t my code scan?', answer: 'The most common causes are low contrast between foreground and background, or too much content packed into a small size. Keep a dark code on a light background, raise the size, and lower the error-correction level if the pattern looks too dense.' }
      ],
    },
  },
  {
    id: 'barcode-generator',
    name: 'Barcode Generator',
    slug: 'barcode-generator',
    category: 'web',
    categoryLabel: 'Web Tools',
    description: 'Generate 1D barcodes (Code128, EAN, UPC and more).',
    longDescription: 'Barcode Generator creates standard 1D barcodes from your own data in seconds. Pick a symbology — Code 128, Code 39, EAN-13, EAN-8, UPC-A, ITF-14, MSI, Pharmacode, or Codabar — type your value, and adjust the bar width, height, and label. Invalid input for strict formats like EAN and UPC is caught and explained rather than producing a broken code. Download the result as a PNG for printing or an SVG for perfectly sharp scaling, all without anything leaving your browser.',
    keywords: ['barcode', 'generate', 'code128', 'ean', 'upc'],
    icon: 'Barcode',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Barcode Generator - Generate 1D barcodes (Code128, EAN, UPC and more)',
      metaDescription: 'Barcode Generator creates standard 1D barcodes from your own data in seconds. Pick a symbology — Code 128, Code 39, EAN-13, EAN-8, UPC-A, ITF-14, MSI, P...',
      h1: 'Barcode Generator - Browser-Based Tool',
      features: ['Choose a format: Select the barcode symbology from the Format menu. Each one has a sample value loaded automatically so you can see a valid code straight away.', 'Enter your data: Type the value to encode into the Data field. The hint under the box tells you what each format accepts — for example EAN-13 needs 12 or 13 digits and UPC-A needs 11 or 12.', 'Fix any validation errors: If the data doesn\'t fit the chosen format, a clear message explains what\'s expected instead of rendering an unscannable barcode. Adjust the value until the preview appears.', 'Style the barcode: Toggle the human-readable text on or off and use the sliders to set bar width and height so the code fits your label or packaging.', 'Download PNG or SVG: Click PNG for a raster image ready to place in a document, or SVG for a vector file that stays crisp at any print size.'],
      useCases: ['Print product barcodes for retail inventory and shelf labels', 'Encode SKUs or asset tags for warehouse and stock management', 'Generate EAN-13 or UPC-A codes for packaging', 'Create Code 128 labels for shipping and logistics', 'Add scannable serial numbers to equipment or documents', 'Produce Pharmacode or Codabar symbols for specialised workflows'],
      faq: [
        { question: 'Is the Barcode Generator free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my data sent to a server?', answer: 'No. Barcodes are rendered entirely in your browser, so the values you encode not uploaded to our servers and are not uploaded to our servers.' },
        { question: 'Which barcode formats are supported?', answer: 'Code 128, Code 39, EAN-13, EAN-8, UPC-A, ITF-14, MSI, Pharmacode, and Codabar. Each format has its own rules for the characters and length it accepts, shown as a hint below the data field.' },
        { question: 'Why does it say my value is invalid?', answer: 'Strict retail formats like EAN and UPC require an exact number of digits and a valid check digit. If your input doesn\'t match, the tool tells you what\'s expected rather than drawing a barcode that scanners would reject.' },
        { question: 'Should I download PNG or SVG?', answer: 'Use PNG for quick placement in documents and screens. Choose SVG when you need to scale the barcode for large-format printing, because vector output stays perfectly sharp at any size — which matters for reliable scanning.' }
      ],
    },
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    slug: 'password-generator',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Generate strong, random passwords with custom rules.',
    longDescription: 'Password Generator creates strong, random passwords that are hard to guess and easy to regenerate. Choose a length, decide which character types to include, optionally strip out look-alike characters, and produce one password or a whole batch at once. Every password is drawn with your browser\'s built-in cryptographic random number generator, so nothing is predictable and nothing is ever sent to a server.',
    keywords: ['password', 'generate', 'random', 'secure', 'strong'],
    icon: 'KeyRound',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Password Generator - Generate strong, random passwords with custom rules',
      metaDescription: 'Password Generator creates strong, random passwords that are hard to guess and easy to regenerate. Choose a length, decide which character types to incl...',
      h1: 'Password Generator - Browser-Based Tool',
      features: ['Set the length: Drag the Length slider anywhere from 4 to 64 characters. Longer passwords are exponentially harder to crack — 16 characters or more is a good baseline for important accounts.', 'Choose character types: Toggle uppercase, lowercase, numbers, and symbols on or off. Mixing all four maximises the character pool and the resulting strength. You need at least one type enabled.', 'Avoid look-alikes if needed: Turn on Exclude ambiguous to drop characters that are easy to confuse — 0, O, 1, l, and I — which is handy when a password has to be typed or read aloud.', 'Generate one or many: Use the How many slider to create up to 50 passwords in a single batch, perfect for setting up multiple accounts. The output refreshes automatically as you change options.', 'Copy or regenerate: Watch the strength meter and entropy estimate, then click Copy (or Copy all) to grab the results, or Regenerate for a fresh set that uses the same rules.'],
      useCases: ['Create a unique, strong password for a new online account', 'Generate a batch of passwords when provisioning many users at once', 'Produce a passphrase-strength secret for a database, API key, or Wi-Fi network', 'Make readable passwords by excluding easily confused characters', 'Replace a weak or reused password with a random one', 'Quickly get a random string for tokens, salts, or test data'],
      faq: [
        { question: 'Is the Password Generator free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Are the passwords sent to a server?', answer: 'No. Passwords are generated entirely in your browser and not uploaded to our servers. Nothing is uploaded, logged, or stored anywhere.' },
        { question: 'How random are the passwords?', answer: 'They use crypto.getRandomValues, your browser\'s cryptographically secure random number generator, with rejection sampling to remove modulo bias. This is far stronger than Math.random and suitable for real credentials.' },
        { question: 'What does the strength meter mean?', answer: 'It estimates entropy in bits, calculated from the password length and the size of the character pool you selected. More bits means more possible combinations and a longer time to brute-force. Roughly, under 40 bits is weak, 64+ is strong, and 100+ is very strong.' },
        { question: 'Should I turn on the exclude-ambiguous option?', answer: 'Only if a person will type or read the password. It removes 0, O, 1, l, and I to prevent mix-ups. It slightly shrinks the character pool, so leave it off for passwords you only ever copy and paste.' }
      ],
    },
  },
  {
    id: 'uuid-generator',
    name: 'UUID Generator',
    slug: 'uuid-generator',
    category: 'crypto',
    categoryLabel: 'Crypto & Security',
    description: 'Generate random UUIDs (v4) individually or in bulk.',
    longDescription: 'UUID Generator creates random version-4 UUIDs — the universally unique identifiers used as primary keys, request IDs, and reference tokens across databases and APIs. Generate a single UUID or up to a hundred at once, switch between upper and lower case, and toggle the hyphens on or off to match whatever format your system expects. Everything is produced in your browser with a cryptographically secure random source and can be copied or downloaded in one click.',
    keywords: ['uuid', 'guid', 'generate', 'random', 'id'],
    icon: 'Fingerprint',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'UUID Generator - Generate random UUIDs (v4) individually or in bulk',
      metaDescription: 'UUID Generator creates random version-4 UUIDs — the universally unique identifiers used as primary keys, request IDs, and reference tokens across databa...',
      h1: 'UUID Generator - Browser-Based Tool',
      features: ['Choose how many: Drag the How many slider from 1 to 100. A fresh batch is generated the moment the page loads and whenever you regenerate.', 'Pick a format: Toggle Uppercase to get A-F hex in capitals, and Include hyphens to switch between the standard 8-4-4-4-12 layout and a compact 32-character form.', 'Regenerate as needed: Click Regenerate to replace the whole list with brand-new random UUIDs using your current settings. Formatting changes apply instantly without regenerating.', 'Copy individual values: Each UUID has its own copy button, so you can grab exactly the one you need without selecting text by hand.', 'Copy all or download: Use Copy all to place every UUID on the clipboard, one per line, or download them as a plain uuids.txt file for scripts and seed data.'],
      useCases: ['Create primary keys or foreign keys for database rows', 'Generate request, trace, or correlation IDs for logging', 'Produce idempotency keys for API calls', 'Seed test data and fixtures with unique identifiers', 'Name files, resources, or objects so they never collide', 'Bulk-generate identifiers for a data migration or import'],
      faq: [
        { question: 'Is the UUID Generator free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Are the UUIDs sent to a server?', answer: 'No. They are generated entirely in your browser and not uploaded to our servers. Nothing is uploaded or stored.' },
        { question: 'What version of UUID does this create?', answer: 'Version 4 — random UUIDs. They are produced with crypto.randomUUID (with a secure crypto.getRandomValues fallback), so the version and variant bits follow RFC 4122 exactly.' },
        { question: 'How likely are two UUIDs to collide?', answer: 'Practically impossible. A v4 UUID has 122 random bits, so you would need to generate billions of them before a collision became even remotely likely. They are safe to use as unique keys.' },
        { question: 'Can I get them without hyphens or in uppercase?', answer: 'Yes. Turn off Include hyphens for a compact 32-character string, and turn on Uppercase to capitalise the hex digits. The changes apply to the whole list immediately.' }
      ],
    },
  },
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    slug: 'protect-pdf',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Add a password and encryption to keep a PDF private.',
    longDescription: 'Protect PDF adds a real password to a PDF, so anyone who opens it — in Acrobat, Preview, Chrome, or any standard reader — has to type the password first. The file is encrypted with AES-256 using the PDF standard security handler, and all of it happens inside your browser tab: your document and your password are not uploaded to our servers, not uploaded to our servers, and not uploaded to our servers.',
    keywords: ['pdf', 'protect', 'password', 'encrypt', 'secure', 'lock', 'aes'],
    icon: 'Lock',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Protect PDF - Add a password and encryption to keep a PDF private',
      metaDescription: 'Protect PDF adds a real password to a PDF, so anyone who opens it — in Acrobat, Preview, Chrome, or any standard reader — has to type the password first...',
      h1: 'Protect PDF - Browser-Based Tool',
      features: ['Add your PDF: Drop a PDF in or click to browse. It\'s read straight into this browser tab — nothing is sent to a server.', 'Choose a password: Type the password you want readers to enter. It must be at least 8 characters, and a strength meter shows how solid your choice looks as you type.', 'Confirm it: Re-enter the same password in the confirm field. Since a forgotten password can\'t be recovered, this catches typos before the file is encrypted.', 'Protect and download: Click Protect & download. The PDF is encrypted in your browser and saved as <name>-protected.pdf, ready to send.', 'Test before you share: Open the downloaded file in your PDF reader and check it asks for the password. Store the password somewhere safe — a password manager is ideal.'],
      useCases: ['Email a contract, invoice, or payslip without leaving it readable to anyone who gets the file', 'Protect scanned ID documents, bank statements, or medical records before sharing', 'Lock a confidential report so only the intended recipients can open it', 'Add a password to tax paperwork before sending it to an accountant', 'Keep sensitive HR or legal documents private in shared cloud storage', 'Secure a PDF on a USB stick or external drive in case it\'s lost'],
      faq: [
        { question: 'Is Protect PDF free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my PDF or password uploaded to your servers?', answer: 'No. The encryption runs entirely in your browser using JavaScript, so the document and the password you type not uploaded to our servers. There\'s no server to upload to and nothing is stored or logged.' },
        { question: 'What encryption is used?', answer: 'AES-256 via the PDF standard security handler — the same password-on-open protection Acrobat and other mainstream PDF tools produce. Your password is set as both the user password (needed to open the file) and the owner password, and the document\'s contents are genuinely encrypted, not just flagged as restricted.' },
        { question: 'What happens if I forget the password?', answer: 'The file cannot be opened, and nobody can recover it — not you, not us. Because the password is never transmitted or stored anywhere, there is no reset link and no back door. Save it in a password manager before you share the file.' },
        { question: 'Can I protect a PDF that already has a password?', answer: 'Not directly — an already-encrypted PDF has to be opened with its current password before a new one can be applied, so the tool will tell you to remove the existing password first. Use Unlock PDF if you know the current password, then protect the result.' }
      ],
    },
  },
  {
    id: 'extract-pdf-images',
    name: 'Extract Images from PDF',
    slug: 'extract-pdf-images',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    description: 'Pull the embedded images out of a PDF and download them.',
    longDescription: 'Extract Images from PDF turns each page of your document into a high-resolution PNG you can save individually or download together as a ZIP. It renders every page at 2x with pdfjs, so text and graphics stay crisp enough to reuse in slides, docs, or on the web. The whole process runs in your browser — the PDF is not uploaded to our servers — so it\'s a fast, private way to get picture versions of your pages.',
    keywords: ['pdf', 'images', 'extract', 'save', 'pictures'],
    icon: 'Images',
    acceptedFormats: ['.pdf'],
    maxFileSize: 100,
    seo: {
      title: 'Extract Images from PDF - Pull the embedded images out of a PDF and download them',
      metaDescription: 'Extract Images from PDF turns each page of your document into a high-resolution PNG you can save individually or download together as a ZIP. It renders ...',
      h1: 'Extract Images from PDF - Browser-Based Tool',
      features: ['Add your PDF: Drop a PDF onto the page or click to browse. A badge tracks progress as each page is rendered to an image.', 'Watch the pages render: Each page is drawn onto a canvas at double resolution and appears as a PNG thumbnail as soon as it\'s ready.', 'Download single pages: Use the download icon on any page to save just that image as a PNG named after your file and its page number.', 'Or grab everything as a ZIP: Click Download all as ZIP to bundle every page image into a single archive, built entirely in your browser with JSZip.'],
      useCases: ['Turn PDF pages into PNGs for a slide deck or presentation', 'Save a page as an image to embed on a web page', 'Share a single page as a picture without sending the whole file', 'Create image thumbnails of a document for a gallery', 'Get a picture of a certificate or diploma page', 'Export a poster or flyer PDF as an image for social media'],
      faq: [
        { question: 'Is Extract Images from PDF free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my PDF uploaded to extract images?', answer: 'No. Every page is rendered to an image entirely in your browser with pdfjs, and the ZIP is built locally with JSZip, so nothing ever leaves your device.' },
        { question: 'Does it pull out the original embedded photos, or a picture of each page?', answer: 'It renders a high-resolution picture of each whole page — text, graphics, and photos combined. This is the most reliable approach and works on any PDF, rather than trying to isolate individual embedded image objects.' },
        { question: 'What resolution are the images?', answer: 'Each page is rendered at 2x its native size, which keeps text sharp and the images large enough for print or on-screen use.' },
        { question: 'What format are the images?', answer: 'Pages are saved as lossless PNG files, so there\'s no compression artefacting around text or fine lines.' }
      ],
    },
  },
  {
    id: 'trim-audio',
    name: 'Trim Audio',
    slug: 'trim-audio',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Cut an audio clip to a precise start and end point.',
    longDescription: 'Trim Audio lets you cut a clip down to just the section you want, right in your browser. Drop in an MP3, WAV, M4A, or OGG file, drag the start and end sliders to mark the section, and download the result. All decoding and slicing happens locally with the Web Audio API, so your file is not uploaded to our servers.',
    keywords: ['audio', 'trim', 'cut', 'mp3', 'wav', 'ffmpeg'],
    icon: 'Scissors',
    acceptedFormats: ['.mp3', '.wav', '.ogg', '.m4a'],
    maxFileSize: 50,
    seo: {
      title: 'Trim Audio - Cut an audio clip to a precise start and end point',
      metaDescription: 'Trim Audio lets you cut a clip down to just the section you want, right in your browser. Drop in an MP3, WAV, M4A, or OGG file, drag the start and end s...',
      h1: 'Trim Audio - Browser-Based Tool',
      features: ['Add your audio: Drag a file onto the drop zone or click to browse. MP3, WAV, M4A, and OGG are supported. The tool decodes it in the background and shows a playable preview.', 'Set the start point: Drag the Start slider to where the clip should begin. The timestamp beside it updates live so you can land on the exact moment.', 'Set the end point: Drag the End slider to where the clip should stop. The two handles clamp against each other, and the panel shows the resulting clip length.', 'Trim and download: Click Trim & download WAV to slice the selection and save it. Everything runs on your device, so nothing leaves your browser.'],
      useCases: ['Cut silence or dead air from the start and end of a recording', 'Grab a short ringtone or sample from a longer track', 'Isolate a single quote or line from an interview', 'Shorten a voice memo before sharing it', 'Extract a loop-worthy section from a song', 'Remove a false start from the beginning of a take'],
      faq: [
        { question: 'Is Trim Audio free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Do you upload my audio to a server?', answer: 'No. The file is decoded and trimmed entirely in your browser with the Web Audio API, so it not uploaded to our servers.' },
        { question: 'What format is the trimmed file?', answer: 'The clip is saved as a WAV file. WAV is uncompressed, so the download may be larger than a compressed MP3 source of the same length.' },
        { question: 'Which formats can I trim?', answer: 'Any audio your browser can decode — MP3, WAV, M4A, and OGG all work well. The output is always WAV regardless of the input format.' },
        { question: 'Is there a length or file-size limit?', answer: 'There is no fixed limit because nothing is uploaded. Very long files use more memory to decode, so shorter clips process fastest.' }
      ],
    },
  },
  {
    id: 'audio-equalizer',
    name: 'Equalizer',
    slug: 'audio-equalizer',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Shape the sound with a multi-band graphic equalizer.',
    longDescription: 'Equalizer lets you reshape the tone of an audio file with a five-band graphic EQ, right in your browser. Boost or cut each band by up to 12 dB across sub-bass, bass, low mids, presence, and air, then download the result. The filtering runs on the Web Audio API on your device, so your file is not uploaded to our servers.',
    keywords: ['audio', 'equalizer', 'eq', 'bass', 'treble', 'bands'],
    icon: 'SlidersHorizontal',
    acceptedFormats: ['.mp3', '.wav', '.ogg', '.m4a'],
    maxFileSize: 50,
    seo: {
      title: 'Equalizer - Shape the sound with a multi-band graphic equalizer',
      metaDescription: 'Equalizer lets you reshape the tone of an audio file with a five-band graphic EQ, right in your browser. Boost or cut each band by up to 12 dB across su...',
      h1: 'Equalizer - Browser-Based Tool',
      features: ['Add your audio: Drag an MP3, WAV, M4A, or OGG file onto the drop zone. The tool decodes it and shows a playable preview with its duration.', 'Adjust the five bands: Each slider covers a frequency range — 60 Hz (Sub), 230 Hz (Bass), 910 Hz (Low mid), 3.6 kHz (Presence), and 14 kHz (Air). Move any slider between -12 and +12 dB to cut or boost that band.', 'Dial in your curve: The dB value beside each band updates as you drag. Use Reset to flat to return every band to 0 dB and start again.', 'Apply and download: Click Apply EQ & download to render the audio through the filter chain and save it. Everything happens locally, so nothing is uploaded.'],
      useCases: ['Add warmth by boosting the bass on a thin recording', 'Tame harsh, sibilant highs by cutting the air band', 'Bring a voice forward by lifting the presence band', 'Reduce boominess by trimming the sub-bass', 'Add clarity to a muddy mix by shaping the low mids', 'Brighten a dull podcast or lecture recording'],
      faq: [
        { question: 'Is Equalizer free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Do you upload my audio to a server?', answer: 'No. The EQ is applied entirely in your browser using the Web Audio API\'s peaking filters, so the file not uploaded to our servers.' },
        { question: 'How many bands does the equalizer have?', answer: 'Five fixed bands centered at 60 Hz, 230 Hz, 910 Hz, 3.6 kHz, and 14 kHz, spanning sub-bass through the high \'air\' range.' },
        { question: 'How much can I boost or cut each band?', answer: 'Each band ranges from -12 dB to +12 dB in 1 dB steps. Large boosts can raise the overall level, so cut elsewhere if the result clips.' },
        { question: 'What format is the output?', answer: 'The processed audio is saved as a WAV file. WAV is uncompressed, so the download may be larger than a compressed source of the same length.' }
      ],
    },
  },
  {
    id: 'reverse-audio',
    name: 'Reverse Audio',
    slug: 'reverse-audio',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Play a track backwards and export the reversed result.',
    longDescription: 'Reverse Audio plays any clip backwards and saves the flipped version, all inside your browser. Drop in an MP3, WAV, M4A, or OGG file, click one button, and preview the reversed result before downloading. Every sample is flipped end to end with the Web Audio API on your device, so your file is not uploaded to our servers.',
    keywords: ['audio', 'reverse', 'backwards', 'reversed', 'effect'],
    icon: 'Repeat',
    acceptedFormats: ['.mp3', '.wav', '.ogg', '.m4a'],
    maxFileSize: 50,
    seo: {
      title: 'Reverse Audio - Play a track backwards and export the reversed result',
      metaDescription: 'Reverse Audio plays any clip backwards and saves the flipped version, all inside your browser. Drop in an MP3, WAV, M4A, or OGG file, click one button, ...',
      h1: 'Reverse Audio - Browser-Based Tool',
      features: ['Add your audio: Drag a file onto the drop zone or click to browse. MP3, WAV, M4A, and OGG all work. The tool decodes it and shows a playable preview with its duration.', 'Reverse it: Click Reverse & download WAV. Every channel is flipped sample by sample so the audio plays back to front.', 'Compare the result: A reversed preview player appears beneath the button so you can play the flipped audio and compare it against the original above.', 'Download: The reversed WAV downloads automatically when you run the tool. All processing is local, so nothing is uploaded.'],
      useCases: ['Create a reverse-cymbal or backwards swell for a track', 'Design reversed sound effects for video or games', 'Check a recording for hidden backmasked messages', 'Make an eerie backwards vocal or ambience', 'Build a reversed intro that leads into a downbeat', 'Explore how a familiar sound behaves played in reverse'],
      faq: [
        { question: 'Is Reverse Audio free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Do you upload my audio to a server?', answer: 'No. The audio is decoded and reversed entirely in your browser with the Web Audio API, so it not uploaded to our servers.' },
        { question: 'What format is the reversed file?', answer: 'The result is saved as a WAV file. WAV is uncompressed, so the download may be larger than a compressed source of the same length.' },
        { question: 'Does reversing lose any quality?', answer: 'No. Reversing simply flips the order of the samples, so no audio quality is lost in the process itself.' },
        { question: 'Which formats can I reverse?', answer: 'Any audio your browser can decode — MP3, WAV, M4A, and OGG all work. The output is always a WAV file.' }
      ],
    },
  },
  {
    id: 'audio-mixer',
    name: 'Audio Mixer',
    slug: 'audio-mixer',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Layer multiple audio tracks together into a single mix.',
    longDescription: 'Audio Mixer layers several audio files into one track, right in your browser. Add as many clips as you like, then set each track\'s volume, nudge its start offset, or mute it while you dial in the balance — the tool plays them together and renders a single WAV. Because it uses the Web Audio API locally, your files are mixed on your own device and not uploaded to our servers.',
    keywords: ['audio', 'mixer', 'combine', 'layer', 'tracks'],
    icon: 'Blend',
    acceptedFormats: ['.mp3', '.wav', '.ogg', '.m4a'],
    maxFileSize: 50,
    seo: {
      title: 'Audio Mixer - Layer multiple audio tracks together into a single mix',
      metaDescription: 'Audio Mixer layers several audio files into one track, right in your browser. Add as many clips as you like, then set each track\'s volume, nudge its sta...',
      h1: 'Audio Mixer - Browser-Based Tool',
      features: ['Add your tracks: Drop two or more audio files onto the dropzone. Each is decoded in the browser and added as its own track with independent controls. MP3, WAV, M4A, OGG, and FLAC all work.', 'Balance the volumes: Use each track\'s Volume slider (0–150%) to blend them. Turn a backing track down and a vocal up until the mix sounds right.', 'Line up the timing: Set a Start offset in seconds to delay a track so it comes in later — handy for layering a sound effect, a second verse, or a drop over a bed.', 'Mute while you work: Toggle Mute on any track to solo the rest and hear how a layer changes the mix, without removing it. Unmute to bring it back instantly.', 'Preview and export: Click Preview mix to hear all tracks play together, then Download mix.wav to save the combined result as a high-quality WAV file.'],
      useCases: ['Lay a voiceover over a background music bed', 'Layer a beat, bassline, and melody into one loop', 'Add sound effects on top of a narration at set moments', 'Blend two versions of a take to taste', 'Combine ambience with a spoken track for a podcast intro', 'Build a simple multitrack mixdown without installing software'],
      faq: [
        { question: 'Is Audio Mixer free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Are my audio files uploaded anywhere?', answer: 'No. All decoding, mixing, and rendering happen locally in your browser with the Web Audio API, so your files not uploaded to our servers.' },
        { question: 'What if my files have different sample rates?', answer: 'That\'s fine. The mixer resamples every track to the highest sample rate among them, so files recorded at different rates line up and play back at the correct speed.' },
        { question: 'How long can the mix be?', answer: 'The output length matches the track that finishes last, including its start offset. Very long or numerous tracks use more memory, so keep an eye on browser performance for large projects.' },
        { question: 'What format is the download?', answer: 'The mix is exported as a 16-bit PCM WAV file — a lossless, universally supported format you can import into any editor or convert further with the Audio Converter tool.' }
      ],
    },
  },
  {
    id: 'metronome',
    name: 'Metronome',
    slug: 'metronome',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'A precise browser metronome with adjustable tempo and time signature.',
    longDescription: 'Metronome is a precise, click-and-play practice tool for your browser. Set any tempo from 30 to 300 BPM, choose a time signature, accent the downbeat, and follow along with the visual beat indicator. It uses the Web Audio clock to schedule each tick ahead of time, so the timing stays rock-solid even when your tab is busy — and it needs no files, downloads, or sign-up.',
    keywords: ['metronome', 'tempo', 'bpm', 'beat', 'practice'],
    icon: 'Timer',
    acceptedFormats: [],
    maxFileSize: 0,
    seo: {
      title: 'Metronome - A precise browser metronome with adjustable tempo and time signature',
      metaDescription: 'Metronome is a precise, click-and-play practice tool for your browser. Set any tempo from 30 to 300 BPM, choose a time signature, accent the downbeat, a...',
      h1: 'Metronome - Browser-Based Tool',
      features: ['Set your tempo: Drag the tempo slider, type an exact BPM, or use the plus and minus buttons for fine adjustments. Anything from 30 to 300 beats per minute is supported.', 'Choose a time signature: Pick how many beats are in each bar — 2, 3, 4, 5, 6, 7, or 8. The beat dots update to match, so you can practise in 3/4, 6/8, or odd meters.', 'Accent the downbeat: Leave \'Accent the first beat\' on to hear a higher-pitched click on beat one, which makes it easy to feel the start of every bar. Turn it off for a steady, even pulse.', 'Press Start: Click Start to begin. The first click may need a tap because browsers only allow sound after a user action. The moving highlight shows exactly which beat is sounding.', 'Tap the tempo: Not sure of the BPM? Click Tap tempo in time with a song and the metronome averages your taps to match its speed. Adjust the volume to sit comfortably under your instrument.'],
      useCases: ['Practise an instrument at a steady, controlled tempo', 'Gradually speed up a passage by nudging the BPM higher', 'Rehearse in odd time signatures like 5/4 or 7/8', 'Find a song\'s tempo with tap tempo', 'Keep a band or vocal practice locked to the beat', 'Work on timing and rhythm without installing an app'],
      faq: [
        { question: 'Is the Metronome free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Does it send anything to a server?', answer: 'No. The metronome generates its clicks entirely in your browser with the Web Audio API. Nothing is recorded, and no data ever leaves your device.' },
        { question: 'Why do I have to click Start before I hear anything?', answer: 'Browsers block audio until you interact with the page. The metronome creates its audio engine the moment you press Start, which is why the first click follows your action.' },
        { question: 'How accurate is the timing?', answer: 'Ticks are scheduled ahead of time against the Web Audio clock rather than a plain timer, so the beat stays precise and doesn\'t drift even if the browser is briefly busy.' },
        { question: 'Can I use unusual time signatures?', answer: 'Yes. You can set 2 to 8 beats per bar, so meters like 3/4, 5/4, 6/8, and 7/8 are all easy to practise with a clear accent on beat one.' }
      ],
    },
  },
  {
    id: 'change-audio-volume',
    name: 'Change Volume',
    slug: 'change-audio-volume',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Normalize, boost, or reduce an audio track\'s loudness.',
    longDescription: 'Change Volume raises or lowers the loudness of an audio file and saves the adjusted version, all inside your browser. Drop in an MP3, WAV, M4A, or OGG file and move a single slider from 0% up to 400% of the original level. The gain is applied with the Web Audio API on your device, so your file is not uploaded to our servers.',
    keywords: ['audio', 'volume', 'gain', 'normalize', 'loud', 'quiet'],
    icon: 'Volume2',
    acceptedFormats: ['.mp3', '.wav', '.ogg', '.m4a'],
    maxFileSize: 50,
    seo: {
      title: 'Change Volume - Normalize, boost, or reduce an audio track\'s loudness',
      metaDescription: 'Change Volume raises or lowers the loudness of an audio file and saves the adjusted version, all inside your browser. Drop in an MP3, WAV, M4A, or OGG f...',
      h1: 'Change Volume - Browser-Based Tool',
      features: ['Add your audio: Drag a file onto the drop zone or click to browse. The tool decodes it and shows a playable preview alongside its name, size, and duration.', 'Set the volume: Drag the Volume slider between 0% and 400%. 100% keeps the original level, values below reduce it, and values above amplify it.', 'Watch for clipping: Boosting well above 100% can push loud peaks past the maximum and cause distortion. Nudge the level down if the result sounds harsh.', 'Apply and download: Click Apply & download to render the new level and save it. All processing happens locally, so nothing is uploaded.'],
      useCases: ['Boost a quiet recording that is hard to hear', 'Turn down a clip that is uncomfortably loud', 'Even out the level of a voice memo before sharing', 'Amplify a faint interview or lecture capture', 'Reduce a backing track so it sits under narration', 'Rescue audio recorded too far from the microphone'],
      faq: [
        { question: 'Is Change Volume free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Do you upload my audio to a server?', answer: 'No. The gain change is applied entirely in your browser with the Web Audio API, so the file not uploaded to our servers.' },
        { question: 'What format is the output?', answer: 'The adjusted audio is saved as a WAV file. WAV is uncompressed, so the download may be larger than a compressed source of the same length.' },
        { question: 'Why does the loud version sound distorted?', answer: 'Amplifying above 100% can push peaks beyond the maximum level, which clips and distorts them. Lower the percentage until the audio stays clean.' },
        { question: 'How high can I turn the volume up?', answer: 'The slider goes up to 400% — four times the original level. That much gain will clip most material, so use the highest settings only on very quiet audio.' }
      ],
    },
  },
  {
    id: 'audio-joiner',
    name: 'Audio Joiner',
    slug: 'audio-joiner',
    category: 'audio',
    categoryLabel: 'Audio Tools',
    description: 'Concatenate multiple audio files into one seamless track.',
    longDescription: 'Audio Joiner stitches two or more clips into a single continuous file, right in your browser. Add your files, drag them into the order you want, and download the combined result. Each clip is decoded and concatenated with the Web Audio API on your device, so nothing is ever uploaded.',
    keywords: ['audio', 'join', 'merge', 'concat', 'combine', 'playlist'],
    icon: 'ListPlus',
    acceptedFormats: ['.mp3', '.wav', '.ogg', '.m4a'],
    maxFileSize: 50,
    seo: {
      title: 'Audio Joiner - Concatenate multiple audio files into one seamless track',
      metaDescription: 'Audio Joiner stitches two or more clips into a single continuous file, right in your browser. Add your files, drag them into the order you want, and dow...',
      h1: 'Audio Joiner - Browser-Based Tool',
      features: ['Add your clips: Drag two or more audio files onto the drop zone, or click to browse. MP3, WAV, M4A, AAC, OGG, FLAC, and WebM are accepted, and you can keep adding more with the smaller drop zone below the list.', 'Set the order: Reorder the list by dragging the handle on each row, or use the up and down arrows. The numbered badges show the exact sequence the clips will play in.', 'Trim the lineup: Remove any clip you do not want with its X button. You need at least two clips in the list before joining.', 'Join and download: Click Join clips to concatenate them into one WAV, which downloads automatically. All the work happens locally, so nothing is uploaded.'],
      useCases: ['Combine several voice memos into one recording', 'Stitch podcast segments into a single episode file', 'Assemble music clips into one continuous mix', 'Merge chapters of an audiobook into one file', 'Chain sound effects into a single cue', 'Join interview parts recorded separately into one track'],
      faq: [
        { question: 'Is Audio Joiner free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Do you upload my audio to a server?', answer: 'No. Every clip is decoded and joined entirely in your browser with the Web Audio API, so your files not uploaded to our servers.' },
        { question: 'Do my clips need to be the same format?', answer: 'No — you can mix formats the browser can decode. However, all clips are joined at the first file\'s sample rate and are assumed to share it. If they use different sample rates, convert them to a common rate first, or the joined result may play at the wrong speed.' },
        { question: 'What format is the joined file?', answer: 'The combined audio is saved as a single WAV file. WAV is uncompressed, so the download may be larger than the compressed sources added together.' },
        { question: 'How many clips can I join at once?', answer: 'You need at least two, and there is no fixed upper limit. Because everything is processed on your device, more and longer clips simply use more memory.' }
      ],
    },
  },
  {
    id: 'gif-speed',
    name: 'Change GIF Speed',
    slug: 'gif-speed',
    category: 'video',
    categoryLabel: 'Video Tools',
    description: 'Speed up or slow down animated GIFs, from 0.25x to 4x.',
    longDescription: 'Change GIF Speed makes an animated GIF play faster or slower, anywhere from 0.25x to 4x, by decoding every frame and re-encoding a brand-new GIF. It composites frames correctly, honoring frame offsets and disposal, then rewrites the frame delays for your chosen speed. All of it happens in your browser, so your GIF is not uploaded to our servers, and you can see the new duration and file size before you download.',
    keywords: ['gif', 'speed', 'slow', 'fast', 'animation', 'frames'],
    icon: 'Gauge',
    acceptedFormats: ['.gif'],
    maxFileSize: 50,
    seo: {
      title: 'Change GIF Speed - Speed up or slow down animated GIFs, from 0.25x to 4x',
      metaDescription: 'Change GIF Speed makes an animated GIF play faster or slower, anywhere from 0.25x to 4x, by decoding every frame and re-encoding a brand-new GIF. It com...',
      h1: 'Change GIF Speed - Browser-Based Tool',
      features: ['Add your GIF: Drop an animated GIF onto the drop zone. The tool verifies the GIF signature, then decodes and composites each frame, showing decoding progress as it works.', 'Review the original: See the source GIF alongside its size, dimensions, frame count, and total duration, so you know exactly what you are working with.', 'Set the playback speed: Drag the speed slider or tap a preset chip (0.5x, 1x, 1.5x, 2x, 3x). Above 1x speeds it up and below 1x slows it down. The projected new duration updates live.', 'Render the new GIF: Click Render GIF to re-encode all frames with adjusted delays, with a progress bar as it quantizes and writes each frame.', 'Download the result: Preview the re-timed GIF, check its new file size, and download it — named after your original with the speed appended, like clip-2x.gif.'],
      useCases: ['Speed up a slow screen-recording GIF so it gets to the point faster', 'Slow down a fast reaction GIF so the detail is easier to see', 'Tune the pace of a looping animation for a README or docs page', 'Make a tutorial GIF play at a comfortable, followable speed', 'Shorten a long GIF\'s runtime by speeding it up', 'Create a slow-motion version of a quick clip'],
      faq: [
        { question: 'Is Change GIF Speed free?', answer: 'Yes. Every tool is free — no account or sign-up required.' },
        { question: 'Is my GIF uploaded to a server?', answer: 'No. The GIF is decoded and re-encoded entirely in your browser, so it not uploaded to our servers.' },
        { question: 'How does changing the speed actually work?', answer: 'The tool decodes every frame and re-encodes a new GIF, dividing each frame\'s delay by your speed factor. Faster speed means shorter delays; slower means longer ones. The frames themselves are unchanged — only their timing is rewritten.' },
        { question: 'Why can\'t my GIF go as fast as I set it?', answer: 'Browsers clamp GIF frame delays to a minimum of about 20 ms. If speeding up would push frames below that, they hit the floor, and the tool tells you how many frames were clamped so playback may be a little slower than the slider suggests.' },
        { question: 'Will the re-encoded GIF look identical?', answer: 'Each frame is re-quantized to a 256-color palette during encoding, so there can be a very slight color shift, but for typical GIFs the result looks the same. Only the playback timing changes.' }
      ],
    },
  }
// END GENERATED MIGRATED TOOLS
];

// ============================================
// Helper Functions
// ============================================

export function getToolBySlug(slug: string): Tool | undefined {
  return toolsConfig.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: ToolCategoryId): Tool[] {
  return toolsConfig.filter((tool) => tool.category === category);
}

export function getAllCategories(): ToolCategory[] {
  return toolCategories;
}

export function getCategoryById(id: ToolCategoryId): ToolCategory | undefined {
  return toolCategories.find((cat) => cat.id === id);
}

export function getCategoryLabel(categoryId: ToolCategoryId): string {
  return toolCategories.find((cat) => cat.id === categoryId)?.label || categoryId;
}

export function getToolsGroupedByCategory(): Map<ToolCategoryId, Tool[]> {
  const grouped = new Map<ToolCategoryId, Tool[]>();

  for (const tool of toolsConfig) {
    const existing = grouped.get(tool.category) || [];
    grouped.set(tool.category, [...existing, tool]);
  }

  return grouped;
}

export function getAllTools(): Tool[] {
  return toolsConfig;
}
