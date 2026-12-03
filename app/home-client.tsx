'use client';

import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toolCategories } from '@/lib/tool-categories';
import { toolIndex, type ToolSummary } from '@/lib/tool-index';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Shield,
  Zap,
  Globe,
  Lock,
  ArrowRight,
  Image,
  FileText,
  Type,
  Video,
  Music,
  ChevronDown,
  X,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

// ============================================
// Types
// ============================================

interface FilterState {
  search: string;
  category: string | null;
  inputFormat: string | null;
  outputFormat: string | null;
}

// ============================================
// Constants
// ============================================

const formatMetadata: Record<string, { label: string; icon?: string; color?: string }> = {
  jpg: { label: 'JPG/JPEG', icon: '📷', color: 'bg-amber-500' },
  png: { label: 'PNG', icon: '🖼️', color: 'bg-blue-500' },
  webp: { label: 'WebP', icon: '🌐', color: 'bg-green-500' },
  gif: { label: 'GIF', icon: '🎬' },
  bmp: { label: 'BMP', icon: '🗂️' },
  svg: { label: 'SVG', icon: '✏️' },
  ico: { label: 'ICO', icon: '⭐' },
  pdf: { label: 'PDF', icon: '📄', color: 'bg-red-500' },
};

function normalizeFormat(fmt: string): string {
  const f = fmt.replace(/^\./, '').toLowerCase();
  if (f === 'jpeg') return 'jpg';
  return f;
}

// Derive unique formats from tools config
const availableInputFormats = Array.from(new Set(
  toolIndex.flatMap(t => t.acceptedFormats.map(normalizeFormat))
)).sort();

const availableOutputFormats = Array.from(new Set(
  toolIndex.map(t => {
    const parts = t.slug.split('-to-');
    return parts.length > 1 ? normalizeFormat(parts[1]) : null;
  }).filter(Boolean) as string[]
)).sort();

const features = [
  {
    icon: Shield,
    title: 'The file stays put.',
    description: 'Selecting a document or picture puts it in page memory. There is no step that hands the original to a remote converter.',
  },
  {
    icon: Zap,
    title: 'Heavy work moves aside.',
    description: 'Where a job would block the page, it is passed to a background worker so the controls keep responding.',
  },
  {
    icon: Globe,
    title: 'Nothing to install.',
    description: 'Open the address, use the utility, save the output. There is no desktop package or browser extension to manage.',
  },
  {
    icon: Lock,
    title: 'No sign-up gate.',
    description: 'No account screen stands between you and the first file. The tools are open the moment the page loads.',
  },
];

// ============================================
// Helper Functions
// ============================================

function getInputFormatFromTool(tool: ToolSummary): string | null {
  if (tool.acceptedFormats.length === 0) return null;
  return normalizeFormat(tool.acceptedFormats[0]);
}

function getOutputFormatFromTool(tool: ToolSummary): string | null {
  const parts = tool.slug.split('-to-');
  return parts.length > 1 ? normalizeFormat(parts[1]) : null;
}

function getCategoryIcon(category: string) {
  switch (category) {
    case 'image': return Image;
    case 'pdf': return FileText;
    case 'text': return Type;
    case 'video': return Video;
    case 'audio': return Music;
    case 'date': return Clock;
    case 'json': return FileText;
    case 'crypto': return Lock;
    case 'web': return Globe;
    default: return Zap;
  }
}

// ============================================
// Components
// ============================================

