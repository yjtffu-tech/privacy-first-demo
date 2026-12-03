// Server-rendered category directory. The homepage tool grid is a client
// component that only mounts the first slice of results, so the prerendered
// HTML used to contain ~26 internal links. This block ships every category and
// its indexable tools in the initial HTML, giving crawlers a real path into the
// catalogue and giving readers a shortcut that does not depend on JavaScript.
import Link from 'next/link'
import {
  Image,
  FileText,
  Type,
  Calendar,
  FileJson,
  ShieldCheck,
  Globe,
  Music,
  Video,
  Wrench,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { toolCategories, toolsConfig } from '@/lib/tools-config'
import { isIndexableTool } from '@/lib/launch-layer'

const iconMap: Record<string, LucideIcon> = {
  Image,
  FileText,
  Type,
  Calendar,
  FileJson,
  ShieldLock: ShieldCheck,
  Globe,
  Music,
  Video,
}

const TOOLS_PER_CARD = 4

export function CategoryDirectory() {
  const sections = toolCategories.map((category) => {
    const tools = toolsConfig.filter((tool) => tool.category === category.id)
    // Indexable tools first: a link to a page we ask crawlers to ignore is a
    // dead end, so it only appears when the category has too few live ones.
    const ordered = [
      ...tools.filter((tool) => isIndexableTool(tool.slug)),
      ...tools.filter((tool) => !isIndexableTool(tool.slug)),
    ]

    return {
      category,
      total: tools.length,
      featured: ordered.slice(0, TOOLS_PER_CARD),
      Icon: iconMap[category.icon] ?? Wrench,
    }
  })

  return (
    <section aria-labelledby="browse-by-category" className="border-b bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="browse-by-category" className="text-xl font-bold tracking-tight sm:text-2xl">
              Browse by category
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {toolsConfig.length} utilities across {toolCategories.length} groups, all running in your browser.
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            See the full catalogue
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map(({ category, total, featured, Icon }) => (
            <li key={category.id} className="rounded-xl border bg-card p-4">
              <Link
                href={`/tools/${category.id}`}
                className="flex items-center gap-2 font-semibold hover:text-primary"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{category.label}</span>
                <span className="ml-auto text-xs font-normal text-muted-foreground">{total}</span>
              </Link>
              <ul className="mt-3 space-y-1.5">
                {featured.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.category}/${tool.slug}`}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
