import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

/** Every locator and action the journeys use. */
export class Site {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** The market is judged on one known day, whatever day the tests run. */
  async open(path = '/', now = '2026-12-27T12:00:00-05:00') {
    await this.page.clock.install({ time: new Date(now) });
    return this.page.goto(path);
  }

  title = (name: string) => this.page.getByRole('heading', { level: 1, name });
  get saveBest() { return this.hero.getByRole('button', { name: /^(Add|Saved) to (La Mia Lista|list)/i }); }
  get ticketStore() { return this.page.getByTestId('ticket-store'); }
  get emptyTicket() { return this.page.getByTestId('lista-empty'); }
  get removeTicketLine() { return this.page.getByRole('button', { name: /^Remove .* from La Mia Lista/ }); }
  get compareBest() { return this.hero.getByRole('button', { name: /^Compare/ }); }
  get compareLink() { return this.page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /^Compare/ }); }
  get toast() { return this.page.locator('app-toast'); }
  get themeToggle() { return this.page.getByRole('button', { name: /^Theme:/ }); }
  get documentRoot() { return this.page.locator('html'); }
  get policy() { return this.page.locator('head meta[http-equiv="Content-Security-Policy" i]'); }
  get dollar() { return this.page.getByRole('region', { name: 'One dollar buys' }); }
  get bottleRow() { return this.dollar.locator('.dollar__row'); }
  get dollarNumber() { return this.dollar.locator('.dollar__n'); }
  get pendingBottles() { return this.dollar.locator('.dollar__bottle--due'); }
  get bottleGroups() { return this.dollar.getByRole('img'); }
  get bottles() { return this.dollar.locator('.dollar__bottle'); }
  get bottleFill() { return this.bottles.last().locator('clipPath rect'); }
  async omitSecondStillFlyer() {
    await this.page.route('**/data/catalog.*.json', async (route) => {
      const json = await (await route.fetch()).json();
      json.offers = json.offers.filter((offer: { id: string }) => offer.id !== 'metro-eska-spring-24x500-599');
      await route.fulfill({ json });
    });
  }

  async dollarLayoutProblems() {
    return this.dollar.evaluate(async (section) => {
      await document.fonts.ready;
      const selectors = '.dollar__say, .dollar__n, .dollar__bottle, .dollar__who p, .dollar__note';
      const parts = [...section.querySelectorAll(selectors)].map((el) => ({
        name: el.getAttribute('class') || el.tagName, box: el.getBoundingClientRect(),
      }));
      const errors: string[] = [];
      for (const [i, { name, box }] of parts.entries()) {
        if (!box.width || !box.height || box.left < 0 || box.right > innerWidth) errors.push(name + ' clipped');
        for (const other of parts.slice(i + 1)) {
          if (box.left < other.box.right && box.right > other.box.left &&
              box.top < other.box.bottom && box.bottom > other.box.top) {
            errors.push(name + ' overlaps ' + other.name);
          }
        }
      }
      return errors;
    });
  }

  get dollarSources() { return this.dollar.getByRole('link', { name: /^Source for/ }); }
  get hero() { return this.page.getByTestId('hero'); }
  get shelfTip() { return this.page.getByTestId('hero-shelf'); }
  get heroPrice() { return this.page.getByTestId('hero-price'); }
  get distance() { return this.page.getByRole('combobox', { name: 'Max driving distance' }); }
  get distanceOptions() { return this.distance.getByRole('option'); }
  get openFilters() { return this.page.getByRole('button', { name: /^All filters( |$)/ }); }
  get rowStores() { return this.page.locator('app-leaderboard').getByTestId('store').filter({ visible: true }); }
  get storeFilter() { return this.page.getByRole('combobox', { name: 'Store', exact: true }); }
  get storeChoices() { return this.storeFilter.getByRole('option'); }
  get unpricedChoice() { return this.storeFilter.getByRole('option', { name: 'Costco Wholesale (0)' }); }
  get recoveryChoices() { return this.noMatches.getByRole('button', { name: /^Drop / }); }
  get resultsHeading() { return this.page.getByRole('heading', { name: 'Water price leaderboard' }); }
  get rankedRows() { return this.page.getByRole('list', { name: 'Offers', exact: true }).getByRole('listitem'); }
  get rankedPrices() { return this.rankedRows.getByTestId('amount'); }
  rankedIds = () => this.rankedRows.evaluateAll((rows) => rows.map((row) => row.getAttribute('data-offer')));
  get sortBy() { return this.page.getByRole('combobox', { name: 'Sort by' }); }
  get visibleOffers() { return this.page.locator('app-leaderboard [data-offer]').filter({ visible: true }); }
  visibleIds = () => this.visibleOffers.evaluateAll((rows) => rows.map((row) => row.getAttribute('data-offer')));
  scoreList = (kind: 'Still' | 'Sparkling') => this.page.getByRole('list', { name: `${kind} water by score` });
  scores = (kind: 'Still' | 'Sparkling') => this.scoreList(kind).getByTestId('score').filter({ visible: true });
  ranks = (kind: 'Still' | 'Sparkling') => this.scoreList(kind).getByTestId('rank').filter({ visible: true });
  get shelfSources() { return this.shelfTip.getByRole('link', { name: /^Source for/ }); }
  get shelfCalls() { return this.shelfTip.getByRole('link', { name: /^Call / }); }
  get shelfStores() { return this.shelfTip.getByRole('button', { name: /^About the store/ }); }
  get closeDialog() { return this.dialog.getByRole('button', { name: 'Close', exact: true }); }
  get offlineNotice() { return this.page.getByText('You are offline.', { exact: true }); }
  get calculatorRegion() { return this.page.locator('#calculator'); }
  get stickerPrice() { return this.page.getByLabel('Price ($)'); }
  async revealCalculator() {
    // Angular can replace the placeholder as soon as it intersects. Scroll in one DOM operation.
    await this.calculatorRegion.evaluate((region) => region.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await this.stickerPrice.waitFor({ state: 'visible' });
  }
  async waitForLeaderboard() {
    await this.page.locator('app-leaderboard [data-drawn="true"]').waitFor({ state: 'attached' });
  }
  async revealRadar() {
    // The deferred price rows above can move the placeholder before it intersects.
    await this.waitForLeaderboard();
    await this.page.locator('#radar').evaluate((region) => region.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await this.radarRows.first().waitFor({ state: 'visible' });
  }
  get heroScore() { return this.hero.getByRole('button', { name: /^Il Sorso/ }); }
  get scoreTotal() { return this.dialog.getByTestId('score-total'); }
  get heroSaving() { return this.hero.getByTestId('hero-saving'); }
  get heroTerms() { return this.hero.getByTestId('hero-terms'); }
  get lastDeal() { return this.hero.getByTestId('hero-lapsed'); }
  get previousPrice() { return this.lastDeal.locator('s'); }
  get revealLapsed() { return this.hero.getByRole('button', { name: 'Show expired and stale offers' }); }
  get lapsedList() { return this.page.getByRole('list', { name: 'Expired and stale offers' }); }
  get lapsedRows() { return this.lapsedList.locator(':scope > li'); }
  get heroStore() { return this.hero.getByTestId('hero-store'); }
  get heroProduct() { return this.hero.getByTestId('hero-product'); }
  get heroDrive() { return this.hero.getByTestId('hero-drive'); }
  get heroCountdown() { return this.hero.getByTestId('hero-countdown'); }
  get heroSource() { return this.hero.getByTestId('hero-verified').getByRole('link'); }
  get heroUnit() { return this.hero.getByTestId('hero-unit'); }
  get heroFacts() { return this.hero.getByTestId('hero-facts'); }
  get heroDirections() { return this.hero.getByRole('link', { name: /^Get directions to .* in Google Maps$/ }); }
  get heroDossier() { return this.hero.getByRole('button', { name: /^Store dossier/ }); }
  get heroCard() { return this.hero.getByRole('link', { name: /^Deal card/ }); }
  get heroProof() { return this.hero.getByTestId('hero-verified').getByRole('button', { name: /^Proof/ }); }
  rowPack = (index: number, text: string) => this.rankedRows.nth(index).getByText(text).filter({ visible: true });
  get rowDetails() { return this.visibleOffers.getByTestId('detail'); }
  moreForRank = (index: number) => this.rankedRows.nth(index).getByRole('button', { name: /^More/ });
  get rejectedNotice() { return this.page.getByText(/offers? could not be shown/); }
  get catalogPreload() { return this.page.locator('head link[rel="preload"][as="fetch"]'); }
  /** Every figure the home page derives from the catalog: the winner, the dollar, the board and the radar. */
  async homeFigures() {
    await this.settle();
    await this.showAllRanked.click();
    await this.showAllUnranked.click();
    await this.revealRadar();
    await this.settle();
    const parts = [this.hero, this.dollar, this.page.locator('#prices'), this.page.locator('#radar')];
    return Promise.all(parts.map((part) => part.innerText()));
  }
  get leadingPrice() { return this.rankedRows.first().getByTestId('price'); }
  leadingUnit = (name: string) => this.leadingPrice.getByText(name, { exact: true });
  get dossierWinner() { return this.dialog.getByRole('listitem').filter({ hasText: 'Selection Spring Water' }); }
  offerRow = (id: string) => this.page.locator(`app-leaderboard [data-offer="${id}"]`);
  rowAmount = (id: string) => this.offerRow(id).getByTestId('amount');
  rowRank = (id: string) => this.offerRow(id).getByTestId('rank');
  rowScore = (id: string) => this.offerRow(id).getByTestId('score');
  waterTrack = (id: string) => this.offerRow(id).getByRole('img', { name: /^One dollar buys/ });
  waterFill = (id: string) => this.waterTrack(id).locator('.offer-row__water');
  async waterPercent(id: string) {
    const track = (await this.waterTrack(id).boundingBox())!;
    const fill = (await this.waterFill(id).boundingBox())!;
    return Math.round(100 * fill.width / track.width);
  }
  get showAllRanked() { return this.page.getByRole('button', { name: /^Show all \d+ ranked offers$/ }); }
  get priceRanks() { return this.rankedRows.getByTestId('rank'); }
  rankedStore = (index: number) => this.rankedRows.nth(index).getByRole('button', { name: /store dossier/ });
  get showAllUnranked() { return this.page.getByRole('button', { name: /^Show all \d+ unranked offers$/ }); }
  get unrankedRows() { return this.page.getByRole('list', { name: 'Listed, not ranked' }).getByRole('listitem'); }
  unrankedStore = (index: number) => this.unrankedRows.nth(index).getByRole('button', { name: /store dossier/ });
  get waterKind() { return this.page.getByRole('combobox', { name: 'Still or sparkling' }); }
  get noCurrent() { return this.page.getByRole('region', { name: 'No current offers' }); }
  get lapsedToggle() { return this.page.getByRole('button', { name: /^(Show|Hide) \d+ expired and stale offers$/ }); }
  get lapsedBadges() { return this.lapsedList.locator('.flag--lapsed'); }
  get lapsedIcons() { return this.lapsedBadges.locator('svg[aria-hidden="true"]'); }
  get lapsedRanks() { return this.lapsedList.getByTestId('rank'); }
  get lapsedScores() { return this.lapsedList.getByTestId('score'); }
  get upcomingToggle() { return this.page.getByRole('button', { name: /^(Show|Hide) \d+ offers? starting soon$/ }); }
  get upcomingList() { return this.page.getByRole('list', { name: 'Starting soon' }); }
  get upcomingHeading() { return this.page.getByRole('heading', { name: 'Starting soon' }); }
  get staleBanner() { return this.page.getByRole('status').filter({ has: this.staleNotice }); }
  get staleButtons() { return this.staleBanner.getByRole('button'); }
  rowSave = (id: string) => this.offerRow(id).getByRole('button', { name: /^(Add|Saved) to La Mia Lista/ });
  rowCompare = (id: string) => this.offerRow(id).getByRole('button', { name: /^Compare/ });
  rowDeal = (id: string) => this.offerRow(id).getByRole('link', { name: /^Deal card/ });
  rowExplain = (id: string) => this.offerRow(id).getByRole('button', { name: /how this is scored/i });
  get labelFilter() { return this.page.getByRole('combobox', { name: 'Whose brand' }); }
  get unitNotice() { return this.page.locator('app-unit-switcher [aria-live="polite"]'); }
  get unitTabStops() { return this.page.getByRole('radiogroup', { name: 'Price unit' }).locator('[tabindex="0"]'); }
  watchUnitNotices() {
    return this.unitNotice.evaluateHandle((region) => {
      const messages: string[] = [];
      new MutationObserver(() => messages.push(region.textContent!.trim()))
        .observe(region, { childList: true, characterData: true, subtree: true });
      return messages;
    });
  }
  get comparedUnit() { return this.page.locator('app-comparison-table [data-attribute="unit"]'); }
  get firstSavedPrice() { return this.page.getByRole('list', { name: 'Saved offers' }).locator('.ticket__price').first(); }
  get dealPrice() { return this.page.getByTestId('deal-price'); }
  get guidePrice() { return this.page.getByRole('figure', { name: 'Know your pack' }).locator('.packs__price').first(); }
  get chatPrices() { return this.answer.locator('.chat__price'); }
  get radarAmount() { return this.radarBest.locator('.banco__amount'); }
  get radarUnit() { return this.radarBest.locator('.banco__what'); }
  get comparisonProducts() { return this.page.locator('app-comparison-table [data-attribute="product"] [data-column]'); }
  comparisonIds = () => this.comparisonProducts.evaluateAll((cells) => cells.map((cell) => cell.getAttribute('data-column')));
  savedComparison = () => this.page.evaluate(() => JSON.parse(localStorage.getItem('sorso.v1.compare')!).value as string[]);
  removeCompared = (id: string) => this.page.locator(`[data-remove="${id}"]`);
  get undoComparison() { return this.toast.getByRole('button', { name: 'Undo' }); }
  async openComparison(ids: string[], now?: string) {
    await this.page.addInitScript((selection) => {
      localStorage.setItem('sorso.v1.compare', JSON.stringify({ v: 1, value: selection }));
    }, ids);
    await this.open('/compare', now);
  }
  async compareFirstThree() {
    await this.open();
    await this.rankedRows.nth(2).waitFor();
    const ids = (await this.rankedIds()).slice(0, 3);
    for (const [index, id] of ids.entries()) {
      await this.moreForRank(index).press('Enter');
      await this.rowCompare(id!).press('Enter');
    }
    await this.page.goto('/compare');
    await this.comparisonProducts.nth(2).waitFor();
  }
  get clearComparison() { return this.page.getByRole('button', { name: 'Clear comparison' }); }
  get emptyCompareLink() { return this.page.getByRole('link', { name: 'Go to the leaderboard' }); }
  get suggestions() { return this.page.locator('[data-suggestion]'); }
  suggestion = (id: string) => this.page.locator(`[data-suggestion="${id}"]`);
  suggestedIds = () => this.suggestions.evaluateAll((items) => items.map((item) => item.getAttribute('data-suggestion')));
  suggestionItem = (id: string) => this.page.getByRole('listitem').filter({ has: this.suggestion(id) });
  suggestionSource = (id: string) => this.suggestionItem(id).getByRole('link', { name: /^Source for/ });
  get droppedComparison() { return this.page.getByRole('status').filter({ hasText: 'removed from your comparison' }); }
  comparedFact = (key: string, id: string) => this.page.locator(`app-comparison-table [data-attribute="${key}"] [data-column="${id}"]`);
  comparedSource = (id: string) => this.comparedFact('proof', id).getByRole('link', { name: /^Source for/ });
  comparisonVessel = (id: string) => this.comparedFact('water-level', id).getByRole('img');
  comparisonFill = (id: string) => this.comparisonVessel(id).evaluate(el => (el as HTMLElement).style.getPropertyValue('--fill'));
  vesselLabelFits = (id: string) => this.comparisonVessel(id).evaluate((vessel) => {
    const label = vessel.querySelector('.vessel__label')!.getBoundingClientRect();
    const wave = vessel.querySelector('.vessel__crest')!.getBoundingClientRect();
    const glass = vessel.getBoundingClientRect();
    return label.top >= glass.top && label.bottom <= glass.bottom &&
      (label.bottom <= wave.top || label.top >= wave.bottom);
  });
  get emptyCompareTitle() { return this.page.getByRole('heading', { name: 'Nothing to compare yet' }); }
  get comparePrompt() { return this.page.getByRole('status').filter({ hasText: 'A comparison needs two offers.' }); }
  get comparisonStores() { return this.page.locator('app-comparison-table th[scope="col"]'); }
  async comparisonMisalignments(keys: string[]) {
    return this.page.locator('app-comparison-table table').evaluate(async (table, keys) => {
      await document.fonts.ready;
      const boxes = (selector: string) => Array.from(table.querySelectorAll(selector), cell => cell.getBoundingClientRect());
      const stores = boxes('th[scope="col"]');
      return keys.filter((key) => {
        const cells = boxes(`[data-attribute="${key}"] [data-column]`);
        return cells.length !== stores.length || cells.some((cell, i) =>
          cell.width <= 0 || cell.height <= 0 || Math.abs(cell.left - stores[i].left) > 1 ||
          Math.abs(cell.right - stores[i].right) > 1 || Math.abs(cell.top - cells[0].top) > 1 ||
          Math.abs(cell.bottom - cells[0].bottom) > 1 || (i > 0 && cells[i - 1].right > cell.left + 1));
      });
    }, keys);
  }
  get ticketStubs() { return this.page.getByTestId('ticket-stub'); }
  get ticketLows() { return this.page.locator('.ticket__flag'); }
  async openTicket(ids: string[], now?: string) {
    await this.page.addInitScript((selection) => {
      if (localStorage.getItem('sorso.v1.lista') !== null) return;
      const value = selection.map(id => ({ id, addedAt: '2026-12-27T17:00:00.000Z' }));
      localStorage.setItem('sorso.v1.lista', JSON.stringify({ v: 1, value }));
    }, ids);
    await this.open('/lista', now);
  }
  get ticketLines() { return this.page.getByRole('list', { name: 'Saved offers' }).getByRole('listitem'); }
  ticketWarning = (index: number) => this.ticketLines.nth(index).getByText('Not a current price.', { exact: true });
  get shelfAlternatives() { return this.page.getByTestId('shelf-alternative'); }
  shelfSource = (index: number) => this.shelfAlternatives.nth(index).getByRole('link', { name: /^Source for/ });
  get ticketUndo() { return this.page.getByTestId('lista-removed').getByRole('button', { name: 'Undo' }); }
  ticketIds = () => this.ticketLines.locator('[data-remove]').evaluateAll(rows => rows.map(row => row.getAttribute('data-remove')));
  get removeUnlisted() { return this.ticketLines.getByRole('button', { name: 'Remove the offer no longer listed' }); }
  savedTicket = () => this.page.evaluate(() =>
    JSON.parse(localStorage.getItem('sorso.v1.lista')!).value as { id: string; addedAt: string }[],
  );
  get browseFromTicket() { return this.emptyTicket.getByRole('link', { name: 'Browse the leaderboard' }); }
  get addedToTicket() { return this.page.getByRole('status').filter({ hasText: 'Added to La Mia Lista.' }); }
  get alreadyOnTicket() { return this.page.getByRole('status').filter({ hasText: 'Already on La Mia Lista.' }); }
  get shareDeal() { return this.page.locator('[data-share]'); }
  async captureShares(outcome: 'shared' | 'cancelled' | 'failed' = 'shared') {
    await this.page.addInitScript((outcome) => {
      const shares: ShareData[] = [];
      Object.assign(window, { shares });
      Object.defineProperty(navigator, 'share', { configurable: true, value: async (data: ShareData) => {
        shares.push(data);
        if (outcome !== 'shared') throw new DOMException('Share sheet closed', outcome === 'cancelled' ? 'AbortError' : 'DataError');
      } });
    }, outcome);
  }
  sharedDeals = () => this.page.evaluate(() => (window as Window & { shares?: ShareData[] }).shares ?? []);
  get dealCard() { return this.page.getByRole('article'); }
  get saveDeal() { return this.dealCard.getByRole('button', { name: /^(Add|Saved) to (La Mia Lista|list)/ }); }
  get compareDeal() { return this.dealCard.getByRole('button', { name: /^Compar(e|ing)\b/ }); }
  get copyDeal() { return this.dealCard.getByRole('button', { name: 'Copy deal text' }); }
  get copiedNotice() { return this.page.getByRole('status').filter({ hasText: 'Copied.' }); }
  get manualDealText() { return this.dialog.getByRole('textbox', { name: 'Deal text' }); }
  async captureClipboard(outcome: 'copied' | 'denied' | 'absent' | 'deny-second' = 'copied') {
    await this.page.addInitScript((outcome) => {
      const copies: string[] = [];
      Object.assign(window, { copies });
      const clipboard = outcome === 'absent' ? undefined : {
        writeText: async (text: string) => {
          if (outcome === 'denied' || (outcome === 'deny-second' && copies.length)) throw new DOMException('Clipboard denied', 'NotAllowedError');
          copies.push(text);
        },
      };
      Object.defineProperty(navigator, 'clipboard', { value: clipboard, configurable: true });
    }, outcome);
  }
  copiedDeals = () => this.page.evaluate(() => (window as Window & { copies?: string[] }).copies ?? []);
  selectionMatchesDeal = () => this.manualDealText.evaluate((node: HTMLTextAreaElement) =>
    node.selectionStart === 0 && node.selectionEnd === node.value.length && node.value.length > 0,
  );
  disableSharing = () => this.page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
  });
  get dealWarning() { return this.dealCard.getByRole('alert'); }
  get currentOffers() { return this.page.getByRole('link', { name: 'See current offers' }); }
  get guideLinks() { return this.page.getByRole('navigation', { name: 'Guide topics' }).getByRole('link'); }
  get guideHeadings() { return this.page.locator('app-guide-page article[id]').getByRole('heading', { level: 2 }); }
  guideTopicIds = () => this.page.locator('app-guide-page article[id]').evaluateAll(items => items.map(item => item.id));
  get topicButtons() { return this.guideHeadings.getByRole('button'); }
  guideBody = (id: string) => this.page.locator(`app-guide-page #${id}-body`);
  guideAvailability = (id: string) => this.guideBody(id).getByTestId('availability');
  topicSource = (id: string) => this.guideAvailability(id).getByRole('link');
  get guidePacks() { return this.page.getByRole('figure', { name: 'Know your pack' }).getByRole('listitem'); }
  packSource = (i: number) => this.guidePacks.nth(i).getByRole('link');
  guideCitation = (id: string, words: string) => this.guideBody(id).locator('p').filter({ hasText: words }).getByRole('link');
  get guideRetry() { return this.page.locator('app-guide-page').getByRole('button', { name: 'Retry' }); }
  get chatStoreSource() { return this.answer.last().getByRole('link', { name: 'Store listing' }); }
  get chatStoreDetails() { return this.answer.last().getByRole('link', { name: 'Store details' }); }
  get chatPriceSource() { return this.answer.last().getByRole('link', { name: /Checked on/ }).first(); }
  get chatOffers() { return this.answer.last().locator('.chat__offer'); }
  get questionBox() { return this.page.getByRole('textbox', { name: 'Ask about water' }); }
  get chatExamples() { return this.page.locator('app-chat-page .chat__starter'); }
  get chatPrivacy() { return this.page.locator('app-chat-page form').getByRole('status'); }
  get downloadModel() { return this.page.getByRole('button', { name: 'Download Gemini Nano' }); }
  get downloadProgress() { return this.page.getByRole('progressbar', { name: 'Gemini Nano download' }); }
  get stopDownload() { return this.page.getByRole('button', { name: 'Stop download' }); }
  get compareInChat() { return this.answer.last().getByRole('button', { name: 'Compare the top two' }); }
  get checkInChat() { return this.answer.last().getByRole('button', { name: 'Check again' }); }
  get sendQuestion() { return this.page.getByRole('button', { name: 'Send question' }); }
  get newChat() { return this.page.getByRole('button', { name: 'New chat' }); }
  get chatQuestions() { return this.page.getByRole('log', { name: 'Conversation' }).locator('.chat__question'); }
  get stopQuestion() { return this.page.getByRole('button', { name: 'Stop', exact: true }); }
  get retryQuestion() { return this.page.getByRole('button', { name: 'Try again' }); }
  get useBasic() { return this.page.getByRole('button', { name: 'Use basic search' }); }
  get questionMarkup() { return this.chatQuestions.locator('b'); }
  dealSource = (item: string) => this.dealCard.getByRole('link', { name: 'Source for ' + item, exact: true });
  get pricesFromMissingPage() { return this.page.getByRole('link', { name: 'Go to the prices', exact: true }); }
  outboundLinks = () => this.page.locator('a[href]').evaluateAll(anchors =>
    (anchors as HTMLAnchorElement[]).filter(link => link.origin !== location.origin).map(link => ({
      href: link.getAttribute('href')!, rel: [...link.relList].sort(), target: link.target,
    })));
  get catalogMarkup() { return this.page.locator('[data-fixture-label]'); }
  get allStoresFromMissing() { return this.page.getByRole('link', { name: 'See all stores', exact: true }); }
  get chatCardEvidence() { return this.chatOffers.locator('.chat__proof a'); }
  get dossierSources() { return this.dialog.getByRole('link', { name: /^Store source/ }); }
  async privilegedControls() {
    return this.page.locator('form, input, button, a, [role=button], [formaction]').evaluateAll(nodes => {
      const found = new Set<string>();
      for (const node of nodes) {
        if (node.matches('input[type=file]')) found.add('upload');
        if (node.matches('input[type=password], [autocomplete*=password], [autocomplete=username]') ||
          /\b(?:sign in|log in|sign up|register|admin(?:istrator)?)\b/i.test(
            [node.getAttribute('aria-label'), node.getAttribute('href'), node.textContent].join(' '))) found.add('account');
        if (node.matches('[formaction], form[action], form[method=post]')) found.add('server form');
        // A synthetic event exercises the local handler without actually submitting the form.
        if (node instanceof HTMLFormElement && node.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))) {
          found.add('uncancelled submit');
        }
      }
      return [...found].sort();
    });
  }
  get radarMap() { return this.page.getByRole('group', { name: /^Map of stores checked/ }); }
  get pins() { return this.radarMap.getByRole('button'); }
  pinCircles = (i: number) => this.pins.nth(i).locator('circle:not(.pin__halo)');
  pinDiamond = (i: number) => this.pins.nth(i).locator('path[stroke-dasharray]');
  radarStore = (i: number) => this.radarRows.nth(i).getByRole('button');
  get radarIntro() { return this.page.locator('#radar .lede'); }
  get mapLabels() { return this.radarMap.locator('text:not(.pin__number)'); }
  pinPositions = () => this.pins.evaluateAll(pins => pins.map(pin => {
    const { e, f } = (pin as SVGGElement).transform.baseVal.getItem(0).matrix;
    return { x: e, y: f };
  }));
  get radarHeading() { return this.page.getByRole('heading', { name: 'Store radar' }); }
  get dossierTitle() { return this.dialog.getByRole('heading', { level: 2 }); }
  get appleDirections() { return this.dialog.getByRole('link', { name: /in Apple Maps$/ }); }
  get googleDirections() { return this.dialog.getByRole('link', { name: /in Google Maps$/ }); }
  get body() { return this.page.locator('body'); }
  async clickBackdrop() { await this.waitForDialogPosition(); await this.page.mouse.click(3, 3); }
  get dossierPhone() { return this.dialog.locator('a[href^="tel:"]'); }
  dossierFact = (name: string) => this.dialog.getByTestId('fact-' + name).locator('dd');
  dossierSection = (name: string) => this.dialog.getByRole('region', { name, exact: true });
  dossierOffers = (name = 'Water offers here') => this.dossierSection(name).getByRole('listitem');
  dossierOffer = (id: string) => this.dialog.locator('[data-offer="' + id + '"]');
  dossierOfferSource = (id: string) => this.dossierOffer(id).getByRole('link', { name: /^Source for/ });
  get dossierAmounts() { return this.dialog.locator('.store-offers__item .figure'); }
  get dossierSaves() { return this.dialog.getByRole('button', { name: /^Add to La Mia Lista/ }); }
  get unsavedNotice() { return this.page.getByTestId('unsaved-notice'); }
  get storageReset() { return this.page.getByTestId('storage-notice'); }
  get dismissUnsaved() { return this.unsavedNotice.getByRole('button', { name: 'Dismiss notice' }); }
  get listaLink() { return this.page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /La Mia Lista/i }); }
  get placeholders() { return this.page.getByTestId('skeleton'); }
  get homeBusy() { return this.page.locator('app-home [aria-busy=true]'); }
  homeStatus = (text: string) => this.page.getByRole('status').filter({ hasText: text });
  async holdCatalog() {
    const gate = Promise.withResolvers<void>();
    await this.page.route('**/data/catalog.*.json', async route => {
      await gate.promise;
      await route.continue();
    });
    const loading = this.open();
    return async () => {
      gate.resolve();
      await loading;
    };
  }

  async watchLayout() {
    const measurement = await this.page.evaluateHandle(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      let total = 0;
      const observer = new PerformanceObserver(records => {
        for (const item of records.getEntries()) total += (item as PerformanceEntry & { value: number }).value;
      });
      observer.observe({ type: 'layout-shift' });
      return () => {
        observer.disconnect();
        return total;
      };
    });
    return () => measurement.evaluate(read => read());
  }
  get checkWhileLoading() { return this.page.getByRole('button', { name: 'Check a sticker price now' }); }
  get localPrice() { return this.page.getByRole('textbox', { name: 'Sticker price $' }); }
  get localPack() { return this.page.getByRole('combobox', { name: 'Pack', exact: true }); }
  get localResult() { return this.page.getByTestId('sticker-sum'); }
  get loadAlert() { return this.page.locator('app-load-error').getByRole('alert'); }
  get retryLoad() { return this.page.locator('app-load-error').getByRole('button', { name: 'Retry', exact: true }); }
  get failedSection() { return this.page.locator('app-section-error').getByRole('alert'); }
  get retrySection() { return this.failedSection.getByRole('button', { name: 'Try again' }); }
  rowNotRated = (id: string) => this.offerRow(id).getByRole('button', { name: /^Not rated/ });
  dossierAmount = (id: string) => this.dossierOffer(id).locator('.figure');
  dossierDeal = (id: string) => this.dossierOffer(id).getByRole('link', { name: /^Deal card/ });
  get pageContainer() { return this.page.getByRole('main').locator('.container').first(); }
  get canvas() { return this.page.locator('body'); }
  get header() { return this.page.getByRole('banner'); }
  get headerBar() { return this.header.locator('.header__in'); }
  get homeLink() { return this.header.getByRole('link', { name: 'sorso home' }); }
  get wordmark() { return this.homeLink.locator('svg'); }
  get mainNavigation() { return this.page.getByRole('navigation', { name: /^Main/ }); }
  get mainLinks() { return this.mainNavigation.getByRole('link'); }
  get headerLinks() { return this.header.getByRole('navigation', { name: 'Main' }).getByRole('link'); }
  get activeDestination() { return this.mainNavigation.locator('a[aria-current="page"]'); }
  activeUnderline = () => this.activeDestination.evaluate(link => getComputedStyle(link, '::after').transform);
  get footer() { return this.page.getByRole('contentinfo'); }
  activeTabMark = () => this.activeDestination.evaluate(link => getComputedStyle(link, '::before').height);
  get unitLabels() { return this.header.locator('.unit-switch__label'); }
  get selectedUnitLabel() { return this.header.locator('.unit-switch__input:checked + .unit-switch__label'); }
  get themeSun() { return this.themeToggle.locator('.theme-toggle__sun'); }
  get themeMoon() { return this.themeToggle.locator('.theme-toggle__moon'); }
  get footerMark() { return this.footer.locator('.footer__mark'); }
  get buildLine() { return this.footer.getByTestId('build-line'); }
  get buildRevision() { return this.page.locator('meta[name="build-revision"]'); }
  get skipLink() { return this.page.getByRole('link', { name: 'Skip to the content' }); }
  get mainContent() { return this.page.getByRole('main'); }
  get sortDock() { return this.page.getByRole('group', { name: 'Sort and filter' }); }
  async clippedLabels() {
    return this.page.locator('a, button, label, h1, h2, h3, .dollar__n, .dollar__say').evaluateAll(labels =>
      labels.filter(el => el.clientWidth > 1 && el.scrollWidth > el.clientWidth + 1)
        .map(el => el.textContent?.trim().slice(0, 60)));
  }
  get applyFilterSheet() { return this.dialog.getByRole('button', { name: /^Show [0-9]/ }); }
  async smallTargets() {
    return this.page.locator('a[href], button, input, select, textarea, summary, [role=button]')
      .filter({ visible: true }).evaluateAll(nodes => nodes.flatMap(node => {
        const { width, height } = node.getBoundingClientRect();
        return Math.min(width, height) < 24 ? [node.outerHTML.slice(0, 90)] : [];
      }));
  }
  get sortAnnouncement() { return this.page.locator('app-leaderboard p.visually-hidden[aria-live]'); }

  async unmarkedItalian() {
    return this.canvas.evaluate(root => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const misses = new Set<string>();
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? '';
        if (/\b(La Mia Lista|Il Sorso|banco|Lista)\b/.test(text) &&
            node.parentElement?.closest('[lang]')?.getAttribute('lang') !== 'it') misses.add(text.trim());
      }
      return [...misses];
    });
  }
  get priceScene() { return this.hero.locator('.hero__scene'); }
  get priceReflection() { return this.priceScene.locator('.hero__digits--sea'); }
  get surfaceLine() { return this.priceScene.locator('.hero__crest'); }
  get sceneBottles() { return this.priceScene.locator('image'); }
  get heroWords() { return this.hero.locator('.hero__words'); }
  get heroPack() { return this.heroWords.locator('.hero__store'); }
  get heroToBoard() { return this.hero.getByRole('link', { name: 'Compare prices', exact: true }); }
  get heroActions() { return this.hero.locator('.depth__links'); }
  get heroEvidence() { return this.hero.getByRole('region', { name: 'About the best buy' }); }
  get seeWhy() { return this.hero.getByRole('link', { name: 'See why', exact: true }); }
  get emptyBottle() { return this.hero.locator('.dry__art'); }
  get currentFromDry() { return this.hero.getByRole('link', { name: 'See what is current' }); }
  get stickerFromDry() { return this.hero.getByRole('button', { name: 'Check a sticker price', exact: true }); }
  async watchWaterline() {
    await this.page.addInitScript(() => {
      let changes = 0;
      new MutationObserver(records => {
        for (const record of records) {
          if (record.target instanceof Element && record.target.matches('.hero__crest')) changes++;
        }
      }).observe(document, { subtree: true, attributes: true, attributeFilter: ['d'] });
      Object.assign(window, { crestChanges: () => changes });
    });
  }

  surfaceChanges = () => this.page.evaluate(() => (window as Window & { crestChanges(): number }).crestChanges());

  async touchSurface() {
    const box = (await this.surfaceLine.boundingBox())!;
    await this.page.mouse.click(box.x + box.width * 0.55, box.y + box.height / 2);
  }
  get coverage() { return this.page.getByTestId('catalog-summary'); }
  get resultsStatus() { return this.page.getByRole('status').filter({ has: this.count }); }
  get firstGrid() { return this.rankedRows.first().locator('.offer-row__main'); }
  get firstEvidence() { return this.rankedRows.first().locator('.offer-row__side'); }
  get firstPack() { return this.rankedRows.first().locator('.offer-row__pack'); }
  get firstSource() { return this.rankedRows.first().getByRole('link', { name: /^Source/ }); }
  get firstProof() { return this.rankedRows.first().getByRole('button', { name: /^Proof/ }); }
  offerSummaries = () => this.visibleOffers.evaluateAll(rows => rows.map(row => {
    const { top, bottom } = row.getBoundingClientRect();
    const read = (selector: string) => row.querySelector<HTMLElement>(selector)?.innerText.replace(/\s+/g, ' ').trim();
    return {
      id: row.getAttribute('data-offer'), top: top + scrollY, bottom: bottom + scrollY,
      store: read('[data-testid="store"]'), pack: read('.offer-row__pack'), rank: read('[data-testid="rank"]'),
      price: read('[data-testid="price"]'), side: read('.offer-row__side'), flag: read('.offer-row__notes .flag'),
      source: row.querySelector<HTMLAnchorElement>('.offer-row__side a')?.href,
      proof: row.querySelector('app-proof-button button')?.checkVisibility(),
    };
  }));
  get expandedFacts() { return this.rowDetails.locator('dl'); }
  get detailScore() { return this.rowDetails.getByRole('button', { name: /^Il Sorso/ }); }
  get detailStore() { return this.rowDetails.getByRole('button', { name: /^Store details/ }); }
  get dossierHost() { return this.page.locator('app-dossier'); }
  closeStoreAndFocusSave = (id: string) => this.rowSave(id).evaluate(button => {
    document.querySelector<HTMLDialogElement>('dialog[open]')!.close();
    button.focus();
  });
  rowFlags = (id: string) => this.offerRow(id).locator('.offer-row__notes .flag');
  get unrankedKey() { return this.page.getByTestId('unranked-key'); }
  get expiredHeading() { return this.page.getByRole('heading', { name: 'Expired or stale' }); }
  get unpricedList() { return this.page.getByRole('list', { name: 'Checked, no current price' }); }
  get unpricedRows() { return this.unpricedList.getByRole('listitem'); }
  get unpricedButtons() { return this.unpricedRows.getByRole('button', { name: /store dossier/ }); }
  get unpricedSources() { return this.unpricedRows.getByRole('link', { name: /^Source for/ }); }
  get auditSummary() { return this.unpricedList.locator('summary'); }
  get auditNote() { return this.unpricedList.getByTestId('audit-note'); }
  get excludedStores() { return this.page.getByTestId('radar-excluded'); }
  get regionalRow() { return this.radarRows.filter({ hasText: 'Metro' }); }
  offerStore = (id: string) => this.offerRow(id).getByRole('button', { name: /store dossier/ });
  /** Exercise the published regional status in this page only, preserving all observed facts. */
  async markRegional(id: string) {
    await this.page.route('**/data/catalog.*.json', async route => {
      const json = await (await route.fetch()).json();
      const store = json.stores.find((s: { id: string }) => s.id === id);
      store.status = 'regional_outside_mississauga';
      store.inMississauga = false;
      await route.fulfill({ json });
    });
  }

  get exampleButtons() { return this.calculatorRegion.getByRole('button', { name: /^Metro/ }); }
  get exampleSource() { return this.calculatorRegion.getByTestId('example-source'); }
  get exampleLink() { return this.exampleSource.getByRole('link'); }
  get packVolume() { return this.calculatorRegion.getByLabel('Total volume (mL)'); }
  get stickerVerdict() { return this.calculatorRegion.getByTestId('versus-hero'); }
  get dealProof() { return this.dealCard.getByRole('button', { name: /^Proof for/ }); }
  comparedScore = (id: string) => this.comparedFact('score', id).getByRole('button');
  get quickChoices() { return this.sortDock.getByRole('group', { name: 'Quick filters' }).getByRole('button'); }
  get brandChecks() { return this.dialog.getByRole('group', { name: 'Brand', exact: true }).getByRole('checkbox'); }
  get packChecks() { return this.dialog.getByRole('group', { name: 'Pack', exact: true }).getByRole('checkbox'); }
  filterCheck = (name: RegExp) => this.dialog.getByRole('checkbox', { name });
  get filterCount() { return this.dialog.getByRole('status'); }
  get sheetSelects() { return this.dialog.getByRole('combobox'); }
  get resetSheet() { return this.dialog.getByRole('button', { name: 'Clear filters' }); }
  get filtersInUse() { return this.page.getByRole('group', { name: 'Filters in use' }); }
  get removals() { return this.filtersInUse.getByRole('button', { name: /^Remove filter: / }); }
  get sheetRemovals() { return this.dialog.getByRole('group', { name: 'Filters in use' }).getByRole('button', { name: /^Remove filter: / }); }
  get clearActive() { return this.filtersInUse.getByRole('button', { name: 'Clear filters' }); }
  /** Wait for the entry slide before measuring fractional dialog coordinates. */
  async waitForDialogPosition() {
    await this.dialog.evaluate(async dialog => {
      await Promise.all(dialog.getAnimations().map(animation => animation.finished));
    });
  }
  get recoverySources() { return this.noMatches.getByRole('link'); }
  get changeFilters() { return this.noMatches.getByRole('button', { name: 'Change filters' }); }
  get sentence() { return this.page.getByRole('group', { name: 'Filter and sort', exact: true }); }
  get brand() { return this.sentence.getByRole('combobox', { name: 'Brand', exact: true }); }
  get brandChoices() { return this.brand.getByRole('option'); }
  get zeroEska() { return this.brand.getByRole('option', { name: 'Eska (0)' }); }
  get kindChoices() { return this.sentence.getByRole('combobox', { name: 'Still or sparkling' }).getByRole('option'); }
  get sentencePack() { return this.sentence.getByRole('combobox', { name: 'Pack', exact: true }); }
  get packChoices() { return this.sentencePack.getByRole('option'); }
  get zeroUnsized() { return this.sentencePack.getByRole('option', { name: 'packs with no size (0)' }); }
  get sentenceSelects() { return this.sentence.getByRole('combobox'); }
  get sortChoices() { return this.sortBy.getByRole('option'); }
  async chooseStore(value: string) {
    await this.openFilters.click();
    await this.storeFilter.selectOption(value);
    await this.applyFilterSheet.click();
  }
  async chooseLabel(value: string) {
    await this.openFilters.click();
    await this.labelFilter.selectOption(value);
    await this.applyFilterSheet.click();
  }
  async storeChoiceNames() {
    await this.openFilters.click();
    await this.storeFilter.waitFor();
    const options = await this.storeChoices.allTextContents();
    await this.closeDialog.click();
    return options;
  }
  get sheetDistance() { return this.dialog.getByRole('combobox', { name: 'Max driving distance' }); }
  get scoreWeights() { return this.dialog.getByTestId('score-weight'); }
  get scoreValues() { return this.dialog.getByTestId('score-value'); }
  get scoreFigures() { return this.scoreTotal.locator('.score__total'); }
  get scoreBars() { return this.dialog.locator('.meter'); }
  get scoreCaptions() { return this.dialog.locator('.dialog__sect .fine-print'); }
  scoreBarFractions = () => this.scoreBars.evaluateAll(bars =>
    bars.map(bar => bar.firstElementChild!.getBoundingClientRect().width / bar.getBoundingClientRect().width));
  dialogOverflow = () => this.dialog.evaluate(dialog => Math.max(0,
    ...[dialog, ...dialog.querySelectorAll<HTMLElement>('.dialog__head, .dialog__body, .dialog__sect')]
      .map(element => element.scrollWidth - element.clientWidth)));
  get unratedHeading() { return this.dialog.getByRole('heading', { name: 'Not rated' }); }
  get unratedReason() { return this.dialog.getByTestId('score-reason'); }
  get receipt() { return this.dialog.getByRole('group', { name: 'Proof of price' }); }
  get receiptPrice() { return this.receipt.locator('.receipt__price'); }
  get receiptSteps() { return this.receipt.getByRole('listitem'); }
  get receiptSource() { return this.dialog.getByRole('link', { name: /^Open the source for / }); }
  get receiptOverflow() { return this.receipt.evaluate(el => el.scrollWidth - el.clientWidth); }
  rowProof = (id: string) => this.offerRow(id).getByRole('button', { name: /^Proof for/ });
  get shelfDisclosure() { return this.dialog.getByTestId('shelf-disclosure'); }
  get receiptLinks() { return this.dialog.getByRole('link'); }
  get radarSources() { return this.radarRows.getByRole('link', { name: /^Source for / }); }
  radarSource = (i: number) => this.radarRows.nth(i).getByRole('link', { name: /^Source for / });
  get radarFlyerSource() { return this.radarBest.getByRole('link', { name: /^Source for / }); }
  rowListing = (id: string) => this.offerRow(id).getByRole('link', { name: /^Source for / }).first();
  ticketSource = (index: number) => this.ticketLines.nth(index).getByRole('link', { name: /^Source for / });
  get radarCrests() { return this.radarMap.locator('.map__crest'); }
  get radarDrop() { return this.radarMap.locator('.map__drop'); }
  pinHalo = (i: number) => this.pins.nth(i).locator('.pin__halo');
  radarStoreName = (i: number) => this.radarStore(i).locator('.store-list__name');
  get storeFigures() { return this.radarRows.locator('.store-list__amount'); }
  radarDirections = (i: number) => this.radarRows.nth(i).getByRole('link', { name: /^Directions to / });
  get radarKey() { return this.page.locator('#radar summary'); }
  get radarNotes() { return this.page.locator('#radar .radar-notes__body'); }
  get dialogBody() { return this.dialog.locator('.dialog__body'); }
  get hoursPhone() { return this.dossierSection('Regular hours').getByRole('link', { name: /[0-9]{3}[- ]?[0-9]{4}/ }); }
  get travelFacts() { return this.dossierSection('Address').locator('.facts__row'); }
  get aisleSources() { return this.dossierSection('In the water aisle').getByRole('link', { name: /^Store source/ }); }
  get storeOfferRows() { return this.dialog.locator('.store-offers__item'); }
  get storePrices() { return this.storeOfferRows.locator('.figure'); }
  get storeActions() { return this.storeOfferRows.locator('.actions'); }
  get priceSentence() { return this.calculatorRegion.locator('.sentence'); }
  get stickerBasis() { return this.calculatorRegion.getByRole('button', { name: /^I (only )?know/ }); }
  get stickerPrompt() { return this.calculatorRegion.getByTestId('waiting'); }
  get calculatorErrors() { return this.calculatorRegion.getByRole('alert'); }
  get bottleCount() { return this.calculatorRegion.getByLabel('Bottles or cans in the pack'); }
  get eachVolume() { return this.calculatorRegion.getByLabel('Size of each one (mL)'); }
  get stickerMaths() { return this.calculatorRegion.getByRole('group', { name: 'The maths' }); }
  get stickerTank() { return this.calculatorRegion.locator('.tank'); }
  get stickerWater() { return this.stickerTank.locator('.tank__water'); }
  get stickerLevel() { return this.calculatorRegion.getByTestId('sticker-level'); }
  get stickerBenchmark() { return this.stickerTank.locator('.tank__best-label'); }
  get stickerExamples() { return this.calculatorRegion.getByRole('group', { name: 'Try a real one' }).getByRole('button'); }
  get resetSticker() { return this.calculatorRegion.getByRole('button', { name: 'Reset calculator' }); }
  get stickerMarkup() { return this.page.locator('[data-sticker-probe]'); }
  async watchStickerChanges() {
    await this.calculatorRegion.evaluate(async region => {
      await document.fonts.ready;
      const price = region.querySelector('[data-testid="true-price"]')!;
      const samples: { price: string; elapsed: number }[] = [];
      let started: number | null = null;
      let submissions = 0;
      region.addEventListener('submit', () => submissions++, true);
      region.addEventListener('input', () => { started = performance.now(); }, true);
      const observer = new MutationObserver(() => {
        if (started === null) return;
        samples.push({ price: price.textContent!, elapsed: performance.now() - started });
        started = null;
      });
      observer.observe(price, { childList: true, subtree: true, characterData: true });
      Object.assign(region, { stickerMeasurements: () => {
        observer.disconnect();
        return { samples, submissions };
      } });
    });
  }

  async stickerMeasurements() {
    return this.calculatorRegion.evaluate(region =>
      (region as HTMLElement & { stickerMeasurements: () => {
        samples: { price: string; elapsed: number }[]; submissions: number;
      } }).stickerMeasurements());
  }
  get stickerInputs() { return this.priceSentence.getByRole('textbox'); }
  async stickerGeometry() {
    return this.calculatorRegion.evaluate(region => {
      const controls = [...region.querySelectorAll('input')].map(field => field.getBoundingClientRect());
      const content = [...region.querySelectorAll('.sentence, .calculator__words, .field-error, .tank, .tank__num')];
      const fits = content.every(element => {
        const box = element.getBoundingClientRect();
        return box.left >= -0.5 && box.right <= innerWidth + 0.5;
      });
      return {
        targets: controls.map(rect => rect.height),
        fits: fits && controls.every(rect => rect.left >= 0 && rect.right <= innerWidth),
        resultsFirst: region.querySelector('.calculator__out')!.getBoundingClientRect().bottom <=
          region.querySelector('.calculator__more')!.getBoundingClientRect().top,
      };
    });
  }
  get confirmation() { return this.toast.getByRole('status'); }
  get confirmationLink() { return this.confirmation.getByRole('link'); }
  get dismissToast() { return this.toast.getByRole('button', { name: 'Dismiss', exact: true }); }
  get refusal() { return this.toast.getByRole('alert'); }
  get dismissRefusal() { return this.toast.filter({ has: this.page.getByRole('alert') }).getByRole('button', { name: 'Dismiss', exact: true }); }
  get stickerShelves() { return this.calculatorRegion.getByTestId('shelf-alternative'); }
  get visibleToasts() { return this.page.locator('.toasts .toast'); }
  async toastClearance() {
    return this.page.evaluate(() => {
      const toast = document.querySelector('.toasts:has(.toast)')!.getBoundingClientRect();
      const active = document.activeElement!.getBoundingClientRect();
      const tabs = document.querySelector('.tab-bar')!.getBoundingClientRect();
      return {
        focused: toast.bottom + 4 <= active.top || toast.top >= active.bottom + 4 ||
          toast.right + 4 <= active.left || toast.left >= active.right + 4,
        tabs: !tabs.height || toast.bottom < tabs.top,
        centered: Math.abs((toast.left + toast.right) / 2 - innerWidth / 2) < 1,
        visible: toast.left >= 0 && toast.top >= 0 && toast.right <= innerWidth && toast.bottom <= innerHeight,
      };
    });
  }
  async moveFocusedControlUnderStack() {
    await this.page.evaluate(() => {
      const stack = document.querySelector('.toasts:has(.toast)')!.getBoundingClientRect();
      const control = document.activeElement!.getBoundingClientRect();
      window.scrollBy({ top: control.top - stack.top, behavior: 'instant' });
    });
  }
  get dialogConfirmation() { return this.dialog.getByRole('link', { name: 'See list' }); }
  get notices() { return this.page.getByRole('region', { name: 'Notices' }); }
  get noticeItems() { return this.notices.getByRole('status'); }
  get noticeActions() { return this.notices.getByRole('button'); }
  async noticesFirst() {
    return this.notices.evaluate(el => Boolean(el.compareDocumentPosition(document.querySelector('header')!) & Node.DOCUMENT_POSITION_FOLLOWING));
  }
  /** Focus an action after native close and before the next Angular render. */
  async closeAndFocusRemoval() {
    return this.applyFilterSheet.evaluate(apply => {
      (apply as HTMLButtonElement).click();
      const removal = document.querySelector<HTMLButtonElement>('app-leaderboard .board__remove');
      removal?.focus();
      return removal === document.activeElement;
    });
  }
  async selectPackAndRemoveBrandBeforeRender() {
    return this.filterCheck(/^Cans/).evaluate(input => {
      const sheet = input.closest('dialog')!;
      (input as HTMLInputElement).click();
      sheet.querySelector<HTMLButtonElement>('.dialog__foot button')!.click();
      const first = document.querySelector<HTMLButtonElement>('app-leaderboard .board__remove')!;
      first.focus();
      first.click();
    });
  }
  async noticeLayout() {
    return this.page.evaluate(() => {
      const notices = Array.from(document.querySelectorAll<HTMLElement>('.notices .notice'));
      const tabs = document.querySelector('.tab-bar')!.getBoundingClientRect();
      const heading = document.querySelector('main h1:not(.visually-hidden)')?.getBoundingClientRect();
      const boxes = notices.map(item => item.getBoundingClientRect());
      return {
        stacked: boxes.every((box, i) => box.top >= (boxes[i - 1]?.bottom ?? 0)) &&
          notices.every(item => item.scrollWidth <= item.clientWidth && item.scrollHeight <= item.clientHeight),
        heading: !!heading && boxes.at(-1)!.bottom <= heading.top && heading.bottom <= tabs.top,
        fits: document.documentElement.scrollWidth <= innerWidth,
      };
    });
  }
  get count() { return this.page.getByTestId('board-count'); }
  get staleNotice() { return this.page.getByText('These prices need checking.'); }
  get noMatches() { return this.page.getByRole('region', { name: 'No matches' }); }
  get radarRows() { return this.page.getByRole('list', { name: 'Stores, closest by road first' }).getByRole('listitem'); }
  get radarBest() { return this.page.locator('#radar .banco'); }
  radarPin = (store: string) => this.page.getByRole('button', { name: new RegExp(`^\\d+ ${store}, `) });
  unit = (name: string) => this.page.getByRole('radio', { name });
  chip = (name: RegExp) => this.page.getByRole('button', { name });
  get heading() { return this.page.getByRole('heading', { level: 1 }); }
  get clearFilters() { return this.noMatches.getByRole('button', { name: 'Clear filters' }); }
  get alert() { return this.page.getByRole('alert'); }
  get dialog() { return this.page.getByRole('dialog'); }
  get verdict() { return this.page.getByTestId('verdict'); }
  get truePrice() { return this.page.getByTestId('true-price'); }
  get answer() { return this.page.getByRole('group', { name: 'sorso answer' }); }

  async calculate(price: string, count: string, ml: string) {
    await this.revealCalculator();
    await this.stickerPrice.fill(price);
    await this.bottleCount.fill(count);
    await this.eachVolume.fill(ml);
  }

  async ask(question: string) {
    const box = this.page.getByLabel('Ask about water');
    await box.fill(question);
    await box.press('Enter');
  }

  /** Lets the deferred parts arrive, then moves any entrance animation to its end. */
  async settle() {
    await this.page.waitForLoadState('networkidle');
    await this.page.evaluate(() => document.getAnimations().forEach((a) => { try { a.finish(); } catch { a.cancel(); } }));
  }

  violations = async () => (await new AxeBuilder({ page: this.page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`);
  overflow = () => this.page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
}
