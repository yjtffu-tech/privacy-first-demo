/**
 * Category metadata, kept apart from the tool registry so client components can
 * import the nine labels without pulling in 119 tools' SEO copy. `tools-config`
 * re-exports everything here, so server-side imports keep working unchanged.
 */

export type ToolCategoryId = 'image' | 'pdf' | 'text' | 'date' | 'video' | 'audio' | 'json' | 'crypto' | 'web';

export interface ToolCategory {
  id: ToolCategoryId;
  label: string;
  description: string;
  icon: string;
  color: string;
}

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
    label: 'Document Tools',
    description: 'PDF, Word, Excel and Markdown files, handled in the browser',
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

export function getAllCategories(): ToolCategory[] {
  return toolCategories;
}

export function getCategoryById(id: ToolCategoryId): ToolCategory | undefined {
  return toolCategories.find((category) => category.id === id);
}

export function getCategoryLabel(categoryId: ToolCategoryId): string {
  return getCategoryById(categoryId)?.label ?? categoryId;
}
