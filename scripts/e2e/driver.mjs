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
  const ONLY = null
  // Optional hooks let an outer runner attribute network traffic to a single case.
  const hooks = (typeof globalThis !== 'undefined' && globalThis.__E2E_HOOKS) || {}
  page.on('pageerror', (e) => errors.push(String(e.message || e)))

  const open = async (path) => {
    // networkidle: wait for hydration before touching the file input, otherwise
    // setInputFiles can land before React attaches its change handler.
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.locator('input[type=file], button, textarea').first().waitFor({ timeout: 20000 })
    await page.waitForTimeout(400)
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
    await page.waitForTimeout(500)
    const dl = await download('compress-image-size.jpg', () => btn.click())
    return { ...dl, assertion: 'JPEG 800x600 opens' }
  })

  await run('image-cropper', '/tools/image/image-cropper', async () => {
    await upload('photo.png')
    await click('select whole image')
    await page.locator('#crop-w').fill('400')
    await page.locator('#crop-h').fill('300')
    await page.waitForTimeout(150)
    const btn = page.getByRole('button', { name: /crop & download png/i })
    const dl = await download('image-cropper.png', () => btn.click())
    return { ...dl, assertion: 'PNG 400x300 opens' }
  })

  await run('exif-remover', '/tools/image/exif-remover', async () => {
    await upload('exif.jpg')
    const btn = page.getByRole('button', { name: /download png/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('exif-remover.png', () => btn.click())
    return { ...dl, assertion: 'PNG opens, no Exif marker' }
  })

  // --- text/option tools ---
  await run('qr-code', '/tools/web/qr-code', async () => {
    await page.locator('#qr-text').fill('https://leyunke.com/e2e-qr')
    await page.waitForTimeout(500)
    const btn = page.getByRole('button', { name: /^png$/i })
    const dl = await download('qr-code.png', () => btn.click())
    return { ...dl, assertion: 'PNG opens, 320x320' }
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
    return { ...dl, warning, kept: kept > 0, assertion: 'middle-page text warning appears' }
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

  // --- audio tools ---
  const setRange = async (id, value) => {
    // Native fill sets the value through the proper setter so React's onChange fires.
    await page.locator(id).fill(String(value))
    await page.waitForTimeout(150)
  }

  await run('trim-audio', '/tools/audio/trim-audio', async () => {
    await upload('tone-a.wav')
    const btn = page.getByRole('button', { name: /trim & download wav/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#trim-end', 1)
    await page.waitForTimeout(200)
    const dl = await download('trim-audio.wav', () => btn.click())
    return { ...dl, assertion: 'WAV duration ~1s' }
  })

  await run('audio-equalizer', '/tools/audio/audio-equalizer', async () => {
    await upload('tone-a.wav')
    const btn = page.getByRole('button', { name: /apply eq & download/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    await setRange('#band-60', 6)
    const dl = await download('audio-equalizer.wav', () => btn.click())
    return { ...dl, assertion: 'WAV duration ~2s (input 44.1kHz, output 48kHz mono)' }
  })

  await run('reverse-audio', '/tools/audio/reverse-audio', async () => {
    await upload('tone-b.wav')
    const btn = page.getByRole('button', { name: /reverse & download wav/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('reverse-audio.wav', () => btn.click())
    return { ...dl, assertion: 'WAV duration ~1.5s' }
  })

  await run('audio-mixer', '/tools/audio/audio-mixer', async () => {
    await page.locator('input[type=file]').first().setInputFiles([FIX + 'tone-a.wav', FIX + 'tone-b.wav'])
    const btn = page.getByRole('button', { name: /download mix\.wav/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('audio-mixer.wav', () => btn.click())
    return { ...dl, assertion: 'WAV duration ~2s (input 44.1kHz, output 48kHz)' }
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
    await setRange('#volume', 150)
    const dl = await download('change-audio-volume.wav', () => btn.click())
    return { ...dl, assertion: 'WAV duration ~2s' }
  })

  await run('audio-joiner', '/tools/audio/audio-joiner', async () => {
    await page.locator('input[type=file]').first().setInputFiles([FIX + 'tone-a.wav', FIX + 'tone-b.wav'])
    const btn = page.getByRole('button', { name: /join 2 clips/i })
    await btn.waitFor({ state: 'visible', timeout: 30000 })
    const dl = await download('audio-joiner.wav', () => btn.click())
    return { ...dl, assertion: 'WAV duration ~3.5s' }
  })

  await run('gif-speed', '/tools/video/gif-speed', async () => {
    await upload('animated.gif')
    await click('render gif')
    const btn = page.getByRole('button', { name: /^download$/i }).last()
    await btn.waitFor({ state: 'visible', timeout: 60000 })
    const dl = await download('gif-speed.gif', () => btn.click())
    return { ...dl, assertion: 'GIF opens, frame count >= 1' }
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
