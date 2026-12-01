/**
 * Playwright E2E driver for the first-launch tool set.
 * Invoked through browser_run_code_unsafe with `filename`.
 * Downloads are saved under the workspace e2e-output directory for programmatic validation.
 */
async (page) => {
  // Paths come from the environment so the driver stays machine-independent.
  // E2E_BASE_URL       target site, e.g. http://localhost:3100 or a preview URL
  // E2E_FIXTURES_DIR   directory holding generated sample files
  // E2E_OUTPUT_DIR     directory where downloads are written
  const env = (typeof process !== 'undefined' && process.env) || {}
  const withSlash = (p) => (p.endsWith('/') ? p : p + '/')
  const BASE = (env.E2E_BASE_URL || 'http://localhost:3100').replace(/\/$/, '')
  const FIX = withSlash(env.E2E_FIXTURES_DIR || './e2e-fixtures')
  const OUT = withSlash(env.E2E_OUTPUT_DIR || './e2e-output')
  const results = []
  const errors = []
  const onlyRaw = (env.E2E_ONLY || '').trim()
  const ONLY = onlyRaw ? onlyRaw.split(',').map((s) => s.trim()).filter(Boolean) : null
  // Optional hooks let an outer runner attribute network traffic to a single case.
  const hooks = (typeof globalThis !== 'undefined' && globalThis.__E2E_HOOKS) || {}
  page.on('pageerror', (e) => errors.push(String(e.message || e)))

  const open = async (path) => {
    // Wait on the app's own hydration signal (the gate unmounts) instead of a
    // network heuristic: networkidle says nothing about React having attached
    // its change handlers.
    await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
    await page.waitForFunction(() => !document.querySelector('[data-hydration-gate]'), null, { timeout: 25000 })
    await page.locator('input[type=file]:visible, button:visible, textarea:visible').first().waitFor({ timeout: 20000 })
    await page.waitForTimeout(200)
  }
  const upload = async (file, nth = 0) => {
    await page.locator('input[type=file]').nth(nth).setInputFiles(FIX + file)
  }
  const click = async (label) => {
    await page.getByRole('button', { name: new RegExp(label, 'i') }).first().click()
  }
  const download = async (name, action, timeout = 90000) => {
    const [d] = await Promise.all([
      page.waitForEvent('download', { timeout }),
      action(),
    ])
    await d.saveAs(OUT + name)
    return { saved: name, suggested: d.suggestedFilename() }
  }
  const visible = async (text) => (await page.getByText(new RegExp(text, 'i')).count()) > 0
  // Native fill sets the value through the proper setter so React's onChange fires.
  const setRange = async (id, value) => {
    await page.locator(id).fill(String(value))
    await page.waitForTimeout(150)
  }
  const run = async (id, path, fn) => {
    if (ONLY && !ONLY.includes(id)) return
    const start = errors.length
    hooks.start?.(id, path)
    try {
      await open(path)
      const detail = await fn()
      results.push({ id, path, pass: true, ...detail, pageErrors: errors.slice(start) })
    } catch (e) {
      results.push({ id, path, pass: false, error: String(e.message || e).slice(0, 400), pageErrors: errors.slice(start) })
    }
    hooks.end?.(id)
  }

  // --- image tools ---
  await run('compress-image-size', '/tools/image/compress-image-size', async () => {
    await upload('photo.png')
    const btn = page.getByRole('button', { name: /download compressed image/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#quality', 30)
    await page.waitForTimeout(500)
    const low = await download('compress-q30.jpg', () => btn.click())
    await setRange('#quality', 90)
    await page.waitForTimeout(500)
    const high = await download('compress-q90.jpg', () => btn.click())
    return { low, high, assertion: 'JPEG 800x600 at two quality levels' }
  })

  await run('image-cropper', '/tools/image/image-cropper', async () => {
    await upload('color-blocks.png')
    const btn = page.getByRole('button', { name: /crop & download png/i })
    const setBox = async (x, y, w, h) => {
      await page.locator('#crop-x').fill(String(x))
      await page.locator('#crop-y').fill(String(y))
      await page.locator('#crop-w').fill(String(w))
      await page.locator('#crop-h').fill(String(h))
      await page.waitForTimeout(200)
    }
    await setBox(0, 0, 150, 100)
    const tl = await download('crop-tl.png', () => btn.click())
    await setBox(450, 300, 150, 100)
    const br = await download('crop-br.png', () => btn.click())
    return { tl, br, assertion: 'top-left region is red, bottom-right is yellow' }
  })

  await run('exif-remover', '/tools/image/exif-remover', async () => {
    await upload('exif-gps.jpg')
    await page.selectOption('#exif-format', 'png')
    const btn = page.getByRole('button', { name: /download png/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('exif-stripped.png', () => btn.click())
    return { ...dl, assertion: 'input had EXIF+GPS; output PNG has no EXIF segment' }
  })

  // Default is "same as input": a JPEG photo must come back as a JPEG, otherwise a
  // 12 MP phone photo turns into a many-megabyte PNG and users think the tool broke.
  await run('exif-remover-auto', '/tools/image/exif-remover', async () => {
    await upload('exif-gps.jpg')
    const btn = page.getByRole('button', { name: /download jpe?g/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('exif-auto.jpg', () => btn.click())
    return { ...dl, assertion: 'default keeps the JPEG container and drops EXIF' }
  })

  // The JPEG path re-encodes the pixels, so it needs its own proof that the
  // metadata did not survive the canvas round trip.
  await run('exif-remover-jpeg', '/tools/image/exif-remover', async () => {
    await upload('exif-gps.jpg')
    await page.selectOption('#exif-format', 'jpeg')
    const q = page.locator('#exif-quality')
    if (await q.count()) await q.fill('0.6')
    const btn = page.getByRole('button', { name: /download jpe?g/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('exif-stripped.jpg', () => btn.click())
    return { ...dl, assertion: 'JPEG output at 60% quality carries no EXIF either' }
  })

  // --- text/option tools ---
  await run('qr-code', '/tools/web/qr-code', async () => {
    await page.locator('#qr-text').fill('https://leyunke.com/e2e-qr')
    await page.waitForTimeout(500)
    const btn = page.getByRole('button', { name: /^png$/i })
    const dl = await download('qr-code.png', () => btn.click())
    return { ...dl, assertion: 'PNG opens, 320x320' }
  })

  await run('qr-overflow-recovery', '/tools/web/qr-code', async () => {
    await page.locator('#qr-text').fill('a'.repeat(3000))
    await page.waitForTimeout(1200)
    const errShown = await page.getByText(/too (big|long)|cannot|too much/i).count()
    const btn = page.getByRole('button', { name: /^png$/i })
    const disabledAtOverflow = await btn.isDisabled()
    await page.locator('#qr-text').fill('https://leyunke.com/recovered')
    await page.waitForTimeout(1200)
    const errGone = await page.getByText(/too (big|long)|cannot|too much/i).count()
    const enabledAfter = await btn.isEnabled()
    let dl = { saved: 'qr-recovered.png', suggested: '', downloadError: null }
    try {
      dl = await download('qr-recovered.png', () => btn.click(), 8000)
    } catch (e) {
      dl.downloadError = String(e.message || e).slice(0, 200)
    }
    return {
      ...dl, errShown, disabledAtOverflow, errGone, enabledAfter,
      assertion: 'overflow shows an error and disables export; shortening the text recovers without a reload',
      pass: errShown > 0 && disabledAtOverflow && errGone === 0 && enabledAfter && !dl.downloadError,
    }
  })

  await run('barcode-generator', '/tools/web/barcode-generator', async () => {
    await page.locator('#bc-data').fill('SAMPLE-123')
    await page.waitForTimeout(500)
    const btn = page.getByRole('button', { name: /^png$/i })
    const dl = await download('barcode-generator.png', () => btn.click())
    return { ...dl, assertion: 'PNG opens, non-zero dimensions' }
  })

  await run('password-generator', '/tools/crypto/password-generator', async () => {
    await click('regenerate')
    const value = (await page.locator('code').first().innerText()).trim()
    return { value: value.slice(0, 24), length: value.length, assertion: 'length 16 and entropy shown', pass: value.length === 16 && await visible('bits of entropy') }
  })

  await run('uuid-generator', '/tools/crypto/uuid-generator', async () => {
    await click('regenerate')
    const values = await page.locator('code').allInnerTexts()
    const uuid = values.find((v) => /^[0-9a-f-]{36}$/i.test(v.trim())) || ''
    const dl = await download('uuid-generator.txt', () => click('\\.txt'))
    return { ...dl, first: uuid.trim(), assertion: '10 RFC-4122 v4 UUIDs in txt' }
  })

  // --- PDF tools ---
  await run('protect-pdf', '/tools/pdf/protect-pdf', async () => {
    await upload('protect-source.pdf')
    await page.locator('#pw').fill('E2E-pass-2026')
    await page.locator('#pw2').fill('E2E-pass-2026')
    const btn = page.getByRole('button', { name: /protect & download/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('protected.pdf', () => btn.click())
    return { ...dl, assertion: 'PDF encrypted; password opens' }
  })

  await run('extract-pdf-images', '/tools/pdf/extract-pdf-images', async () => {
    await upload('text-layer.pdf')
    const btn = page.getByRole('button', { name: /download all as zip/i })
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const dl = await download('extracted-images.zip', () => btn.click())
    return { ...dl, assertion: 'ZIP contains 3 PNG page images' }
  })

  await run('pdf-merge', '/tools/pdf/pdf-merge', async () => {
    await upload('merge-a.pdf')
    await page.locator('input[type=file][multiple]').setInputFiles(FIX + 'merge-b.pdf')
    await click('merge pdfs')
    const btn = page.getByRole('button', { name: /download merged pdf/i })
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const dl = await download('pdf-merge.pdf', () => btn.click())
    return { ...dl, assertion: 'PDF opens; 2 pages' }
  })

  await run('pdf-split', '/tools/pdf/pdf-split', async () => {
    await upload('split-source.pdf')
    await page.getByPlaceholder(/e.g\. 1-5/i).fill('2')
    await click('split pdf')
    const btn = page.getByRole('button', { name: /download split pdf/i })
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const dl = await download('pdf-split.pdf', () => btn.click())
    return { ...dl, assertion: 'PDF opens; 1 page (page 2)' }
  })

  // pdf-compress: three paths on one tool (B-layer, still functionally verified)
  await run('pdf-compress-text', '/tools/pdf/pdf-compress', async () => {
    await upload('text-middle.pdf')
    await page.getByText(/this pdf has selectable text/i).first().waitFor({ state: 'visible', timeout: 30000 })
    const warning = await page.getByText(/selectable text, bookmarks, and links will not be preserved/i).count()
    await click('standard')
    const btn = page.getByRole('button', { name: /download (original|compressed) pdf/i })
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const kept = await page.getByText(/original was kept unchanged/i).count()
    const dl = await download('pdf-compress-text.pdf', () => btn.click())
    return {
      ...dl,
      warning,
      kept: kept > 0,
      assertion: 'text warning shown before choosing a level; result kept the original because compression did not pay off',
      pass: warning > 0 && kept > 0,
    }
  })

  await run('pdf-compress-scanned', '/tools/pdf/pdf-compress', async () => {
    await upload('scanned.pdf')
    await click('extreme')
    const btn = page.getByRole('button', { name: /download (original|compressed) pdf/i })
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const label = await btn.innerText()
    const dl = await download('pdf-compress-scanned.pdf', () => btn.click())
    return { ...dl, label: label.trim(), assertion: 'output >= 90% keeps original' }
  })

  // Fourth path: text layer present AND the result really is much smaller, so
  // the warning is followed by actual text loss rather than a kept original.
  await run('pdf-compress-textloss', '/tools/pdf/pdf-compress', async () => {
    await upload('text-image.pdf')
    await page.getByText(/this pdf has selectable text/i).first().waitFor({ state: 'visible', timeout: 60000 })
    // Order matters: the warning must already be on screen before any level is
    // chosen, otherwise the user only learns about text loss after compressing.
    const warningBeforeClick = await page.getByText(/selectable text, bookmarks, and links will not be preserved/i).count()
    // Preset buttons carry long accessible names ("Extreme ~70-90% 40% quality…"),
    // so match on the level word. One preset on screen is enough: it proves the
    // warning is visible while a level can still be chosen.
    const presetVisible = await page.getByRole('button', { name: /extreme/i }).count()
    await click('extreme')
    const btn = page.getByRole('button', { name: /download (original|compressed) pdf/i })
    await btn.waitFor({ state: 'visible', timeout: 90000 })
    const label = await btn.innerText()
    const dl = await download('pdf-compress-textloss.pdf', () => btn.click())
    return {
      ...dl,
      warningBeforeClick,
      presetVisible,
      label: label.trim(),
      assertion: 'text-layer warning visible before a level is chosen; output is the compressed file',
      pass: warningBeforeClick > 0 && presetVisible >= 1 && /compressed/i.test(label),
    }
  })

  await run('pdf-compress-album', '/tools/pdf/pdf-compress', async () => {
    await upload('album.pdf')
    await click('extreme')
    const btn = page.getByRole('button', { name: /download (original|compressed) pdf/i })
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const label = await btn.innerText()
    const dl = await download('pdf-compress-album.pdf', () => btn.click())
    return { ...dl, label: label.trim(), assertion: 'normal compression path, 3 pages' }
  })

  // --- host text/json tools ---
  await run('word-counter', '/tools/text/word-counter', async () => {
    await page.getByRole('tab', { name: /type text/i }).click()
    await page.getByRole('button', { name: /open text editor/i }).click()
    await page.getByPlaceholder(/start typing or paste/i).fill('alpha beta gamma delta alpha')
    await page.waitForTimeout(300)
    const stats = (await page.locator('main').last().innerText()).slice(0, 160)
    const words = /WORDS\s*\n\s*5\b/.test(stats)
    return { stats: stats.replace(/\s+/g, ' '), assertion: '5 words, unique 4', pass: words }
  })

  await run('json-formatter', '/tools/json/json-formatter', async () => {
    await page.locator('input[type=file]').setInputFiles(FIX + 'sample.json')
    await click('beautify')
    await page.waitForTimeout(400)
    const valid = await visible('valid json')
    return { valid, assertion: 'sample.json loads and validates' }
  })

  // --- document tools ---
  await run('excel-to-csv', '/tools/pdf/excel-to-csv', async () => {
    await upload('product-list.xlsx')
    await page.getByText('Kettle, steel').first().waitFor({ timeout: 30000 })
    const sheets = await page.locator('select').first().locator('option').allTextContents()
    const dl = await download('products.csv', () => click('download current sheet'))
    return { ...dl, sheets: sheets.join('|'), assertion: 'Products + Notes listed, CSV downloaded' }
  })

  await run('excel-to-csv-zip', '/tools/pdf/excel-to-csv', async () => {
    await upload('product-list.xlsx')
    const btn = page.getByRole('button', { name: /all 2 sheets as zip/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('all-sheets.zip', () => btn.click())
    return { ...dl, assertion: 'one CSV per sheet packed into a ZIP' }
  })

  await run('word-to-html', '/tools/pdf/word-to-html', async () => {
    await upload('supplier-brief.docx')
    await page.locator('h1', { hasText: 'Supplier brief' }).first().waitFor({ timeout: 30000 })
    const bullets = await page.locator('ul li').count()
    const steps = await page.locator('ol li').count()
    const cells = await page.locator('table td').count()
    const dl = await download('supplier-brief.html', () => click('download \\.html'))
    return { ...dl, bullets, steps, cells, assertion: 'h1 from Heading1 style, lists and table rebuilt' }
  })

  await run('markdown-to-html', '/tools/pdf/markdown-to-html', async () => {
    await page.locator('input[type=file]').first().setInputFiles(FIX + 'sample.md')
    await page.locator('h1', { hasText: 'Field notes' }).first().waitFor({ timeout: 30000 })
    const cells = await page.locator('table td').count()
    const boxes = await page.locator('input[type=checkbox]').count()
    const dl = await download('converted.html', () => page.getByTitle('Download HTML file').click())
    return { ...dl, cells, boxes, assertion: 'GFM table, task list and code fence rendered' }
  })

  // --- audio tools ---
  await run('trim-audio', '/tools/audio/trim-audio', async () => {
    await upload('tone-a.wav')
    const btn = page.getByRole('button', { name: /trim & download wav/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#trim-end', 1)
    await page.waitForTimeout(200)
    const dl = await download('trim-audio.wav', () => btn.click())
    return { ...dl, assertion: '1.0s output, content matches the first second of input' }
  })

  await run('audio-equalizer', '/tools/audio/audio-equalizer', async () => {
    await upload('tone-eq.wav')
    const btn = page.getByRole('button', { name: /apply eq & download/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#band-60', 6)
    const dl = await download('audio-equalizer.wav', () => btn.click())
    return { ...dl, assertion: '60 Hz band rises ~6 dB while 440 Hz stays put' }
  })

  await run('reverse-audio', '/tools/audio/reverse-audio', async () => {
    await upload('sweep.wav')
    const btn = page.getByRole('button', { name: /reverse & download wav/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('reverse-audio.wav', () => btn.click())
    return { ...dl, assertion: 'output correlates with time-reversed chirp, not forward' }
  })

  await run('audio-mixer', '/tools/audio/audio-mixer', async () => {
    await page.locator('input[type=file]').first().setInputFiles([FIX + 'tone-a.wav', FIX + 'tone-b.wav'])
    const btn = page.getByRole('button', { name: /download mix\.wav/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('audio-mixer.wav', () => btn.click())
    return { ...dl, assertion: 'output equals the sum of both tracks' }
  })

  await run('metronome', '/tools/audio/metronome', async () => {
    await click('start')
    await page.waitForTimeout(800)
    const stopVisible = await visible('stop')
    const bpm = await page.locator('#metro-exact').inputValue()
    await click('stop')
    await page.waitForTimeout(200)
    const startVisible = await visible('start')
    return { stopVisible, bpm, startVisible, assertion: 'start/stop toggles, BPM control present', pass: stopVisible && startVisible && Number(bpm) > 0 }
  })

  await run('change-audio-volume', '/tools/audio/change-audio-volume', async () => {
    await upload('tone-a.wav')
    const btn = page.getByRole('button', { name: /apply & download/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#volume', 50)
    const dl = await download('change-audio-volume.wav', () => btn.click())
    return { ...dl, assertion: 'output RMS is 0.5x input RMS' }
  })

  await run('audio-joiner', '/tools/audio/audio-joiner', async () => {
    await page.locator('input[type=file]').first().setInputFiles([FIX + 'tone-a.wav', FIX + 'tone-b.wav'])
    const btn = page.getByRole('button', { name: /join 2 clips/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('audio-joiner.wav', () => btn.click())
    return { ...dl, assertion: '3.5s output: first clip then second clip' }
  })

  await run('gif-speed', '/tools/video/gif-speed', async () => {
    await upload('animated.gif')
    await setRange('#gif-speed', 2)
    await click('render gif')
    const btn = page.getByRole('button', { name: /^download$/i }).last()
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const dl = await download('gif-speed.gif', () => btn.click())
    return { ...dl, assertion: 'per-frame delay halves against the 1200 ms input' }
  })

  // --- second audio container: MP3 input, same gain expectation ---
  await run('change-audio-volume-mp3', '/tools/audio/change-audio-volume', async () => {
    await upload('tone-a.mp3')
    const btn = page.getByRole('button', { name: /apply & download/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#volume', 50)
    const dl = await download('volume-mp3.wav', () => btn.click())
    return { ...dl, assertion: 'MP3 input decodes, output RMS is 0.5x' }
  })

  // Same MP3 at 100% gives the control the 50% run is scored against, so the
  // assertion no longer compares across a lossy decode and a resample.
  await run('change-audio-volume-mp3-unity', '/tools/audio/change-audio-volume', async () => {
    await upload('tone-a.mp3')
    const btn = page.getByRole('button', { name: /apply & download/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#volume', 100)
    const dl = await download('volume-mp3-unity.wav', () => btn.click())
    return { ...dl, assertion: 'MP3 at 100% provides the reference for the 50% run' }
  })

  // --- wrong-input handling: every tool family gets one rejection test ---
  const expectRejection = async (pattern) => {
    await page.waitForTimeout(1200)
    const hits = await page.getByText(new RegExp(pattern, 'i')).count()
    const downloadable = await page.getByRole('button', { name: /download/i }).count()
    return { hits, downloadable }
  }

  await run('err-image-wrong-type', '/tools/image/compress-image-size', async () => {
    await upload('not-an-image.txt')
    const r = await expectRejection("isn't an image")
    return { ...r, assertion: 'text file rejected with an explicit message', pass: r.hits > 0 && r.downloadable === 0 }
  })

  await run('err-audio-wrong-type', '/tools/audio/trim-audio', async () => {
    await upload('not-an-image.txt')
    await page.waitForTimeout(1200)
    const hits = await page.getByText(/isn't audio/i).count()
    const action = await page.getByRole('button', { name: /trim & download wav/i }).count()
    return { hits, action, assertion: 'text file rejected; no download action offered', pass: hits > 0 && action === 0 }
  })

  await run('err-json-invalid', '/tools/json/json-formatter', async () => {
    // Upload validates on load; formatting must not overwrite the broken text.
    await page.locator('input[type=file]').setInputFiles(FIX + 'broken.json')
    await page.waitForTimeout(1200)
    const invalidOnLoad = await visible('invalid json')
    await click('beautify')
    await page.waitForTimeout(600)
    const invalidAfterFormat = await visible('invalid json')
    const errorShown = await visible('is not valid json|value expected|unexpected token')
    return {
      invalidOnLoad,
      invalidAfterFormat,
      errorShown,
      assertion: 'broken JSON flagged invalid on load and after Format, with a parse error, text kept',
      pass: invalidOnLoad && invalidAfterFormat && errorShown,
    }
  })

  await run('err-pdf-password-mismatch', '/tools/pdf/protect-pdf', async () => {
    await upload('protect-source.pdf')
    await page.locator('#pw').fill('E2E-pass-2026')
    await page.locator('#pw2').fill('E2E-pass-2027')
    await page.waitForTimeout(800)
    const btn = page.getByRole('button', { name: /protect & download/i })
    const disabled = await btn.isDisabled()
    return { disabled, assertion: 'mismatched confirmation keeps the action disabled', pass: disabled }
  })

  await run('err-pdf-merge-bad-file', '/tools/pdf/pdf-merge', async () => {
    await upload('merge-a.pdf')
    await page.locator('input[type=file][multiple]').setInputFiles([FIX + 'truncated.pdf'])
    await click('merge pdfs')
    await page.waitForTimeout(1600)
    const errorText = (await page.locator('main .border-destructive p').allInnerTexts()).join(' | ').slice(0, 200)
    const downloadable = await page.getByRole('button', { name: /download/i }).count()
    return {
      errorText,
      downloadable,
      assertion: 'a truncated PDF inside a merge batch produces a visible error and no download action',
      pass: /error|fail|could not|corrupt|invalid/i.test(errorText) && downloadable === 0,
    }
  })

  await run('err-pdf-split-bad-file', '/tools/pdf/pdf-split', async () => {
    await upload('fake.pdf')
    await page.getByText('Error', { exact: true }).waitFor({ state: 'visible', timeout: 30000 })
    const errorText = (await page.locator('main .border-destructive p').allInnerTexts()).join(' | ').slice(0, 200)
    const downloadable = await page.getByRole('button', { name: /download/i }).count()
    return {
      errorText,
      downloadable,
      assertion: 'a text file renamed .pdf is rejected with a visible error and no download action',
      pass: /error|fail|could not|corrupt|invalid/i.test(errorText) && downloadable === 0,
    }
  })

  await run('err-pdf-protect-encrypted', '/tools/pdf/protect-pdf', async () => {
    await upload('encrypted.pdf')
    await page.locator('#pw').fill('E2E-pass-2026')
    await page.locator('#pw2').fill('E2E-pass-2026')
    await click('protect & download')
    await page.waitForTimeout(1600)
    const errorText = (await page.locator('main p.text-danger').allInnerTexts()).join(' | ').slice(0, 240)
    const done = await visible('has been downloaded')
    return {
      errorText,
      done,
      assertion: 'an encrypted input is refused with a password-protected message and no success state',
      pass: /password protected|already.*password/i.test(errorText) && !done,
    }
  })

  // --- hydration window: bundle blocked, file injected before React runs ---
  {
    const id = 'prehydration-injection'
    const path = '/tools/image/compress-image-size'
    if (ONLY && !ONLY.includes(id)) {
      results.push({ id, path, pass: true, skipped: 'excluded by E2E_ONLY' })
    } else {
    const start = errors.length
    hooks.start?.(id, path)
    try {
      await page.route('**/*.js', (route) => route.abort())
      await page.goto(BASE + path + '?nogate=1', { waitUntil: 'domcontentloaded' })
      const gate = page.locator('[data-hydration-gate]')
      await gate.waitFor({ state: 'visible', timeout: 15000 })
      const busy = await gate.getAttribute('aria-busy')
      const prevented = await page.evaluate(() => {
        const drop = new DragEvent('drop', { bubbles: true, cancelable: true })
        const over = new DragEvent('dragover', { bubbles: true, cancelable: true })
        return { drop: !document.dispatchEvent(drop), dragover: !document.dispatchEvent(over) }
      })
      const urlBefore = page.url()
      await page.locator('input[type=file]').setInputFiles(FIX + 'color-blocks.png')
      await page.waitForTimeout(800)
      const stillHere = page.url() === urlBefore
      const gateStillUp = await gate.count()
      results.push({
        id,
        path,
        pass: busy === 'true' && prevented.drop && prevented.dragover && stillHere && gateStillUp === 1,
        busy,
        prevented,
        navigatedAway: !stillHere,
        gateStillUp,
        assertion: 'no bundle: gate blocks, dragover/drop are cancelled, a file injected now does not navigate the page',
        pageErrors: errors.slice(start),
      })
    } catch (e) {
      results.push({ id, path, pass: false, error: String(e.message || e).slice(0, 400), pageErrors: errors.slice(start) })
    } finally {
      await page.unroute('**/*.js')
      hooks.end?.(id)
    }
    }
  }

  // --- shared layout ---
  // ToolShell decides which sections a page gets from the data it is handed, so
  // pages legitimately differ: 39 of 119 carry the full set, others stop at the
  // sections they have copy for. What must never drift is the pairing and the
  // order, and every page has to end with its related-tools block. A page that
  // reaches the screen through another render path loses that block entirely,
  // which is how the Markdown tool once shipped with none of the sections.
  await run('layout-tool-sections', '/tools/pdf/excel-to-csv', async () => {
    const targets = [
      '/tools/image/compress-image-size',
      '/tools/pdf/pdf-to-text',
      '/tools/text/case-converter',
      '/tools/json/json-formatter',
      '/tools/crypto/base64-encoder',
      '/tools/date/age-calculator',
      '/tools/web/color-converter',
      '/tools/audio/trim-audio',
      '/tools/video/add-audio-to-video',
      '/tools/pdf/excel-to-csv',
      '/tools/pdf/word-to-html',
      '/tools/pdf/markdown-to-html',
    ]
    const problems = []
    const seen = []
    for (const path of targets) {
      await open(path)
      const heads = await page.evaluate(() =>
        [...document.querySelectorAll('main h2')].map((el) => el.textContent.trim().replace(/\s+/g, ' ')))
      const at = (pred) => heads.findIndex(pred)
      const iFeatures = heads.indexOf('Key Features')
      const iUseCases = heads.indexOf('Common Use Cases')
      const iHowTo = at((h) => /^How to Use \S/.test(h))
      const iFaq = heads.indexOf('Frequently Asked Questions')
      const iMore = at((h) => /^More \S/.test(h))
      const section = { path, count: heads.length, sections: heads }
      seen.push(section)

      if (iMore < 0) problems.push(`${path}: no related-tools block`)
      // Copy that depends on another section implies that section.
      if (iUseCases >= 0 && iFeatures < 0) problems.push(`${path}: use cases without key features`)
      if (iFaq >= 0 && iFeatures < 0) problems.push(`${path}: faq without key features`)
      if (iHowTo >= 0 && iFeatures < 0) problems.push(`${path}: steps without key features`)
      // Whatever the page has, it reads in this order.
      const order = [iFeatures, iUseCases, iHowTo, iFaq, iMore].filter((i) => i >= 0)
      const sorted = order.every((v, k) => k === 0 || order[k - 1] < v)
      if (!sorted) problems.push(`${path}: sections out of order [${heads.join(' | ')}]`)
    }
    if (problems.length) throw new Error(problems.join(' ;; '))
    const full = seen.filter((s) => s.count === 5).length
    return {
      checked: targets.length,
      seen,
      fullSets: `${full}/${targets.length}`,
      assertion: 'related-tools block present, dependent sections paired, sections in reading order',
    }
  })

  const summary = { results, totalErrors: errors.length, errors: errors.slice(0, 10) }
  // Persist the driver result through a browser download: the MCP runner has no Node fs binding.
  await download('e2e-results.json', async () => {
    await page.evaluate((text) => {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
      a.download = 'e2e-results.json'
      document.body.appendChild(a)
      a.click()
      a.remove()
    }, JSON.stringify(summary, null, 2))
  })
  return summary
}
