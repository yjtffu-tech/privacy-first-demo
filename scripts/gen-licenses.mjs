/**
 * Writes public/dependency-licenses.json from the installed production tree.
 *
 * This replaced license-checker, whose chain (read-installed → read-package-json
 * → glob@7) could not move to a maintained glob: glob 10 dropped the callback
 * API that read-package-json calls. Walking the tree directly drops four dead
 * packages, including the last copy of glob 7, and needs no network.
 *
 * Runtime dependencies only, because those are what the site ships.
 *
 * Run: node scripts/gen-licenses.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const root = path.resolve(import.meta.dirname, '..')
const outFile = path.join(root, 'public/dependency-licenses.json')

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return null
  }
}

const licenseOf = (pkg) => {
  if (typeof pkg.license === 'string') return pkg.license
  if (pkg.license && typeof pkg.license.type === 'string') return pkg.license.type
  if (Array.isArray(pkg.licenses)) {
    return pkg.licenses
      .map((entry) => (typeof entry === 'string' ? entry : entry?.type))
      .filter(Boolean)
      .join(', ')
  }
  return 'UNKNOWN'
}

const repositoryOf = (pkg) => {
  const repo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url
  if (!repo) return undefined
  return repo.replace(/^git\+/, '').replace(/\.git$/, '')
}

const publisherOf = (pkg) => {
  if (typeof pkg.author === 'string') return pkg.author.replace(/\s*<.*$/, '').trim()
  return pkg.author?.name
}

// Resolve a dependency from the directory of the package that asked for it, so
// nested versions land on the copy that is actually installed for it.
const resolvePackageJson = (fromDir, name) => {
  const require = createRequire(path.join(fromDir, 'package.json'))
  try {
    return require.resolve(`${name}/package.json`)
  } catch {
    const direct = path.join(fromDir, 'node_modules', name, 'package.json')
    return fs.existsSync(direct) ? direct : null
  }
}

const rootPkg = readJson(path.join(root, 'package.json')) ?? {}
const entries = {}
const queue = Object.keys(rootPkg.dependencies ?? {}).map((name) => ({ name, fromDir: root }))
const visiting = new Set()

while (queue.length > 0) {
  const { name, fromDir } = queue.shift()
  const pkgJsonPath = resolvePackageJson(fromDir, name)
  if (!pkgJsonPath) continue
  const pkg = readJson(pkgJsonPath)
  if (!pkg?.name || !pkg.version) continue

  const key = `${pkg.name}@${pkg.version}`
  if (visiting.has(key)) continue
  visiting.add(key)

  entries[key] = {
    licenses: licenseOf(pkg),
    repository: repositoryOf(pkg),
    publisher: publisherOf(pkg),
  }

  const dir = path.dirname(pkgJsonPath)
  for (const dep of Object.keys(pkg.dependencies ?? {})) {
    queue.push({ name: dep, fromDir: dir })
  }
}

const sorted = Object.fromEntries(Object.keys(entries).sort().map((key) => [key, entries[key]]))
fs.mkdirSync(path.dirname(outFile), { recursive: true })
fs.writeFileSync(outFile, JSON.stringify(sorted, null, 2), 'utf8')
console.log(`licenses: ${Object.keys(sorted).length} production dependencies -> public/dependency-licenses.json`)
