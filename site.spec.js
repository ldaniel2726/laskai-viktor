const { test, expect } = require('@playwright/test')

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', route => route.request().url().startsWith(baseURL)
    ? route.continue() : route.abort())
  await page.goto('/')
})

test('menu destinations and local photos exist', async ({ page }) => {
  await expect(page.locator('nav a')).toHaveCount(4)
  for (const link of await page.locator('nav a').all())
    await expect(page.locator(await link.getAttribute('href'))).toHaveCount(1)
  const photos = await page.locator('.splide__slide:not(.splide__slide--clone) img').all()
  expect(photos).toHaveLength(10)
  for (const photo of photos)
    expect((await page.request.get(await photo.getAttribute('src'))).ok()).toBeTruthy()
})
test('styles and gallery work offline', async ({ page }) => {
  await expect(page.locator('#main')).toHaveCSS('background-image', /bg0.jpg/)
  await expect(page.locator('.splide')).toHaveClass(/is-initialized/)
})
test('mobile menu toggles, dismisses and follows anchors', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 })
  const toggle = page.locator('#toggle')
  await expect(page.locator('nav')).toBeHidden()
  await toggle.click()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await toggle.click()
  await page.locator('nav a').first().click()
  await expect(page).toHaveURL(/#videos$/)
  await expect(page.locator('nav')).toBeHidden()
})
