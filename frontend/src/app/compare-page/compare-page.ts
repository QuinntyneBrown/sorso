import { ScoreDialog } from '../score-dialog/score-dialog';
import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { COMPARE_LIMIT, CompareStore } from '../compare/compare-store';
import { ComparisonTable, type Column } from '../comparison-table/comparison-table';
import { buildComparison, call, casePrice } from '../domain/compare';
import { formatCad, inUnit, pricePerLitre, wholeCents } from '../domain/conversion';
import { scoreAll } from '../domain/il-sorso';
import { comparisonLevels } from '../domain/one-dollar';
import { isCurrent } from '../domain/offer-status';
import { BRAND_CHOICES } from '../domain/filters';
import { selectHero } from '../domain/hero';
import { board, isShelfPrice, listOffers, type Listed } from '../domain/leaderboard';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { capital, kilometres, LABELS, offerView, PACK_NAMES, placedName, shortDate, WATER_NAMES } from '../offer-row/offer-view';
import { Verdict, type Call } from '../verdict/verdict';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** Two or three offers side by side (L2-024, L2-025). */
@Component({
  selector: 'app-compare-page',
  imports: [ScoreDialog, ComparisonTable, LoadError, LoadingSkeleton, RouterLink, Verdict],
  templateUrl: './compare-page.html',
  styleUrl: './compare-page.scss',
})
export class ComparePage {
  private readonly repository = inject(CatalogRepository);
  private readonly store = inject(CompareStore);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly injector = inject(Injector);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly state = this.repository.state;
  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });
  protected readonly announcement = signal('');

  protected readonly explaining = signal<{ id: string; opener: HTMLElement } | null>(null);
  protected readonly subject = computed(() => {
    const id = this.explaining()?.id;
    const entry = this.chosen().find((one) => one.offer.id === id);
    return entry ? { entry, score: this.scores().get(entry.offer.id) } : null;
  });

  private readonly listed = computed(() => {
    const state = this.state();
    return state.kind === 'ready' ? listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()) : [];
  });

  private readonly levels = computed(() => {
    const state = this.state();
    return comparisonLevels(state.kind === 'ready' ? state.catalog.offers : []);
  });

  private readonly chosen = computed(() => {
    const byId = new Map(this.listed().map((entry) => [entry.offer.id, entry]));
    return this.store.ids().map((id) => byId.get(id)).filter((entry): entry is Listed => !!entry);
  });

  /** Scored over every offer, as on the leaderboard (L2-012). */
  private readonly scores = computed(() => scoreAll(this.listed()));

  private readonly views = computed(() => {
    const unit = this.units.unit();
    const scores = this.scores();
    return this.chosen().map((entry) => ({ entry, view: offerView(entry, unit, scores.get(entry.offer.id)) }));
  });

  protected readonly unitName = computed(() => UNIT_NAMES[this.units.unit()].per.replace(/^per/, 'Per'));

  private readonly decision = computed(() => call(this.chosen()));

  protected readonly columns = computed((): Column[] => {
    const unit = this.units.unit();
    const views = this.views();
    const { lowest, cheapestIds } = buildComparison(this.chosen());
    const cents = (amount: bigint) => formatCad({ num: amount, den: 1n });
    const unitCents = ({ offer }: Listed) => {
      const perLitre = pricePerLitre(offer);
      return perLitre && wholeCents(inUnit(perLitre, unit));
    };
    const units = views.flatMap(({ entry }) => unitCents(entry) ?? []);
    const leastUnit = units.reduce((least, amount) => (amount < least ? amount : least), units[0]);
    const shared = (name: string) => views.filter(({ view }) => view.store === name).length > 1;
    return views.map(({ entry, view }): Column => {
      const { offer, store, status } = entry;
      const inCase = casePrice(entry);
      const inChosen = unitCents(entry);
      const cheapest = cheapestIds.has(offer.id);
      // A lowest price that does not apply, or is not confirmed, says so beside the mark.
      const doubt = !isCurrent(status) ? status.kind : view.notRated && offer.verification === 'chain_shelf_price' ? 'unconfirmed' : null;
      const [badge, ...warnings] = view.badges;
      const validity = status.kind === 'upcoming' ? { ...badge, text: `Upcoming · ${badge.text}` } : badge;
      return {
        id: offer.id,
        heading: shared(view.store) && view.branch ? `${view.store}, ${view.branch}` : view.store,
        product: view.product,
        level: this.levels().get(offer.id) ?? null,
        status: isCurrent(status) ? null : validity,
        notes: [...warnings.map((badge) => badge.text), view.condition, view.packRange, offer.caveat].filter((note): note is string => !!note),
        inCase: inCase === null ? null : {
          amount: cents(inCase),
          fill: cheapest && !doubt && this.decision().kind === 'take',
          verdict: lowest === null ? null : cheapest ? ['Lowest', doubt].filter(Boolean).join(', ') : `+${cents(inCase - lowest)}`,
          perLitre: formatCad(pricePerLitre(offer)!),
        },
        unit: inChosen === null ? null : { amount: cents(inChosen), more: inChosen > leastUnit ? `${cents(inChosen - leastUnit)} more` : null },
        brand: BRAND_CHOICES[offer.brand],
        water: WATER_NAMES[offer.water],
        pack: view.advertised,
        label: LABELS[offer.label],
        score: view.score === null ? `Not rated: ${view.notRated}` : String(view.score),
        km: kilometres(store.drivingKm),
        drive: `${store.driveMin.min}–${store.driveMin.max} min`,
        validity: validity.text,
        verifiedOn: view.verifiedOn,
        sourceUrl: view.sourceUrl,
        sourceLabel: view.sourceLabel,
      };
    });
  });

  /** Null until there are two offers to set against each other. */
  protected readonly verdict = computed((): Call | null => {
    if (this.chosen().length < 2) return null;
    const called = this.decision();
    if (called.kind === 'mixed') {
      return { kind: 'explain', title: 'Still or sparkling?', why: 'They are different drinks. Choose the kind you want before comparing prices.' };
    }
    if (called.kind === 'unsized') {
      const why = called.missing.map(({ store, offer }) => `${placedName(store)} gives no size for ${offer.productName}.`).join(' ');
      return { kind: 'explain', title: 'We need a pack size.', why };
    }
    if (called.kind === 'dated') {
      const why = this.columns().flatMap(({ heading, status }) => status ? [`${heading} — ${status.text}.`] : []).join(' ');
      return { kind: 'explain', title: 'Not a fair race.', why: `${why} Only current prices can win.` };
    }
    if (called.kind === 'shelf') {
      const { shelf, flyer } = called;
      let why = 'Ask the store to confirm this chain shelf price before you go.';
      if (flyer) {
        const less = casePrice(flyer)! - casePrice(shelf)!;
        const comparison = less ? `is ${formatCad({ num: less, den: 1n })} less than` : 'matches';
        why += ` If confirmed, it ${comparison} ${placedName(flyer.store)} for the same 12 litres.`;
      }
      return { kind: 'explain', title: `Call ${placedName(shelf.store)} first.`, why };
    }
    if (called.kind !== 'take') {
      return { kind: 'explain', title: 'No call to make.', why: 'It takes two current flyer prices with a pack size.' };
    }
    const { winner, next, cents, less } = called;
    const of = (entry: Listed) => this.views().find((one) => one.entry === entry)!.view;
    const [a, b] = [of(winner), of(next)];
    const [first, second] = [placedName(winner.store, a.store), placedName(next.store, b.store)];
    const what = (entry: Listed) => `${WATER_NAMES[entry.offer.water].toLowerCase()} in ${PACK_NAMES[entry.offer.pack]}`;
    const other = a.store === b.store ? `the ${b.product}` : second;
    const validity = winner.offer.window
      ? `${a.badges[0].text.replace(/^Ends/, 'ends')}, checked ${shortDate(winner.offer.verifiedAt.slice(0, 10))}`
      : a.badges[0].text.toLowerCase();
    return {
      kind: 'take',
      store: first,
      pack: BRAND_CHOICES[winner.offer.brand],
      price: formatCad({ num: cents, den: 1n }),
      why: [
        less ? `for 24 × 500 mL, ${formatCad({ num: less, den: 1n })} under ${other}.` : `for 24 × 500 mL, the same as ${other}.`,
        what(winner) === what(next) ? null : `Not like for like: ${what(winner)} against ${what(next)}.`,
        `The ${first} price: ${validity}.`,
        a.condition && `Condition: ${a.condition}.`,
      ].filter(Boolean).join(' '),
    };
  });

  protected readonly suggestions = computed(() => {
    if (this.chosen().length >= COMPARE_LIMIT) return [];
    const listed = this.listed();
    const best = selectHero(listed);
    const { ranked } = board(listed);
    const ordered = best
      ? [best.hero, ...best.shelfPrices, ...ranked.filter(({ offer }) => offer.id !== best.hero.offer.id)]
      : ranked;
    const unit = this.units.unit();
    return ordered.filter(({ offer }) => !this.store.has(offer.id)).slice(0, 5).map((entry) => {
      const view = offerView(entry, unit);
      return {
        ...view,
        shelf: isShelfPrice(entry.offer),
        text: [`+ ${view.store}, ${view.amount}${UNIT_NAMES[unit].slash}`, view.condition].filter(Boolean).join(' · '),
      };
    });
  });

  protected closeExplanation(): void {
    const opener = this.explaining()?.opener;
    this.explaining.set(null);
    opener?.focus();
  }

  protected remove(id: string): void {
    const at = this.store.ids().indexOf(id);
    this.announcement.set('');
    this.store.remove(id, () => this.restored(at));
    // To the control that now sits where the last one did, or the one before it, or the way back.
    this.focus(() => {
      const removes = this.all('[data-remove]');
      return removes[Math.min(at, removes.length - 1)] ?? this.all('[data-leaderboard]')[0];
    });
  }

  private restored(at: number): void {
    if (!this.host.nativeElement.isConnected) return;
    this.announcement.set('Comparison restored.');
    this.focus(() => this.all('[data-remove]')[at]);
  }

  protected clear(): void {
    this.announcement.set('');
    this.store.clear(() => this.restored(0));
    this.focus(() => this.all('[data-leaderboard]')[0]);
  }

  protected add(id: string, at: number): void {
    if (this.store.add(id) !== 'added') return;
    this.announcement.set('');
    this.focus(() => {
      const rest = this.all('[data-suggestion]');
      return rest[Math.min(at, rest.length - 1)] ?? this.all(`[data-remove="${id}"]`)[0];
    });
  }

  /** The Retry button goes away with the error, so focus goes to the heading. */
  protected retry(): void {
    void this.repository.reload();
    this.focus(() => this.heading().nativeElement);
  }

  private all(selector: string): HTMLElement[] {
    return [...this.host.nativeElement.querySelectorAll<HTMLElement>(selector)];
  }

  private focus(target: () => HTMLElement | undefined): void {
    afterNextRender(() => target()?.focus(), { injector: this.injector });
  }
}
