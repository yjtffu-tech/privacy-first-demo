/**
 * Client-safe view of the tool registry.
 *
 * `tools-config` stays server-only: it carries the full SEO copy for 119 tools.
 * Client components import from here instead, which is why the homepage and
 * catalogue bundles no longer include long descriptions, FAQs or HowTo steps.
 * `scripts/gen-tool-index.mjs` regenerates the data file at build time, so this
 * module never drifts from the registry.
 */
import { toolIndex, type ToolSummary } from './tool-index.generated';
import type { ToolCategoryId } from './tool-categories';

export { toolIndex };
export type { ToolSummary };

export function getToolSummary(slug: string): ToolSummary | undefined {
  return toolIndex.find((tool) => tool.slug === slug);
}

export function getToolSummariesByCategory(category: ToolCategoryId): ToolSummary[] {
  return toolIndex.filter((tool) => tool.category === category);
}

export function countToolsByCategory(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const tool of toolIndex) {
    counts[tool.category] = (counts[tool.category] ?? 0) + 1;
  }
  return counts;
}
