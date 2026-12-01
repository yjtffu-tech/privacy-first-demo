/**
 * Build the spreadsheet fixture used by the excel-to-csv E2E case.
 * Deterministic content only: two sheets, quoting edge cases, CJK text,
 * a real date cell and a number. Run:
 *   node scripts/e2e/make-xlsx-fixture.mjs <fixtures-dir>
 */
import fs from 'node:fs'
import path from 'node:path'
import * as XLSX from 'xlsx'

const out = process.argv[2]
if (!out) throw new Error('usage: node scripts/e2e/make-xlsx-fixture.mjs <fixtures-dir>')
fs.mkdirSync(out, { recursive: true })

const products = [
  ['SKU', 'Name', 'Price', 'Stock', 'Updated'],
  ['A-1', 'Kettle, steel', 59.9, 12, new Date(Date.UTC(2026, 10, 30))],
  ['A-2', 'Teapot "clay"', 199, 3, new Date(Date.UTC(2026, 10, 29))],
  ['A-3', '普洱饼 357g', 268, 0, new Date(Date.UTC(2026, 10, 28))],
]

const notes = [
  ['Note'],
  ['Header row only in the first sheet'],
]

const wb = XLSX.utils.book_new()
const wsProducts = XLSX.utils.aoa_to_sheet(products, { cellDates: true })
wsProducts['!cols'] = [{ wch: 8 }, { wch: 20 }, { wch: 8 }, { wch: 8 }, { wch: 12 }]
for (const address of ['E2', 'E3', 'E4']) {
  wsProducts[address].z = 'yyyy-mm-dd'
}
XLSX.utils.book_append_sheet(wb, wsProducts, 'Products')
XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(notes), 'Notes')

const target = path.join(out, 'product-list.xlsx')
// The ESM build has no fs wired up; serialise to a buffer and write it here.
fs.writeFileSync(target, XLSX.write(wb, { bookType: 'xlsx', type: 'buffer', cellDates: true }))

// Print the CSV the browser tool is expected to produce, so the E2E assertions
// are written from observed output rather than a guess.
const roundTrip = XLSX.read(fs.readFileSync(target), { type: 'buffer' })
process.stdout.write(`wrote ${target}\n`)
process.stdout.write('--- Products ---\n')
process.stdout.write(XLSX.utils.sheet_to_csv(roundTrip.Sheets.Products, { FS: ',', blankrows: false }))
process.stdout.write('--- Notes ---\n')
process.stdout.write(XLSX.utils.sheet_to_csv(roundTrip.Sheets.Notes, { FS: ',', blankrows: false }))
