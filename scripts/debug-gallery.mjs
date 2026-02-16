/**
 * Playwright debug script: проверяет, почему картинки в галерее не отображаются.
 * Запуск: сначала запустите dev-сервер (npm run dev), затем: node scripts/debug-gallery.mjs
 */
import { chromium } from 'playwright';

const BASE_URL = 'http://localhost:3000';

async function main() {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  const failedRequests = [];
  const allRequests = [];
  
  page.on('request', (request) => {
    if (request.url().includes('carousel')) {
      allRequests.push({ url: request.url(), method: request.method() });
    }
  });
  
  page.on('requestfailed', (request) => {
    failedRequests.push({ url: request.url(), failure: request.failure()?.errorText });
  });

  console.log('Navigating to', BASE_URL, '...');
  await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 15000 });

  console.log('\n--- Direct test: fetching /carousel/photo_3_2026-02-03_17-42-00.jpg');
  try {
    const resp = await page.request.get(`${BASE_URL}/carousel/photo_3_2026-02-03_17-42-00.jpg`);
    console.log('Status:', resp.status(), resp.statusText());
    const contentType = resp.headers()['content-type'];
    console.log('Content-Type:', contentType);
    const bodySize = (await resp.body()).length;
    console.log('Body size:', bodySize, 'bytes');
  } catch (err) {
    console.log('ERROR fetching image:', err.message);
  }

  console.log('\n--- Scrolling to gallery...');
  await page.locator('#gallery').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);

  const galleryImg = page.locator('#gallery img').first();
  const count = await galleryImg.count();
  console.log('Gallery img elements count:', count);

  if (count === 0) {
    console.log('ERROR: No img found inside #gallery');
    await browser.close();
    process.exit(1);
  }

  const src = await galleryImg.getAttribute('src');
  console.log('Current img src attribute:', src);

  const naturalWidth = await galleryImg.evaluate((el) => el.naturalWidth);
  const naturalHeight = await galleryImg.evaluate((el) => el.naturalHeight);
  const complete = await galleryImg.evaluate((el) => el.complete);
  const currentSrc = await galleryImg.evaluate((el) => el.currentSrc);
  
  console.log('naturalWidth:', naturalWidth, 'naturalHeight:', naturalHeight);
  console.log('complete:', complete);
  console.log('currentSrc (resolved by browser):', currentSrc);

  if (naturalWidth === 0 || naturalHeight === 0) {
    console.log('\n>>> Image FAILED to load (naturalWidth/naturalHeight are 0)');
  } else {
    console.log('\n>>> Image loaded successfully');
  }

  if (allRequests.length) {
    console.log('\n--- All carousel-related requests:');
    allRequests.forEach((r) => console.log(r.method, r.url));
  }

  if (failedRequests.length) {
    console.log('\n--- Failed requests:');
    failedRequests.forEach((r) => console.log(r.url, r.failure));
  }

  console.log('\nWaiting 5s before closing (browser window visible)...');
  await page.waitForTimeout(5000);

  await browser.close();
  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
