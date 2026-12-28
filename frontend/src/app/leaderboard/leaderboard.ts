import { Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, linkedSignal, input, signal, viewChild } from '@angular/core';
import { ActiveFilters } from '../active-filters/active-filters';
import type { Catalog } from '../domain/catalog.ts';
import { activeFilters, filterRecoveries, matches, NO_FILTERS, optionCounts, type Filters } from '../domain/filters';
import { kindOf, scoreAll } from '../domain/il-sorso';
import { sortRanked, tiedUnder, type Sort } from '../domain/sort';
import { FilterDock } from '../filter-dock/filter-dock';
import { FilterSentence } from '../filter-sentence/filter-sentence';
import { FilterSheet } from '../filter-sheet/filter-sheet';
import { stillWater } from '../domain/hero';
import { board, listOffers, offerCents, place, unpricedStores, type Listed, type Placed } from '../domain/leaderboard';
import { waterLevels } from '../domain/one-dollar';
import { isCurrent } from '../domain/offer-status';
import type { StoreChoice } from '../filter-ribbon/filter-ribbon';
import { NoMatches, type Way } from '../no-matches/no-matches';
import { OfferRow } from '../offer-row/offer-row';
import { kilometres, longDate, offerView, placedName, storeName } from '../offer-row/offer-view';
import { ScoreDialog } from '../score-dialog/score-dialog';
import { UnpricedStores } from '../unpriced-stores/unpriced-stores';
import { TimeStore } from '../time/time-store';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** Rows drawn at a time. */
const BATCH = 2;
/** The longest the list waits for the web fonts before it is built in the fallback ones. */
const FONT_WAIT_MS = 1500;


