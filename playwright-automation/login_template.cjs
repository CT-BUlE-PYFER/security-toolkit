// Playwright login/register automation template (credentials from env vars).
// Usage: GH_USER=you@example.com GH_PASSWORD=xxx node login_template.cjs [url]
const { chromium } = require('playwright');

(async () => {
  const url = process.argv[2] || process.env.TARGET_URL || 'https://example.com/login';
  const user = process.env.GH_USER;
  const pass = process.env.GH_PASSWORD;
  if (!user || !pass) throw new Error('set GH_USER and GH_PASSWORD env vars');

  const browser = await chromium.launch({ headless: false });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });

  const pw = page.locator('input[type=password]').first();
  if (await pw.count()) {
    await page.locator('input[type=email], input[name*=user], input[name*=email]').first().fill(user);
    await pw.fill(pass);
    await page.keyboard.press('Enter');
  }
  await page.waitForTimeout(5000);
  console.log('final url:', page.url());
  await ctx.storageState({ path: 'state.json' });
  await browser.close();
})();