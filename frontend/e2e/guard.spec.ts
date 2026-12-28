import { expect, test } from './guard';
import { Site } from './pages/site.page';

// Traces to: L2-056.3
test('the built page restricts each source in its content security policy', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.policy).toHaveCount(1);
  const policy = await site.policy.getAttribute('content');
  const directives = policy?.split(';').map((item) => item.trim().replace(/\s+/g, ' ')).filter(Boolean);
  expect(directives?.sort()).toEqual([
    "base-uri 'self'",
    "connect-src 'self'",
    "default-src 'none'",
    "font-src 'self'",
    "form-action 'none'",
    "img-src 'self' data:",
    "manifest-src 'self'",
    "object-src 'none'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
  ]);
});

/** Each breach is provoked on purpose: a guard that cannot fail proves nothing. */
const BREACHES: [string, string, RegExp][] = [
  // Traces to: L2-059.2
  ['a console error', `console.error('boom')`, /^console error: boom/],
  // Traces to: L2-059.2
  ['a console warning', `console.warn('careful')`, /^console warning: careful/],
  // Traces to: L2-059.2
  ['an uncaught error', `setTimeout(() => { throw new Error('loose') })`, /^(uncaught error|console error): .*loose/],
  // Traces to: L2-036.3
  ['a request that is not a GET', `fetch('/', { method: 'POST' }).catch(() => {})`, /^request: POST /],
  // Traces to: L2-055.1
  ['a request to another origin', `window.open('https://example.invalid/pixel')`, /^request: GET https:\/\/example\.invalid\/pixel/],
  // Traces to: L2-055.1
  ['a cookie', `document.cookie = 'visitor=1'`, /^cookie: visitor/],
  // Traces to: L2-055.3
  ['a permission request', `navigator.geolocation.getCurrentPosition(() => {})`, /^permission asked: geolocation/],
  // Traces to: L2-056.3
  ['a policy violation', `document.body.append(Object.assign(document.createElement('img'), { src: 'https://example.invalid/a.png' }))`, /^policy violation: img-src/],
];

for (const [name, breach, reported] of BREACHES) {
  test(`the guard reports ${name}`, async ({ page, context, guard }) => {
    // Nothing leaves the machine while a breach is provoked.
    await context.route('https://example.invalid/**', (route) => route.abort());
    await new Site(page).open();
    await page.evaluate(breach);
    await expect.poll(() => guard.problems()).toContainEqual(expect.stringMatching(reported));
    await guard.forget();
  });
}

test('the guard passes over what a test declares', async ({ page, guard }) => {
  guard.allow(/^console warning: expected/);
  await new Site(page).open();
  await page.evaluate(`console.warn('expected'); console.warn('unexpected')`);
  await expect.poll(() => guard.problems()).toEqual([expect.stringMatching(/^console warning: unexpected/)]);
  await guard.forget();
});
