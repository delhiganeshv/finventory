import { expect, test, type Locator } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { createServer, type ViteDevServer } from 'vite'

let server: ViteDevServer
let fixtureUrl: URL

function fontSizeInPixels(locator: Locator) {
  return locator.evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize))
}

test.beforeAll(async () => {
  // Serve the technical fixture only for these tests. The production build uses index.html.
  server = await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false } })
  await server.listen()
  const address = server.httpServer?.address()
  if (!address || typeof address === 'string') throw new Error('Component fixture server not listening')
  fixtureUrl = new URL(`http://127.0.0.1:${address.port}/tests/fixtures/components.html`)
})

test.afterAll(async () => {
  await server?.close()
})

for (const appearance of ['light', 'dark'] as const) {
  for (const width of [390, 639, 640, 768, 1023, 1024, 1440]) {
    test(`${appearance} components at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.emulateMedia({ colorScheme: appearance, reducedMotion: 'reduce' })
      const errors: string[] = []
      const externalRequests: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('request', (request) => {
        const url = new URL(request.url())
        if ((url.protocol === 'http:' || url.protocol === 'https:') && url.origin !== fixtureUrl.origin) {
          externalRequests.push(request.url())
        }
      })
      expect((await page.goto(fixtureUrl.href))?.status()).toBe(200)
      await expect(page.getByRole('heading', { name: 'Component verification' })).toBeVisible()
      await expect(page.locator('html')).toHaveAttribute('data-bs-theme', appearance)

      const button = page.getByRole('button', { name: 'Save entry' })
      await page.keyboard.press('Tab')
      await expect(button).toBeFocused()
      await expect(button).toHaveCSS('outline-width', '2px')
      await expect(button).toHaveCSS('outline-offset', '2px')
      await expect(button).toHaveCSS('transition-duration', '0s')
      await expect(button).toHaveCSS('outline-color', appearance === 'light' ? 'rgb(44, 101, 77)' : 'rgb(155, 203, 171)')
      for (const control of [button, page.getByRole('button', { name: 'Add entry' }), page.getByRole('button', { name: 'Refresh' }), page.getByLabel('Description'), page.getByLabel('Amount'), page.getByRole('button', { name: 'Income only' })]) {
        const bounds = await control.boundingBox()
        expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44)
        expect(bounds?.width ?? 0).toBeGreaterThanOrEqual(44)
      }

      await expect(page.getByLabel('Description')).toHaveAttribute('aria-invalid', 'true')
      await expect(page.getByLabel('Description')).toHaveAccessibleDescription(/Required description/)
      const amountField = page.getByRole('textbox', { name: 'Amount', exact: true })
      await expect(amountField).toHaveAccessibleDescription(/Indian rupees/)
      await expect(page.getByRole('button', { name: 'Unavailable', exact: true })).toBeDisabled()
      await expect(page.getByRole('button', { name: 'Processing' })).toBeDisabled()
      const loading = page.getByRole('status').filter({ hasText: 'Loading entries' })
      await expect(loading).toBeVisible()
      const skeleton = loading.locator('.skeleton')
      await expect(skeleton).toBeVisible()
      await expect(skeleton).toHaveCSS('animation-duration', '0s')
      await expect(page.getByRole('button', { name: 'Income only' })).toHaveAttribute('aria-pressed', 'false')
      await page.getByRole('button', { name: 'Income only' }).click()
      await expect(page.getByRole('button', { name: 'Income only' })).toHaveAttribute('aria-pressed', 'true')
      const amount = page.getByText('₹1,24,58,900.00', { exact: true })
      await expect(amount).toHaveCSS('font-variant-numeric', 'tabular-nums')
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

      const dialogTitle = page.getByText('Delete entry?', { exact: true })
      const dialogMessage = page.getByText('The synthetic entry will be permanently deleted.', { exact: true })
      const dialogAction = page.getByText('Keep entry', { exact: true })
      const scalableText = [button, amount, amountField, dialogTitle, dialogMessage, dialogAction]
      const unscaledFontSizes = await Promise.all(scalableText.map(fontSizeInPixels))
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
      const scaledFontSizes = await Promise.all(scalableText.map(fontSizeInPixels))
      expect(scaledFontSizes).toEqual(unscaledFontSizes.map((size) => size * 2))
      expect(await amount.evaluate((element) => {
        const bounds = element.getBoundingClientRect()
        const range = document.createRange()
        range.selectNodeContents(element)
        return element.scrollWidth <= element.clientWidth
          && element.scrollHeight <= element.clientHeight
          && [...range.getClientRects()].every((rect) => rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1)
      })).toBe(true)
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)

      const open = page.getByRole('button', { name: 'Open confirmation' })
      for (const control of [button, page.getByLabel('Description'), amountField, page.getByLabel('Date'), page.getByLabel('Account'), page.getByRole('button', { name: 'Retry' }), open]) {
        await control.scrollIntoViewIfNeeded()
        await expect(control).toBeInViewport()
        const bounds = await control.boundingBox()
        expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44)
        expect(bounds?.width ?? 0).toBeGreaterThanOrEqual(44)
        if (bounds) {
          expect(bounds.x).toBeGreaterThanOrEqual(0)
          expect(bounds.x + bounds.width).toBeLessThanOrEqual(width)
        }
      }
      await open.click()
      const dialog = page.getByRole('dialog', { name: 'Delete entry?' })
      await expect(dialog).toBeVisible()
      if (width < 640) await expect(dialog.locator('.handle')).toBeVisible()
      else await expect(dialog.locator('.handle')).toBeHidden()
      const dialogBounds = await dialog.boundingBox()
      expect(dialogBounds).not.toBeNull()
      if (dialogBounds) {
        expect(dialogBounds.x).toBeGreaterThanOrEqual(0)
        expect(dialogBounds.x + dialogBounds.width).toBeLessThanOrEqual(width)
        if (width < 640) expect(dialogBounds.y + dialogBounds.height).toBeCloseTo(900, 0)
        else expect(dialogBounds.x + dialogBounds.width / 2).toBeCloseTo(width / 2, 0)
      }
      const cancel = dialog.getByRole('button', { name: 'Keep entry' })
      const confirm = dialog.getByRole('button', { name: 'Delete entry' })
      await expect(cancel).toBeVisible()
      await expect(confirm).toBeVisible()
      await cancel.scrollIntoViewIfNeeded()
      await expect(cancel).toBeInViewport()
      await confirm.scrollIntoViewIfNeeded()
      await expect(confirm).toBeInViewport()
      expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true)
      for (let index = 0; index < 5; index += 1) {
        await page.keyboard.press('Tab')
        expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true)
      }
      for (let index = 0; index < 5; index += 1) {
        await page.keyboard.press('Shift+Tab')
        expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true)
      }
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
      await expect(open).toBeFocused()

      await open.click()
      await confirm.click()
      await expect(dialog).toBeHidden()
      await expect(open).toBeFocused()
      await expect(page.getByText('Entry deleted', { exact: true })).toBeVisible()
      expect(errors).toEqual([])
      expect(externalRequests).toEqual([])
    })
  }
}

test('explicit unsaved-change dismissal, retry and field edits are keyboard accessible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 })
  await page.goto(fixtureUrl.href)
  const retryButton = page.getByRole('button', { name: 'Retry' })
  await retryButton.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Retries: 1')).toBeVisible()
  await page.getByLabel('Description').fill('Synthetic entry')
  await expect(page.getByLabel('Description')).toHaveValue('Synthetic entry')
  await page.getByLabel('Account').selectOption('wallet')
  await expect(page.getByLabel('Account')).toHaveValue('wallet')

  const leave = page.getByRole('button', { name: 'Leave form' })
  await leave.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Unsaved changes' })
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeVisible()
  const continueEditing = dialog.getByRole('button', { name: 'Continue editing' })
  const discard = dialog.getByRole('button', { name: 'Discard changes' })
  await expect(dialog.getByRole('button', { name: 'Programmatic focus target' })).toHaveAttribute('tabindex', '-1')
  await continueEditing.focus()
  await page.keyboard.press('Shift+Tab')
  await expect(discard).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(continueEditing).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(dialog).toBeHidden()
  await expect(leave).toBeFocused()
})
