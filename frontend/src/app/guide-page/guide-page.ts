import { Location } from '@angular/common';
import { Component, ElementRef, Injector, afterNextRender, computed, effect, inject, signal, untracked } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { PackChart, type PackPrice } from '../pack-chart/pack-chart';
import type { Pack } from '../domain/catalog.ts';
import { IN_UNIT, pricePerLitre, unitPrices } from '../domain/conversion';
import { isShelfPrice, listOffers, type Listed } from '../domain/leaderboard';
import { isCurrent } from '../domain/offer-status';
import { Marble } from '../marble/marble';
import { longDate, shortDate, storeName } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';
import { AT_HOME, TOPICS, type Topic } from './guide.content';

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
  private readonly location = inject(Location);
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
  protected readonly availability = computed((): Record<string, string> => {
    const data = this.data();
    if (!data) return {};
    return Object.fromEntries(TOPICS.flatMap((topic) => (topic.offers ? [[topic.id, `Checked ${data.verified}: ${this.describe(topic.offers, data.listed)}`]] : [])));
  });

  private describe(own: NonNullable<Topic['offers']>, listed: Listed[]): string {
    const unit = this.units.unit();
    const current = listed.filter((e) => own(e.offer) && isCurrent(e.status));
    const best = cheapest(current.filter((e) => pricePerLitre(e.offer) && !isShelfPrice(e.offer)));
    if (!current.length) return 'we list no current price for this.';
    const from = best ? `, on a flyer from ${unitPrices(best.offer)![IN_UNIT[unit]]} ${UNIT_NAMES[unit].per} at ${storeName(best.store).name}` : '';
    return `${count(current.length, 'offer')} listed today${from}.`;
  }

  constructor() {
    const fragment = inject(ActivatedRoute).snapshot.fragment;
    // A link to one topic is honoured once the prices above it have taken their room.
    const target = fragment === 'verify' ? 'check' : fragment;
    let pending = this.contents.find(({ id }) => id === target)?.id ?? null;
    effect(() => {
      if (!this.data() || !pending) return;
      const id = pending;
      pending = null;
      // The router restores the top of the page once it has drawn a view, so the topic is sought a frame later.
      untracked(() => afterNextRender(() => requestAnimationFrame(() => setTimeout(() => this.reveal(id))), { injector: this.injector }));
    });
  }

  /** A contents entry moves to its topic without leaving the page. */
  protected follow(id: string, event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    this.location.replaceState(`/guide#${id}`);
    this.reveal(id);
  }

  private reveal(id: string): void {
    const heading = this.host.nativeElement.querySelector<HTMLElement>(`#${id}-h`);
    heading?.scrollIntoView({ block: 'start' });
    heading?.focus({ preventScroll: true });
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
