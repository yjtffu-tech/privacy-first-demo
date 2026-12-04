/**
 * Locates the prerendered HTML that `next build` produced.
 *
 * Locally it lives in `<distDir>/server/app`. On Vercel the platform packages the
 * build into the Build Output API layout while the build is still running, and the
 * prerendered files end up under `.vercel/output/static`. The page-weight and
 * noindex gates therefore have to look in more than one place, otherwise the
 * production build fails with "no built HTML found" while the very same build
 * passes on a desktop.
 */
import fs from 'node:fs'
import path from 'node:path'

// On Vercel the Build Output API stores prerendered pages as
// `<route>.prerender-fallback.html` inside `.next/output/functions`, so the
// extension check must accept those files too.
const RENDERED_EXT = /(\.html$|\.prerender-fallback\.html$|\.body$|\.meta$|\.rsc$|\.xml$)/

/**
 * @param {string} root repository root
 * @param {string} distDir value of NEXT_DIST_DIR, usually '.next'
 * @returns {{ name: string, dir: string, files: string[] }[]} every candidate root that holds files
 */
export function findRenderedRoots(root, distDir) {
  const candidates = [
    { name: 'dist-app', dir: path.join(root, distDir, 'server', 'app') },
    { name: 'dist-pages', dir: path.join(root, distDir, 'server', 'pages') },
    // Vercel's Build Output API copies prerendered pages here while `next build`
    // is still running. Depending on the platform version the same tree appears
    // under either `.next/output/static` or `.vercel/output/static`.
    { name: 'dist-output-static', dir: path.join(root, distDir, 'output', 'static') },
    { name: 'dist-output-functions', dir: path.join(root, distDir, 'output', 'functions') },
    { name: 'vercel-static', dir: path.join(root, '.vercel', 'output', 'static') },
  ]

  const results = []
  for (const candidate of candidates) {
    const files = collect(candidate.dir)
    if (files.length > 0) results.push({ ...candidate, files })
  }
  return results
}

function collect(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      // Client assets never contain pages; skipping them keeps the walk cheap.
      if (entry.name === '_next' || entry.name === 'node_modules') continue
      collect(full, out)
    } else if (RENDERED_EXT.test(entry.name)) {
      out.push(full)
    }
  }
  return out
}

/**
 * Pick the candidate with the most HTML pages. Several roots can co-exist on
 * Vercel: `dist-pages` holds only 404/500 while the real prerendered pages are
 * repackaged into `.vercel/output/static`. Taking the first non-empty root lets
 * a 2-page artefact satisfy every gate silently.
 *
 * @returns {{ name: string, dir: string, files: string[], htmlCount: number } | null}
 */
/** Count actual HTML pages, including Vercel's `.prerender-fallback.html` naming. */
export function countHtml(files) {
  return files.filter((file) => /\.html$/.test(file)).length
}

export function pickPrimaryRenderedRoot(root, distDir) {
  const roots = findRenderedRoots(root, distDir)
  let best = null
  for (const candidate of roots) {
    const htmlCount = countHtml(candidate.files)
    if (!best || htmlCount > best.htmlCount) best = { ...candidate, htmlCount }
  }
  return best
}

/** Human-readable state of the build output, printed only when nothing is found. */
export function describeBuildOutput(root, distDir) {
  const lines = [`build output not found (root=${root}, distDir=${distDir})`]
  const probe = (label, dir) => {
    const exists = fs.existsSync(dir)
    lines.push(`  ${label} ${dir} exists=${exists}`)
    if (!exists) return
    const entries = fs.readdirSync(dir, { withFileTypes: true }).slice(0, 12)
    lines.push(`    ${entries.map((e) => (e.isDirectory() ? `${e.name}/` : e.name)).join(' ')}`)
  }
  probe('dist', path.join(root, distDir))
  probe('dist/server', path.join(root, distDir, 'server'))
  probe('dist/server/app', path.join(root, distDir, 'server', 'app'))
  probe('dist/output', path.join(root, distDir, 'output'))
  probe('dist/output/static', path.join(root, distDir, 'output', 'static'))
  probe('dist/output/functions', path.join(root, distDir, 'output', 'functions'))
  probe('vercel', path.join(root, '.vercel', 'output'))
  probe('vercel/static', path.join(root, '.vercel', 'output', 'static'))
  for (const candidate of findRenderedRoots(root, distDir)) {
    lines.push(`  ${candidate.name} files=${candidate.files.length} html=${countHtml(candidate.files)}`)
  }
  return lines.join('\n')
}
