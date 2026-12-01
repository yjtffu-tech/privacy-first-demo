/**
 * Build the .docx fixture used by the word-to-html E2E case, plus a Markdown
 * fixture for markdown-to-html. The docx is assembled by hand with jszip so the
 * repository needs no document-writing library: heading style, bold/italic runs,
 * an external hyperlink, a bullet list, a numbered list and a header row table.
 * Run: node scripts/e2e/make-docx-fixture.mjs <fixtures-dir>
 */
import fs from 'node:fs'
import path from 'node:path'
import JSZip from 'jszip'

const out = process.argv[2]
if (!out) throw new Error('usage: node scripts/e2e/make-docx-fixture.mjs <fixtures-dir>')
fs.mkdirSync(out, { recursive: true })

const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
</Types>`

const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`

const documentRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="https://example.com/suppliers" TargetMode="External"/>
</Relationships>`

const numbering = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="${W}">
<w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/></w:lvl></w:abstractNum>
<w:abstractNum w:abstractNumId="1"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/></w:lvl></w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
<w:num w:numId="2"><w:abstractNumId w:val="1"/></w:num>
</w:numbering>`

const heading = (text) =>
  `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>${text}</w:t></w:r></w:p>`
const para = (inner) => `<w:p>${inner}</w:p>`
const run = (text, props = '') => `<w:r>${props ? `<w:rPr>${props}</w:rPr>` : ''}<w:t xml:space="preserve">${text}</w:t></w:r>`
const bullet = (numId, text) =>
  `<w:p><w:pPr><w:numPr><w:ilvl w:val="0"/><w:numId w:val="${numId}"/></w:numPr></w:pPr>${run(text)}</w:p>`
const cell = (text) => `<w:tc><w:p>${run(text)}</w:p></w:tc>`

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="${W}" xmlns:r="${R}"><w:body>
${heading('Supplier brief')}
${para(`${run('Bold lead-in', '<w:b/>')}${run(' then plain text with ')}${run('italics', '<w:i/>')}${run('.')}`)}
${para(`<w:hyperlink r:id="rId5">${run('Supplier portal')}</w:hyperlink>`)}
${bullet(1, 'First bullet')}
${bullet(1, 'Second bullet')}
${bullet(2, 'Step one')}
${bullet(2, 'Step two')}
<w:tbl><w:tblPr/>
<w:tr><w:trPr><w:tblHeader/></w:trPr>${cell('SKU')}${cell('Qty')}</w:tr>
<w:tr>${cell('A-1')}${cell('12')}</w:tr>
<w:tr>${cell('A-2')}${cell('3')}</w:tr>
</w:tbl>
${heading('Second section')}
${para(run('Closing paragraph.'))}
</w:body></w:document>`

const zip = new JSZip()
zip.file('[Content_Types].xml', contentTypes)
zip.file('_rels/.rels', rootRels)
zip.file('word/document.xml', documentXml)
zip.file('word/_rels/document.xml.rels', documentRels)
zip.file('word/numbering.xml', numbering)
const buffer = await zip.generateAsync({ type: 'nodebuffer' })
const docxPath = path.join(out, 'supplier-brief.docx')
fs.writeFileSync(docxPath, buffer)

const markdown = `# Field notes

Pasted **Markdown** with a table, a task list and a link to [the portal](https://example.com/suppliers).

| Item | Owner |
| --- | --- |
| Pricing page | Lin |
| Import | Wei |

- [x] Table renders
- [ ] Task list renders

\`\`\`js
console.log("fenced code")
\`\`\`
`
const mdPath = path.join(out, 'sample.md')
fs.writeFileSync(mdPath, markdown, 'utf8')

console.log(`wrote ${docxPath} (${buffer.length} B)`)
console.log(`wrote ${mdPath} (${markdown.length} chars)`)
