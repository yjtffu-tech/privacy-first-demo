async (page) => {
  await page.goto('http://localhost:3100/tools/image/compress-image-size', { waitUntil: 'domcontentloaded' })
  const fileInputs = await page.locator('input[type=file]').count()
  return { title: await page.title(), fileInputs }
}
