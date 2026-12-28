import { toSignal } from '@angular/core/rxjs-interop';
import { Component, ElementRef, Injector, afterNextRender, computed, effect, inject, signal, untracked } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { PackChart, type PackPrice } from '../pack-chart/pack-chart';
import type { Pack } from '../domain/catalog.ts';
import { IN_UNIT, pricePerLitre, unitPrices } from '../domain/conversion';
import { isShelfPrice, listOffers, type Listed } from '../domain/leaderboard';
import { isCurrent, torontoDate } from '../domain/offer-status';
import { Marble } from '../marble/marble';
import { longDate, placedName, shortDate, storeName } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';
import { AT_HOME, TOPICS, type Topic } from './guide.content';

interface Availability {
  text: string;
  source?: { label: string; url: string };
}

const PACKS: { name: string; what: string; pack: Pack }[] = [
  { name: 'Small bottles', what: 'Sold by the case, mostly 500 mL', pack: 'small_bottles' },
  { name: '1 L bottles', what: 'Singles and packs of six', pack: 'large_bottles' },
  { name: 'Cans', what: 'Twelve at a time, 355 mL each', pack: 'cans' },
];

const perLitre = (entry: Listed) => {
  const { num, den } = pricePerLitre(entry.offer)!;
  return Number(num) / Number(den);
};
const cheapest = (entries: Listed[]) => [...entries].sort((a, b) => perLitre(a) - perLitre(b))[0];
const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;

/** The buyer's guide (L2-028): what each water is, and what the catalog holds of it today. */
@Component({
  selector: 'app-guide-page',
  imports: [PackChart, Marble, RouterLink],
  templateUrl: './guide-page.html',
  styleUrl: './guide-page.scss',
})
export class GuidePage {
  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly router = inject(Router);
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly contents: (Pick<Topic, 'id' | 'heading'> & Partial<Topic>)[] = [
    ...TOPICS,
    { id: 'home', heading: 'Once it is home', facts: AT_HOME },
    { id: 'check', heading: 'How we check' },
  ];

  protected readonly expanded = signal(new Set(['spring']));

  protected toggle(id: string): void {
    this.expanded.update((previous) => {
      const open = new Set(previous);
      if (!open.delete(id)) open.add(id);
      return open;
    });
  }

  protected readonly state = this.repository.state;
  private readonly data = computed(() => {
    const state = this.state();
    if (state.kind !== 'ready') return null;
    const { offers, stores, metadata } = state.catalog;
    return { listed: listOffers(offers, stores, this.time.asOf()), verified: longDate(metadata.verifiedDate) };
  });

  protected readonly verified = computed(() => this.data()?.verified);

  /** The lowest flyer price for each kind of pack in Mississauga. */
  protected readonly packs = computed((): PackPrice[] => {
    const data = this.data();
    if (!data) return [];
    const unit = this.units.unit();
    return PACKS.map(({ name, what, pack }, i) => {
      const best = cheapest(data.listed.filter((e) => e.offer.pack === pack && e.store.inMississauga && isCurrent(e.status) && !isShelfPrice(e.offer) && pricePerLitre(e.offer)));
      const base = { no: i + 1, name, what, sourceUrl: best?.offer.sourceUrl ?? null };
      if (!best) return { ...base, amount: null, per: '', note: 'No flyer price for this pack today.', sourceLabel: '' };
      const store = storeName(best.store).name;
      return {
        ...base, amount: unitPrices(best.offer)![IN_UNIT[unit]], per: UNIT_NAMES[unit].per,
        note: `${best.offer.productName}. ${store}, flyer ends ${shortDate(best.offer.window!.to)}.`, sourceLabel: `Source for the ${name.toLowerCase()} price at ${store}`,
      };
    });
  });

  /** One dated line per topic: what applies today, never a promise about the counter. */
  protected readonly availability = computed((): Record<string, Availability> => {
    const lines: Record<string, Availability> = {};
    const data = this.data();
    if (data) {
      for (const { id, offers } of TOPICS) {
        if (offers) lines[id] = this.describe(data.listed.filter((e) => offers(e.offer) && isCurrent(e.status)));
      }
    }
    return lines;
  });

  private describe(current: Listed[]): Availability {
    if (!current.length) return { text: 'No current offer listed.' };
    const dates = current.map(({ offer }) => torontoDate(Date.parse(offer.verifiedAt))).sort();
    const first = dates[0];
    const last = dates[dates.length - 1];
    const span = first === last ? longDate(first) : `${longDate(first)} to ${longDate(last)}`;
    const summary = `Checked ${span}. ${count(current.length, 'offer')} listed.`;
    const best = cheapest(current.filter((e) => pricePerLitre(e.offer) && !isShelfPrice(e.offer)));
    if (!best) return { text: `${summary} No comparable flyer price.` };
    const unit = this.units.unit();
    const { offer, store } = best;
    const product = `${offer.productName} at ${placedName(store)}`;
    const cost = `${unitPrices(offer)![IN_UNIT[unit]]} ${UNIT_NAMES[unit].per}`;
    return {
      text: `${summary} ${product} from ${cost} on a flyer.${offer.memberCondition ? ' ' + offer.memberCondition : ''}`,
      source: offer.sourceUrl ? { label: `Source for ${product}`, url: offer.sourceUrl } : undefined,
    };
  }

  constructor() {
    let handled: string | null = null;
    effect(() => {
      const target = this.fragment() === 'verify' ? 'check' : this.fragment();
      const id = this.contents.find((topic) => topic.id === target)?.id ?? null;
      if (!id || id === handled) {
        handled = id;
        return;
      }
      if (this.state().kind === 'loading') return;
      handled = id;
      this.expanded.set(new Set([id]));
      // Let the router restore its scroll position before moving to the linked topic.
      untracked(() => afterNextRender(() => requestAnimationFrame(() => {
        if (this.host.nativeElement.isConnected && handled === id) this.reveal(id);
      }), { injector: this.injector }));
    });
  }

  /** A repeated link still moves focus even when the fragment does not change. */
  protected follow(id: string, event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (this.fragment() === id) {
      this.expanded.set(new Set([id]));
      this.reveal(id);
      return;
    }
    void this.router.navigate(['/guide'], { fragment: id, replaceUrl: true });
  }

  private reveal(id: string): void {
    const heading = this.host.nativeElement.querySelector<HTMLElement>(`#${id}-h`);
    const fold = heading?.querySelector('button');
    const target = fold?.getClientRects().length ? fold : heading;
    target?.scrollIntoView({ block: 'start' });
    target?.focus({ preventScroll: true });
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
