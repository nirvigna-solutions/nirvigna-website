import { expect, test } from '@playwright/test';

/** Production smoke test: certificate, canonical address and redirects. See playwright.live.config.ts. */
const CANONICAL = 'https://nirvigna.co/';

test('https://nirvigna.co loads with a valid certificate', async ({ page }) => {
  const response = await page.goto(CANONICAL);
  expect(response?.status()).toBe(200);
  expect(page.url()).toBe(CANONICAL);
  await expect(page).toHaveTitle(/Nirvigna/);
});

for (const start of ['https://www.nirvigna.co/', 'http://nirvigna.co/', 'http://www.nirvigna.co/']) {
  test(`${start} ends at ${CANONICAL}`, async ({ page }) => {
    const response = await page.goto(start);
    expect(response?.status()).toBe(200);
    expect(page.url()).toBe(CANONICAL);
  });
}

// The browser may upgrade http to https by itself, so also check that the server redirects ("Enforce HTTPS" is on).
test('http://nirvigna.co answers with a redirect to https', async ({ request }) => {
  const response = await request.get('http://nirvigna.co/', { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers()['location']).toBe(CANONICAL);
});
