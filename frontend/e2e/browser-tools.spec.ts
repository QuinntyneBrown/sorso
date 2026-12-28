import { expect, test } from './guard';
import { BrowserTools } from './pages/browser-tools';
import { Site } from './pages/site.page';

// Traces to: L2-060.1
for (const mode of ['normal', 'absent', 'reject-compare'] as const) {
  test(`assistant discovery keeps shopping usable with ${mode} registration`, async ({ page }) => {
    const tools = new BrowserTools(page);
    await tools.install(mode);
    const site = new Site(page);
    await site.open();
    await expect(site.heroPrice).toHaveText('$0.27');
    const expected = [
      ['search_water_offers', true], ['compare_water_offers', true], ['save_water_offer', false],
    ];
    expect(await tools.registrations()).toEqual(mode === 'absent' ? []
      : expected.filter(([name]) => mode === 'normal' || name !== 'compare_water_offers'));
    expect(await tools.calls()).toEqual([]);
    expect(await tools.saved()).toBeNull();
  });
}
