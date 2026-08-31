import { test, expect } from '@playwright/test';

test('YouTube logo - CSS selector', async ({ page }) => {
  await page.goto('https://www.youtube.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  const logo = page.locator('a#logo').first();

  await expect(logo).toBeAttached();
});
test('Find element by text - XPath', async ({ page }) => {
  await page.goto('https://www.youtube.com/');

  const element = page.locator('xpath=//a[@id="logo"]');

  await expect(element.first()).toBeVisible();
});
test('Find all videos - XPath', async ({ page }) => {
  await page.goto('https://www.youtube.com/results?search_query=playwright');

  const videos = page.locator('xpath=//a[contains(@href, "/watch?v=")]');

  await expect(videos.first()).toBeVisible();
});
test('Get second video - CSS selector', async ({ page }) => {
  await page.goto('https://www.youtube.com/results?search_query=playwright');

  const videos = page.locator('a[href*="/watch?v="]');

  const secondVideo = videos.nth(1);

  await expect(secondVideo).toBeVisible();
});
test('YouTube search', async ({ page }) => {
await page.goto('https://www.youtube.com/', {
waitUntil: 'domcontentloaded',
timeout: 60000,
});

const search = page.getByRole('combobox', { name: 'Search' }).first();

await search.fill('Playwright automation');
await search.press('Enter');

await expect(page).toHaveURL(/search_query=Playwright/);
});
test('Open first video from search results', async ({ page }) => {
await page.goto('https://www.youtube.com/results?search_query=Playwright', {
waitUntil: 'domcontentloaded',
timeout: 60000,
});

const firstVideo = page.locator('a[href*="/watch?v="]').first();

await expect(firstVideo).toBeAttached();

await firstVideo.click();

await expect(page).toHaveURL(/watch\?v=/);
});
