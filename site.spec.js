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
  const photos = await page.locator('.splide__slide:not(.is-clone) img').all()
  expect(photos).toHaveLength(10)
  for (const photo of photos)
    expect((await page.request.get(await photo.getAttribute('src'))).ok()).toBeTruthy()
})
