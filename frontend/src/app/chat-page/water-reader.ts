import { Injector, inject, runInInjectionContext } from '@angular/core';
import { buildComparison } from '../domain/compare';
import { waterReads, searchPage } from '../webmcp/water-tools';
import { withinBudget } from './budget';
import { permits, type Query } from './query';

export interface Result {
  ids: string[];
  stale: boolean;
  total: number;
  cheapestIds?: string[];
}

/** No model-selected code, URLs or arbitrary arguments cross this boundary. */
export class WaterReader {
  private readonly injector = inject(Injector);

  private async call(name: keyof typeof waterReads, input: object, signal: AbortSignal) {
    const context = document.modelContext;
    signal.throwIfAborted();
    if (!context?.getTools || !context.executeTool) {
      return runInInjectionContext(this.injector, () => waterReads[name](input));
    }
    const tools = await context.getTools();
    // Chrome 160 renamed the descriptor’s window field to source.
    const tool = tools.find(t => t.name === name && t.annotations?.readOnlyHint === true
      && t.origin === window.origin && ('source' in t ? t.source : t.window) === window);
    if (!tool) throw new Error('Read tool unavailable');
    signal.throwIfAborted();
    const response = await context.executeTool(tool, input, { signal });
    return typeof response === 'string' ? JSON.parse(response) : response;
  }

  async read(query: Query, signal: AbortSignal): Promise<Result> {
    const { intent, bottles, cases, budgetCents, invalidBudget, topic, unheld, exclude, ...filters } = query;
    // Nothing is read for a name the catalog lacks, so no other offer can stand in for it.
    if (invalidBudget || intent === 'ranking' || intent === 'store' || intent === 'guide' || intent === 'scope' || unheld) return { ids: [], stale: false, total: 0 };
    const input = { ...filters, limit: 2, order: intent === 'closest' ? 'drive' : 'price' };
    const found = await this.call('search_water_offers', input, signal);
    signal.throwIfAborted();
    const returned = offerIds(found);
    // Validate membership, ordering and freshness before forwarding any IDs to another tool.
    const expected = runInInjectionContext(this.injector, () => searchPage(input));
    if (!('entries' in expected) || expected.total !== found.total || expected.catalogStale !== found.catalogStale
      || expected.entries.length !== returned.length || expected.entries.some((entry, i) => entry.offer.id !== returned[i])) {
      throw new Error('Invalid search result');
    }
    // Apply private constraints across all qualifying offers before taking the first two.
    const page = budgetCents === undefined && !exclude ? expected
      : runInInjectionContext(this.injector, () => searchPage(input, ({ offer }) =>
        permits(offer, exclude) && (budgetCents === undefined || withinBudget(offer, budgetCents).packs > 0)));
    if (!('entries' in page)) throw new Error('Search unavailable');
    const ids = page.entries.map(entry => entry.offer.id);
    if (intent !== 'compare' || ids.length < 2 || found.catalogStale) {
      return { ids: ids.slice(0, 1), stale: found.catalogStale, total: page.total };
    }
    const comparison = await this.call('compare_water_offers', { offerIds: ids }, signal);
    const compared = offerIds(comparison);
    const cheapest = comparison.cheapestIds;
    const { cheapestIds } = buildComparison(page.entries);
    if (compared.length !== ids.length || compared.some((id, i) => ids[i] !== id)
      || !Array.isArray(cheapest) || cheapest.length !== cheapestIds.size || ![...cheapestIds].every(id => cheapest.includes(id))) {
      throw new Error('Invalid comparison');
    }
    return { ids, stale: comparison.catalogStale, total: page.total, cheapestIds: cheapest };
  }
}

function offerIds(result: { status: string; catalogStale: boolean; offers: { offerId: string }[] }): string[] {
  if (result?.status !== 'ok' || !Array.isArray(result.offers) || typeof result.catalogStale !== 'boolean') {
    throw new Error('Read failed');
  }
  const ids = result.offers.map(offer => offer.offerId);
  if (new Set(ids).size !== ids.length || ids.some(id => typeof id !== 'string' || !id)) throw new Error('Invalid offer IDs');
  return ids;
}
