import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const baseUrl = process.env.FINVENTORY_E2E_URL ?? 'http://127.0.0.1:8080'

for (const width of [390, 639, 640, 768, 1023, 1024, 1440]) {
  for (const appearance of ['light', 'dark'] as const) {
    test(`${appearance} foundations at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ colorScheme: appearance })
      const browserErrors: string[] = []
      const requests: string[] = []
      const fontStatuses: number[] = []
      page.on('pageerror', (error) => browserErrors.push(error.message))
      page.on('request', (request) => requests.push(request.url()))
      page.on('response', (response) => {
        if (response.request().resourceType() === 'font') fontStatuses.push(response.status())
      })
      expect((await page.goto(baseUrl))?.status()).toBe(200)
      await expect(page.getByRole('heading', { name: 'Finventory' })).toBeVisible()
      await expect(page.getByText('The client is running.')).toBeVisible()
      await expect(page.locator('html')).toHaveAttribute('data-bs-theme', appearance)
      const main = page.locator('main')
      await expect(main).toHaveCSS('display', 'grid')
      await expect(main).toHaveCSS('padding-left', width < 640 ? '16px' : width < 1024 ? '24px' : '32px')
      await expect(main).toHaveCSS('max-width', width >= 1024 ? '1200px' : 'none')
      const select = page.getByLabel('Appearance')
      await expect(select).toHaveCSS('border-top-color', appearance === 'light' ? 'rgb(116, 126, 118)' : 'rgb(121, 135, 125)')
      await page.keyboard.press('Tab')
      await expect(select).toBeFocused()
      await expect(select).toHaveCSS('outline-width', '2px')
      await expect(select).toHaveCSS('outline-offset', '2px')
      await expect(select).toHaveCSS('outline-color', appearance === 'light' ? 'rgb(44, 101, 77)' : 'rgb(155, 203, 171)')
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      const interLoaded = await page.evaluate(async () => {
        const loadedWeights = await Promise.all([400, 500, 600].map((weight) =>
          document.fonts.load(`${weight} 1rem "Inter Variable"`, 'Finventory ₹'),
        ))
        return loadedWeights.every((faces) => faces.length > 0 && faces.every((face) => face.status === 'loaded'))
      })
      expect(interLoaded).toBe(true)
      expect(fontStatuses.length).toBeGreaterThan(0)
      expect(fontStatuses.every((status) => status === 200 || status === 304)).toBe(true)
      const fontUrl = requests.find((url) => url.endsWith('.woff2'))
      expect(fontUrl).toBeDefined()
      if (fontUrl) {
        expect((await page.request.head(fontUrl)).status()).toBe(200)
      }
      expect(requests.every((url) => new URL(url).origin === new URL(baseUrl).origin)).toBe(true)
      expect(browserErrors).toEqual([])
      // Root-relative font and spacing tokens must remain usable when text doubles.
      await page.evaluate(() => {
        const amount = document.createElement('p')
        amount.className = 'numeric type-display-lg-mobile'
        amount.textContent = '₹1,24,58,900.00'
        document.querySelector('main')?.append(amount)
        document.documentElement.style.fontSize = '200%'
      })
      await expect(page.getByText('₹1,24,58,900.00')).toHaveCSS('font-variant-numeric', 'tabular-nums')
      const amount = page.getByText('₹1,24,58,900.00')
      await expect(amount).toBeVisible()
      const amountFits = await amount.evaluate((element) => {
        const range = document.createRange()
        range.selectNodeContents(element)
        const bounds = element.getBoundingClientRect()
        return element.scrollHeight <= element.clientHeight
          && element.scrollWidth <= element.clientWidth
          && [...range.getClientRects()].every((rect) =>
            rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1
            && rect.top >= bounds.top - 1 && rect.bottom <= bounds.bottom + 1,
          )
      })
      expect(amountFits).toBe(true)
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      await expect(select).toBeVisible()
      const bounds = await select.boundingBox()
      expect(bounds).not.toBeNull()
      if (bounds) {
        expect(bounds.x).toBeGreaterThanOrEqual(0)
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width)
        expect(bounds.height).toBeGreaterThanOrEqual(44)
      }
      await select.scrollIntoViewIfNeeded()
      await expect(select).toBeInViewport()
      await select.selectOption(appearance)
      await expect(select).toHaveValue(appearance)
    })
  }
}

test('manual appearance persists and System reacts to operating system changes', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto(baseUrl)
  const select = page.getByLabel('Appearance')
  const html = page.locator('html')
  await expect(select).toHaveValue('system')
  await expect(html).toHaveAttribute('data-bs-theme', 'dark')
  await select.selectOption('light')
  await expect(html).toHaveAttribute('data-bs-theme', 'light')
  await page.reload()
  await expect(select).toHaveValue('light')
  await select.selectOption('dark')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(html).toHaveAttribute('data-bs-theme', 'dark')
  await select.selectOption('system')
  await expect(html).toHaveAttribute('data-bs-theme', 'light')
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await expect(html).toHaveAttribute('data-bs-theme', 'dark')
  await expect(select).toHaveCSS('transition-duration', '0s')
  expect(await page.evaluate(() => Object.entries(localStorage))).toEqual([['finventory.appearance', 'system']])
})

for (const saved of [null, 'light', 'dark'] as const) {
  test(`initial appearance before Vue mounts with saved ${saved}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: saved === 'dark' ? 'light' : 'dark' })
    await page.addInitScript((value) => {
      if (value) localStorage.setItem('finventory.appearance', value)
    }, saved)
    // Delay the application entirely: the blocking same-origin script must set
    // the correct theme independently of Vue and the composable.
    await page.route('**/assets/index-*.js', (route) => route.abort())
    await page.goto(baseUrl)
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', saved ?? 'dark')
    await expect(page.locator('#app')).toBeEmpty()
    await expect(page.locator('body')).toHaveCSS('background-color', saved === 'light' ? 'rgb(247, 248, 247)' : 'rgb(20, 22, 20)')
  })
}

test('packaged server denies API access and returns 404 for missing assets', async ({ request }) => {
  expect((await request.get(new URL('/api/probe', baseUrl).href)).status()).toBe(403)
  expect((await request.get(new URL('/assets/appearance-init.js', baseUrl).href)).status()).toBe(200)
  const license = await request.get(new URL('/assets/inter-license.css', baseUrl).href)
  expect(license.status()).toBe(200)
  expect(await license.text()).toContain('SIL OPEN FONT LICENSE')
  expect((await request.get(new URL('/assets/missing.js', baseUrl).href)).status()).toBe(404)
  expect((await request.get(new URL('/assets/missing.woff2', baseUrl).href)).status()).toBe(404)
  expect((await request.get(new URL('/api/assets/missing.woff2', baseUrl).href)).status()).toBe(403)
})
