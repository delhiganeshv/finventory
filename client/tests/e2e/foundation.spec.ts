import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const baseUrl = process.env.FINVENTORY_E2E_URL ?? 'http://127.0.0.1:8080'

for (const width of [390, 1440]) {
  test(`packaged home is readable and accessible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const browserErrors: string[] = []
    page.on('pageerror', (error) => browserErrors.push(error.message))

    const response = await page.goto(baseUrl)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { name: 'Finventory' })).toBeVisible()
    await expect(page.getByText('The client is running.')).toBeVisible()
    await expect.poll(() => page.locator('main').evaluate((main) => getComputedStyle(main).display)).toBe('grid')
    expect(browserErrors).toEqual([])

    const accessibility = await new AxeBuilder({ page }).analyze()
    expect(accessibility.violations).toEqual([])

    await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

test('packaged server denies API access and returns 404 for missing assets', async ({ request }) => {
  expect((await request.get(new URL('/api/probe', baseUrl).href)).status()).toBe(403)
  expect((await request.get(new URL('/assets/missing.js', baseUrl).href)).status()).toBe(404)
})
