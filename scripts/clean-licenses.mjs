/** Strip local filesystem paths from generated dependency license data. */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const file = path.join(root, 'public/dependency-licenses.json')
const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
const cleaned = {}
for (const [name, entry] of Object.entries(raw)) {
  const { path: _p, licenseFile: _lf, ...rest } = entry
  cleaned[name] = rest
}
fs.writeFileSync(file, JSON.stringify(cleaned, null, 2), 'utf8')
console.log(`cleaned ${Object.keys(cleaned).length} dependency license entries`)
