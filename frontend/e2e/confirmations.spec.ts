
import { expect, test } from './guard';
import { Site } from './pages/site.page';

for (const [destination, message, action, title] of [
  ['/lista', 'Added to La Mia Lista.', 'See list', 'La Mia Lista'],
  ['/compare', 'Added to your comparison.', 'Compare', 'Compare deals'],
] as const) {
  // Traces to: L2-064.1
  test('a confirmation links the added offer to ' + destination, async ({ page }) => {
    const site = new Site(page);
    await site.open();
    await (destination === '/lista' ? site.saveBest : site.compareBest).press('Enter');
    await expect(site.confirmation).toContainText(message, { timeout: 1800 });
    await expect(site.confirmationLink).toHaveAccessibleName(action, { timeout: 1800 });
    await expect(site.confirmationLink).toHaveAttribute('href', destination);
    await expect(site.dismissToast).toBeVisible();
    await site.confirmationLink.press('Enter');
    await expect(page).toHaveURL(destination);
    await expect(site.title(title)).toHaveCount(1);
    await expect(site.toast).toHaveCount(0);
  });
}


// Traces to: L2-064.2 (part)
test('a routine confirmation stays for five seconds from the save', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.saveBest).toBeVisible();
  await page.clock.pauseAt(new Date('2026-12-27T12:01:00-05:00'));
  await site.saveBest.press('Enter');
  // Let Angular render the confirmation before measuring its lifetime.
  await page.clock.runFor(1);
  await expect(site.addedToTicket).toBeVisible({ timeout: 1500 });
  await page.clock.runFor(4999);
  await expect(site.addedToTicket).toBeVisible();
  await page.clock.runFor(1);
  await expect(site.toast).toHaveCount(0, { timeout: 1500 });
  await expect(site.saveBest).toBeFocused();
});


// Traces to: L2-064.2 (part)
test('a focused confirmation preserves its remaining time through both controls', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.saveBest).toBeVisible();
  await page.clock.pauseAt(new Date('2026-12-27T12:01:00-05:00'));
  await site.saveBest.press('Enter');
  await page.clock.runFor(1);
  await expect(site.addedToTicket).toBeVisible();
  await page.clock.runFor(2000);
  await site.confirmationLink.focus();
  await page.clock.fastForward(12000);
  await expect(site.confirmationLink).toBeFocused();
  await site.confirmationLink.press('Tab');
  await expect(site.dismissToast).toBeFocused();
  await page.clock.fastForward(12000);
  await expect(site.dismissToast).toBeFocused();
  await site.saveBest.focus();
  await page.clock.runFor(2999);
  await expect(site.addedToTicket).toBeVisible({ timeout: 1400 });
  await page.clock.runFor(1);
  // The callback expires at 3,000 ms. Angular paints its removal on the next scheduler turn.
  await page.clock.runFor(1);
  await expect(site.toast).toHaveCount(0, { timeout: 1400 });
  await expect(site.saveBest).toBeFocused();
});


// Traces to: L2-064.2 (part), L2-024.2
test('a fourth offer stays refused until dismissal or a comparison slot opens', async ({ page }) => {
  const site = new Site(page);
  await site.open();
  await expect(site.rankedRows.nth(3)).toBeVisible();
  const ids = (await site.rankedIds()).slice(0, 4);
  for (const [rank, id] of ids.entries()) {
    await site.moreForRank(rank).press('Enter');
    await site.rowCompare(id!).press('Enter');
  }
  await expect(site.refusal).toHaveText('You can compare three offers. Remove one first.');
  await page.clock.fastForward(20000);
  await expect(site.refusal).toBeVisible();
  await site.dismissRefusal.press('Enter');
  await expect(site.refusal).toHaveCount(0);
  await site.rowCompare(ids[3]!).press('Enter');
  await expect(site.refusal).toBeVisible();
  await site.compareBest.press('Enter');
  await expect(site.refusal).toHaveCount(0);
  expect(await site.savedComparison()).toHaveLength(2);
});