/** The water offers that apply now, and on request those that have lapsed. */
@Component({
  selector: 'app-leaderboard',
  imports: [ActiveFilters, FilterDock, FilterSentence, FilterSheet, NoMatches, OfferRow, ScoreDialog, UnpricedStores],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class Leaderboard {
  readonly catalog = input.required<Catalog>();
  readonly coverage = input('');

  private readonly time = inject(TimeStore);
  private readonly injector = inject(Injector);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  private readonly units = inject(UnitStore);
  protected readonly per = computed(() => UNIT_NAMES[this.units.unit()].per);

  private readonly listed = computed(() => listOffers(this.catalog().offers, this.catalog().stores, this.time.asOf()));

  /** Lapsed offers stay out of sight until asked for. Not stored: the next visit starts without them. */
  protected readonly showLapsed = signal(false);

  protected readonly unpriced = computed(() => unpricedStores(this.listed(), this.catalog().stores));

  protected readonly showUpcoming = signal(false);

  /** Neither is stored: the next visit starts with the cheapest first. */
  protected readonly sort = signal<Sort>('price');
  protected readonly leadText: Record<Sort, string> = { price: 'Cheapest per litre', value: 'Top Il Sorso score', drive: 'Closest drive' };

  /** Said once when the order changes, which the counts do not show (L2-047.4). Nothing is said on arrival. */
  protected readonly sortSaid = linkedSignal<Sort, Sort | null>({
    source: this.sort,
    computation: (sort, previous) => (previous ? sort : null),
  });

  /** Not stored either (L2-039): every visit starts with everything. */
  protected readonly filters = signal<Filters>(NO_FILTERS);

  private readonly current = computed(() => this.listed().filter((entry) => isCurrent(entry.status)));
  protected readonly counts = computed(() => optionCounts(this.current()));

  /** Keep all stores in distance order. An unpriced store explains why it cannot be selected. */
  protected readonly stores = computed((): StoreChoice[] => {
    const priced = new Set(this.current().map((entry) => entry.store.id));
    const stores = [...this.catalog().stores]
      .sort((a, b) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id))
      .map((store) => ({ id: store.id, store, ...storeName(store) }));
    return stores.map(({ id, store, name, branch }) => ({
      id, disabled: !priced.has(id),
      name: placedName(store, stores.some((s) => s.id !== id && s.name === name) ? `${name}, ${branch}` : name),
    }));
  });

  protected readonly active = computed(() => activeFilters(this.filters(), this.catalog().stores, (store) => placedName(store)));
  protected readonly summary = computed(() => this.active().map((filter) => filter.label).join(' + '));
  protected readonly verified = computed(() => longDate(this.catalog().metadata.verifiedDate));

  /** Scored over every offer, so nothing the shopper chooses can move a score (L2-012). */
  private readonly scores = computed(() => scoreAll(this.listed()));

  private readonly fullLevels = computed(() => waterLevels(this.current()));
  protected readonly levels = computed(() => {
    const all = this.fullLevels();
    if (this.sort() !== 'price' || !this.active().length) return all;
    const keep = (entry: Listed) => matches(entry, this.filters());
    const first = this.everything().ranked.find(keep);
    if (!first || first.rank === 1) return all;
    // Keep hidden rows intact so clearing a filter does not recreate their channels.
    return new Map([...all, ...waterLevels(this.current().filter(keep), first.offer.id)]);
  });

  /** Sorted once; a filter only takes offers out of it. */
  private readonly everything = computed(() => board(this.listed()));

  private readonly ordered = computed(() => {
    const { ranked } = this.everything();
    const sort = this.sort();
    const group = (heading: string, entries: Listed[]) => ({
      heading, entries: sortRanked(entries, sort, this.scores()),
    });
    if (sort !== 'value') return [group('', ranked)];
    return [
      group('Still water', ranked.filter(({ offer }) => kindOf(offer) === 'still')),
      group('Sparkling water', ranked.filter(({ offer }) => kindOf(offer) === 'sparkling')),
    ];
  });

  /**
   * Every current offer keeps its row whatever the filters; those left out are hidden rather than removed, so a
   * long list answers within 100 ms (L2-016.6).
   */
  private readonly sections = computed(() => {
    const filters = this.filters();
    const keep = (entry: Listed) => matches(entry, filters);
    const { unranked, lapsed, upcoming } = this.everything();
    const others = (list: Listed[]): Placed[] => list.map((entry) => ({ ...entry, shown: keep(entry), rank: null }));
    const tied = tiedUnder(this.sort(), this.scores());
    const groups = this.ordered().map(({ heading, entries }) => ({ heading, entries: place(entries, keep, tied) }));
    return { groups, unranked: others(unranked), lapsed: lapsed.filter(keep), upcoming: upcoming.filter(keep) };
  });

  /** What each row says, worked out once per offer and unit: a filter changes none of it, so no row redraws. */
  private readonly views = computed(() => {
    const unit = this.units.unit();
    const scores = this.scores();
    return new Map(this.listed().map((entry) => [entry.offer.id, offerView(entry, unit, scores.get(entry.offer.id))]));
  });

  protected readonly rows = computed(() => {
    const { groups, unranked, lapsed, upcoming } = this.sections();
    const views = this.views();
    const row = ({ offer, shown, rank }: Placed) => ({ offer: views.get(offer.id)!, shown, rank });
    return {
      groups: groups.map(({ heading, entries }) => ({ heading, entries: entries.map(row) })),
      unranked: unranked.map(row),
      lapsed: lapsed.map((entry) => views.get(entry.offer.id)!),
      upcoming: upcoming.map((entry) => views.get(entry.offer.id)!),
    };
  });

  /**
   * The list is built in small tasks after the catch, so that no one of them blocks a mid-range phone for long
   * (L2-052.2): the heading, then the offers worked out, then the controls, then the rows a few at a time.
   */
  protected readonly furnished = signal(false);
  private workedOut = false;
  private readonly drawn = signal(0);
  private readonly rankedCount = computed(() => this.everything().ranked.length);
  protected readonly rankedLimit = 5;
  protected readonly rankedOpen = signal(false);
  protected readonly shortRanked = computed(() => !this.rankedOpen() && this.sort() !== 'value'
    && !this.active().length && this.rankedCount() > this.rankedLimit && this.drawn() > this.rankedLimit);

  private readonly unrankedOpen = signal(false);
  protected readonly folded = computed(() => {
    const ids = new Set<string>();
    if (this.unrankedOpen() || this.active().length) return ids;
    const best = stillWater(this.current())[0];
    const ceiling = best ? offerCents(best.offer) : null;
    for (const { offer } of this.everything().unranked.slice(2)) {
      const cents = offerCents(offer);
      if (ceiling === null || cents === null || cents > ceiling) ids.add(offer.id);
    }
    return ids;
  });
  protected readonly shortUnranked = computed(() =>
    this.unrankedDrawn().some((row) => this.folded().has(row.offer.id)));

  protected expandRows(list: 'ranked' | 'unranked'): void {
    const ranked = list === 'ranked';
    const first = this.host.nativeElement.querySelector<HTMLButtonElement>(
      ranked ? 'ol > li[hidden] button' : 'ul.offer-rows > li[hidden] button',
    );
    (ranked ? this.rankedOpen : this.unrankedOpen).set(true);
    afterNextRender(() => first?.focus(), { injector: this.injector });
  }

  private readonly total = computed(() => this.rankedCount() + this.rows().unranked.length);
  readonly complete = computed(() => this.furnished() && this.drawn() >= this.total());
  protected readonly rankedDrawn = computed(() => {
    let remaining = this.drawn();
    return this.rows().groups.map(({ heading, entries }) => {
      const rows = entries.slice(0, remaining);
      remaining -= rows.length;
      return { heading, rows, lead: rows.find((row) => row.shown)?.offer.id };
    });
  });
  protected readonly unrankedDrawn = computed(() => this.rows().unranked.slice(0, Math.max(0, this.drawn() - this.rankedCount())));

  private pending: ReturnType<typeof setTimeout> | undefined;
  private destroyed = false;

  /** Takes the next step once the last one is on the screen. */
  private drawNext(): void {
    afterNextRender(() => (this.pending = setTimeout(() => this.draw())), { injector: this.injector });
  }

  private draw(): void {
    if (!this.workedOut) {
      this.total();
      this.workedOut = true;
      this.pending = setTimeout(() => this.draw());
      return;
    }
    if (!this.furnished()) this.furnished.set(true);
    else {
      const next = this.drawn() + BATCH;
      // Once all are in, rows that arrive later are drawn at once.
      this.drawn.set(next < this.total() ? next : Infinity);
      if (next >= this.total()) return;
    }
    this.drawNext();
  }

  constructor() {
    // Fonts that arrive over a long list lay the whole of it out again, so the list waits for them (L2-052.2).
    const fonts = Promise.race([document.fonts.ready, new Promise((done) => (this.pending = setTimeout(done, FONT_WAIT_MS)))]);
    afterNextRender(() => void fonts.then(() => this.destroyed || this.drawNext()));
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      clearTimeout(this.pending);
    });
  }

  protected readonly shown = computed(() => {
    const { groups, unranked } = this.sections();
    const count = (list: Placed[]) => list.reduce((n, entry) => n + Number(entry.shown), 0);
    const ranked = groups.reduce((n, group) => n + count(group.entries), 0);
    const other = count(unranked);
    return { ranked, unranked: other, total: ranked + other };
  });

  /**
   * The catalog holds about fifty offers. In a much longer list only the first rows are drawn ahead of need, so
   * that a change of filter still shows within 100 ms (L2-016.6).
   */
  protected readonly long = computed(() => this.rankedCount() > 100);
  protected readonly firstRows = 6;

  protected readonly allLapsed = computed(() => !!this.listed().length && this.everything().lapsed.length === this.listed().length);
  protected readonly noCurrent = computed(() => this.current().length === 0);
  protected readonly noMatches = computed(() => !this.noCurrent() && this.active().length > 0 && !this.shown().total);
  protected readonly resultCount = computed(() => {
    if (!this.furnished() || this.noCurrent()) return '';
    if (this.noMatches()) return 'No offers match your filters';
    const { total, ranked, unranked } = this.shown();
    return `${total} ${total === 1 ? 'offer' : 'offers'}: ${ranked} ranked, ${unranked} unranked`;
  });

  /** Offer one change first. When necessary, a single action can remove a pair. */
  protected readonly ways = computed((): Way[] => {
    const choices = filterRecoveries(this.listed(), this.filters(), this.catalog().stores, placedName);
    return choices.map(({ key, removed, count, lowest, without }) => {
      const view = this.views().get(lowest.offer.id)!;
      const labels = removed.map(({ key, label }) => {
        if (key === 'store') return `at ${label}`;
        return key.startsWith('brand-') ? label : label[0].toLowerCase() + label.slice(1);
      });
      const names = labels.map((label) => `“${label}”`).join(' and ');
      return {
        key, without,
        drop: `Drop ${names} to see ${count} ${count === 1 ? 'offer' : 'offers'}, from`,
        amount: view.amount,
        unit: view.sized ? view.per : 'as sold',
        what: [view.store, kilometres(lowest.store.drivingKm), ...view.badges.map((badge) => badge.text),
          view.condition, view.caveat, view.verified].filter(Boolean).join(' · '),
        source: view.sourceUrl, sourceLabel: view.sourceLabel,
      };
    });
  });

  /** The control that opened the sheet, while it is open. */
  protected readonly sheet = signal<HTMLElement | null>(null);

  private readonly explaining = signal<{ id: string; opener: HTMLElement } | null>(null);

  protected readonly subject = computed(() => {
    const id = this.explaining()?.id;
    const entry = this.listed().find((listed) => listed.offer.id === id);
    return entry ? { entry, score: this.scores().get(entry.offer.id) } : null;
  });

  /** A chip can still show the previous selection just after changing another checkbox. */
  protected removeChoice(key: string): void {
    const current = this.active().find(choice => choice.key === key);
    if (current) this.filters.set(current.without);
  }

  /** The control that was used goes away, so focus moves to the results (L2-044.2). */
  protected reset(filters: Filters = NO_FILTERS): void {
    this.filters.set(filters);
    this.focusHeading();
  }

  /** Asked for from the hero when it has no deal to show (L2-001.6). */
  revealLapsed(): void {
    // Asked for while the list may still be on its way, so the list they sit in is put up now.
    this.workedOut = true;
    this.furnished.set(true);
    this.showLapsed.set(true);
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>('.board__lapsed')?.focus(), { injector: this.injector });
  }

  focusHeading(): void {
    afterNextRender(() => this.heading().nativeElement.focus(), { injector: this.injector });
  }

  /** A breakpoint can hide the focused field or dock without opening the dialog. */
  protected keepFilterFocus(event: FocusEvent): void {
    if (event.relatedTarget || this.sheet()) return;
    const field = event.target;
    if (field instanceof HTMLElement && field.isConnected && !field.offsetParent) this.focusFilters();
  }

  private focusFilters(): void {
    const controls = this.host.nativeElement.querySelectorAll<HTMLElement>(
      '.board__all, app-filter-dock button[aria-haspopup="dialog"]',
    );
    const visible = Array.from(controls).find(control => control.offsetParent);
    (visible ?? this.heading().nativeElement).focus();
  }

  protected closeSheet(): void {
    const opener = this.sheet();
    const onClose = document.activeElement;
    this.sheet.set(null);
    // The last filter change can remove the opener in the same render that closes the dialog.
    afterNextRender(() => {
      // Between native close and this render a shopper may already be on the next control.
      const current = document.activeElement;
      if (current && current !== document.body && current !== onClose) return;
      if (!opener?.isConnected) this.heading().nativeElement.focus();
      else if (opener.offsetParent) opener.focus();
      else this.focusFilters();
    }, { injector: this.injector });
  }

  protected explain(id: string, opener: HTMLElement): void {
    this.explaining.set({ id, opener });
  }

  protected closeExplanation(): void {
    const opener = this.explaining()?.opener;
    this.explaining.set(null);
    opener?.focus();
  }
}