function FilterSection({
  filters,
  onFilterChange,
  onClearFilters,
  activeFiltersCount,
}: {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string | null) => void;
  onClearFilters: () => void;
  activeFiltersCount: number;
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <section id="tools" className="border-b bg-muted/30 scroll-mt-4">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Try 'jpg to png' or 'word counter'"
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              className="h-12 pl-12 text-base"
            />
            {filters.search && (
              <button
                onClick={() => onFilterChange('search', '')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Quick Filters - Categories */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filters.category === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange('category', null)}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              Everything
              <Badge variant="secondary" className="ml-1 text-xs">{toolIndex.length}</Badge>
            </Button>
            {toolCategories.map((category) => {
              const Icon = getCategoryIcon(category.id);
              const count = toolIndex.filter(t => t.category === category.id).length;
              return (
                <Button
                  key={category.id}
                  variant={filters.category === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => onFilterChange('category', category.id)}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {category.label}
                  <Badge variant="secondary" className="ml-1 text-xs">{count}</Badge>
                </Button>
              );
            })}
          </div>

          {/* Advanced Filters Toggle */}
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            Advanced Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">{activeFiltersCount} active</Badge>
            )}
          </button>

          {/* Advanced Filters */}
          {showAdvanced && (
            <div className="grid gap-6 md:grid-cols-2 p-6 rounded-xl bg-background border">
              {/* Input Format */}
              <div>
                <label className="block text-sm font-medium mb-3">I have this format</label>
                <div className="flex flex-wrap gap-2">
                  {availableInputFormats.map((formatId) => {
                    const meta = formatMetadata[formatId] || { label: formatId.toUpperCase(), icon: '📁' };
                    return (
                      <Button
                        key={formatId}
                        variant={filters.inputFormat === formatId ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onFilterChange('inputFormat', filters.inputFormat === formatId ? null : formatId)}
                        className="gap-1"
                      >
                        <span>{meta.icon}</span>
                        {meta.label}
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Output Format */}
              <div>
                <label className="block text-sm font-medium mb-3">I want this format</label>
                <div className="flex flex-wrap gap-2">
                  {availableOutputFormats.map((formatId) => {
                    const meta = formatMetadata[formatId] || { label: formatId.toUpperCase(), color: 'bg-slate-500' };
                    return (
                      <Button
                        key={formatId}
                        variant={filters.outputFormat === formatId ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onFilterChange('outputFormat', filters.outputFormat === formatId ? null : formatId)}
                        className="gap-2"
                      >
                        <span className={`w-3 h-3 rounded-full ${meta.color || 'bg-slate-500'}`}></span>
                        {meta.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Clear Filters */}
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onClearFilters} className="gap-2">
              <X className="h-4 w-4" />
              Drop all filters
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function ToolCard({ tool }: { tool: ToolSummary }) {
  const inputFormat = getInputFormatFromTool(tool);
  const outputFormat = getOutputFormatFromTool(tool);
  const isConverter = Boolean(inputFormat && outputFormat);
  const CategoryIcon = getCategoryIcon(tool.category);

  return (
    <Link href={`/tools/${tool.category}/${tool.slug}`} className="group block h-full">
      <Card className="h-full transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-500/50 hover:-translate-y-1">
        <div className="flex h-full flex-col p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              {isConverter ? (
                <div className="flex items-center gap-1 text-xs">
                  <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 font-mono font-medium">
                    {inputFormat?.toUpperCase()}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="px-2 py-1 rounded bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 font-mono font-medium">
                    {outputFormat?.toUpperCase()}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-xs font-medium text-muted-foreground">
                  <CategoryIcon className="h-3.5 w-3.5 text-primary" />
                  <span>{tool.acceptedFormats[0]?.toUpperCase() || tool.categoryLabel}</span>
                </div>
              )}
            </div>
            <Badge variant="outline" className="text-xs">
              {tool.categoryLabel.replace(' Tools', '')}
            </Badge>
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            {tool.name}
          </h3>

          {/* Description */}
          <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {tool.description}
          </p>

          {/* Features Preview */}
          <div className="mt-4 flex flex-wrap gap-1">
            {tool.highlights.map((feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground"
              >
                <CheckCircle2 className="h-3 w-3 text-green-500 flex-shrink-0" />
                <span className="line-clamp-1">{feature}</span>
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Handled in your browser</span>
            <span className="flex items-center gap-1 font-medium text-purple-600 dark:text-purple-400 group-hover:gap-2 transition-all">
              Open this utility
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

const PAGE_SIZE = 24;

function ToolsGrid({ tools }: { tools: ToolSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Reset to the first page whenever filters change.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [tools]);

  // Reveal the next batch when the sentinel enters the viewport.
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || visibleCount >= tools.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, tools.length));
        }
      },
      { rootMargin: '320px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visibleCount, tools.length]);

  if (tools.length === 0) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Search className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">Nothing matched that combination</h3>
        <p className="mt-2 text-muted-foreground">
          Loosen a filter and look again.
        </p>
      </div>
    );
  }

  const visibleTools = tools.slice(0, visibleCount);
  const hasMore = visibleCount < tools.length;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      {/* Full link set ships in the HTML so crawlers and no-JS users still see every tool. */}
      <noscript>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <li key={tool.id}>
              <Link href={`/tools/${tool.category}/${tool.slug}`} className="underline">
                {tool.name}
              </Link>
            </li>
          ))}
        </ul>
      </noscript>

      {hasMore ? (
        <div ref={sentinelRef} className="py-10 text-center text-sm text-muted-foreground" aria-live="polite">
          Loading more tools… ({visibleCount} of {tools.length})
        </div>
      ) : (
        <div className="py-10 text-center text-sm text-muted-foreground">
          All {tools.length} tools loaded
        </div>
      )}
    </>
  );
}

function FeaturesSection() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">The thinking behind the collection</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Four choices shape every utility here.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 dark:bg-purple-900/30">
                <feature.icon className="h-7 w-7 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: 'Does using a tool cost anything?',
      answer: 'No. The site structured data records a price of zero, and the page metadata describes no paid level or usage cap. You can open a utility without entering payment details.',
    },
    {
      question: 'Where does my file go?',
      answer: 'It stays on your device. The page reads the file into browser memory and hands back a download. In a production audit covering 31 paths and 1,852 requests there were no request bodies and no state-changing calls; a separate probe confirmed the listener would have caught an upload attempt.',
    },
    {
      question: 'Do I need an account?',
      answer: 'No. There is no sign-in route, and the home page lists "No sign-up gate" among its stated features. You can start with a file as soon as the page loads.',
    },
    {
      question: 'What does "processed in the browser" actually mean?',
      answer: 'It means the decode, edit and export steps run in code the page downloaded into your tab. Some paths pass heavy work to a background Web Worker, and image work uses browser drawing APIs. The original file is not posted to a conversion endpoint.',
    },
    {
      question: 'Can I use the tools offline?',
      answer: 'The page and its scripts need a connection the first time. After that, the file work itself does not depend on sending anything to a server, but whether a loaded page keeps working with the network off depends on your browser cache and the tool you opened. No service worker is registered here, so offline use is not guaranteed.',
    },
    {
      question: 'Which browsers are supported?',
      answer: 'The utilities rely on standard web APIs rather than a plug-in, so a current browser with those APIs should be able to run them. We did not run a vendor-by-vendor compatibility matrix in this round, so specific versions are not promised here.',
    },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Questions worth asking first</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Short answers on price, files, accounts, local processing, connectivity and browser support.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((faq) => (
            <Card key={faq.question} className="p-6">
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{faq.answer}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}



// ============================================
// Main Component
// ============================================

export function HomeClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Initialize filters from URL
  const [filters, setFilters] = useState<FilterState>({
    search: searchParams.get('q') || '',
    category: searchParams.get('category') || null,
    inputFormat: searchParams.get('from') || null,
    outputFormat: searchParams.get('to') || null,
  });

  // Update URL when filters change
  const updateURL = useCallback((newFilters: FilterState) => {
    const params = new URLSearchParams();
    if (newFilters.search) params.set('q', newFilters.search);
    if (newFilters.category) params.set('category', newFilters.category);
    if (newFilters.inputFormat) params.set('from', newFilters.inputFormat);
    if (newFilters.outputFormat) params.set('to', newFilters.outputFormat);

    const queryString = params.toString();
    router.replace(queryString ? `?${queryString}` : '/', { scroll: false });
  }, [router]);

  // Handle filter changes
  const handleFilterChange = useCallback((key: keyof FilterState, value: string | null) => {
    const newFilters = { ...filters, [key]: value || null };
    setFilters(newFilters);
    updateURL(newFilters);
  }, [filters, updateURL]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    const newFilters: FilterState = {
      search: '',
      category: null,
      inputFormat: null,
      outputFormat: null,
    };
    setFilters(newFilters);
    router.replace('/', { scroll: false });
  }, [router]);

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.inputFormat) count++;
    if (filters.outputFormat) count++;
    return count;
  }, [filters]);

  // Filter tools based on current filters
  const filteredTools = useMemo(() => {
    const hasActiveFilter = filters.search || filters.category || filters.inputFormat || filters.outputFormat;

    if (!hasActiveFilter) {
      return toolIndex;
    }

    return toolIndex.filter((tool) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          tool.name.toLowerCase().includes(searchLower) ||
          tool.description.toLowerCase().includes(searchLower) ||
          tool.slug.toLowerCase().includes(searchLower) ||
          tool.keywords.some((kw) => kw.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category && tool.category !== filters.category) {
        return false;
      }

      // Input format filter
      if (filters.inputFormat) {
        const toolFormats = tool.acceptedFormats.map(normalizeFormat);
        if (!toolFormats.includes(filters.inputFormat)) return false;
      }

      // Output format filter
      if (filters.outputFormat) {
        const toolOutputFormat = getOutputFormatFromTool(tool);
        if (toolOutputFormat !== filters.outputFormat) return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-background">
      {/* Filter Section */}
      <FilterSection
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
        activeFiltersCount={activeFiltersCount}
      />

      {/* Tools Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Results Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {filters.search || filters.category || filters.inputFormat || filters.outputFormat
                  ? 'Matching tools'
                  : 'Everything'}
              </h2>
              <p className="mt-1 text-muted-foreground">
                {filteredTools.length} of {toolIndex.length} utilities found
              </p>
            </div>
          </div>

          <ToolsGrid tools={filteredTools} />
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* FAQ Section */}
      <FAQSection />


    </div>
  );
}