// Traces to: L2-064.2 (part), L2-026.6
test('a full list warning survives three other confirmations and a timeout', async ({ page, context }) => {
  const site = new Site(page);
  const saved = ['foodbasics-selection-spring-24x500-329', ...Array.from({ length: 29 }, (_, i) => 'retired-' + i)];
  await site.openTicket(saved);
  await page.goto('/');
  await site.moreForRank(1).press('Enter');
  await expect(site.documentRoot).toHaveAttribute('data-offline-ready', '');
  await site.rowSave('metro-eska-spring-24x500-599').press('Enter');
  await expect(site.refusal).toContainText('La Mia Lista holds 30 offers.');
  await site.saveBest.press('Enter');
  await expect(site.alreadyOnTicket).toBeVisible();
  await site.compareBest.press('Enter');
  await expect(site.confirmation).toHaveCount(2);
  await context.setOffline(true);
  try {
    await expect(site.offlineNotice).toBeVisible();
  } finally {
    await context.setOffline(false);
  }
  await expect(site.offlineNotice).toHaveCount(0);
  await expect(site.toast).toHaveCount(3);
  await page.clock.fastForward(20000);
  await expect(site.refusal).toBeVisible({ timeout: 1600 });
  await site.dismissRefusal.click();
  await expect(site.refusal).toHaveCount(0);
  await site.rowSave('metro-eska-spring-24x500-599').press('Enter');
  await expect(site.refusal).toBeVisible();
  const other = new Site(await context.newPage());
  await other.open('/lista');
  await other.removeTicketLine.first().press('Enter');
  await expect(site.refusal).toHaveCount(0);
  await other.page.close();
});


for (const colorScheme of ['light', 'dark'] as const) {
  // Traces to: L2-064.3, L2-047.2 (part)
  test('a confirmation avoids tabs and a moving focused control in ' + colorScheme, async ({ page }) => {
    const site = new Site(page);
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 360, height: 640 });
    await site.open();
    await expect(site.saveBest).toBeVisible();
    await site.waitForLeaderboard();
    await site.revealCalculator();
    await site.saveBest.scrollIntoViewIfNeeded();
    await page.clock.pauseAt(new Date('2026-12-27T12:01:00-05:00'));
    await site.saveBest.press('Enter');
    await page.clock.runFor(32);
    await expect(site.visibleToasts).toHaveCount(1, { timeout: 1600 });
    const clear = async () => {
      // Scroll/resize events arrive on browser frames. Let Angular render each change on the paused clock.
      await expect.poll(async () => {
        await page.clock.runFor(32);
        return site.toastClearance();
      }).toEqual({ focused: true, tabs: true, centered: true, visible: true });
    };
    await expect(site.saveBest).toBeFocused();
    await clear();
    await site.quickChoices.first().focus();
    await expect(site.quickChoices.first()).toBeInViewport();
    await clear();
    await site.mainLinks.first().focus();
    await clear();
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 720 });
      await site.stickerPrice.scrollIntoViewIfNeeded();
      await site.stickerPrice.focus();
      await clear();
      await site.moveFocusedControlUnderStack();
      await expect(site.stickerPrice).toBeFocused();
      await clear();
    }
  });
}


// Traces to: L2-064.3, L2-064.2, L2-047.2 (part), L2-020.1 (part)
test('a drawer confirmation keeps its lifetime and moves with the active outlet', async ({ page }) => {
  const site = new Site(page);
  await page.setViewportSize({ width: 640, height: 360 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await site.open('/#radar');
  await expect(site.radarHeading).toBeFocused();
  const opener = site.radarStore(1);
  await opener.press('Enter');
  await expect(site.dossierTitle).toBeFocused();
  await site.waitForDialogPosition();
  await site.dossierSaves.first().scrollIntoViewIfNeeded();
  await page.clock.pauseAt(new Date('2026-12-27T12:01:00-05:00'));
  await site.dossierSaves.first().press('Enter');
  await page.clock.runFor(2000);
  await expect(site.toast).toHaveCount(1);
  await expect(site.dialogConfirmation).toBeInViewport({ ratio: 1 });
  await expect(site.confirmationLink).toHaveAccessibleName('See list');
  await site.confirmationLink.focus();
  await page.clock.fastForward(6000);
  await expect(site.confirmationLink).toBeFocused();
  await site.confirmationLink.press('Tab');
  await expect(site.dismissToast).toBeFocused();
  await expect(site.dismissToast).toBeInViewport({ ratio: 1 });
  await site.closeDialog.press('Enter');
  await page.clock.runFor(200);
  await expect(site.dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect(site.toast).toHaveCount(1);
  await expect(site.confirmationLink).toBeInViewport({ ratio: 1 });
  await page.clock.runFor(2900);
  await expect(site.toast).toHaveCount(0, { timeout: 1500 });
});
