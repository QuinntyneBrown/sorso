import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { LISTA_LIMIT } from '../core/codecs';
import { shelfAlternatives } from '../domain/hero';
import { ShelfNotes } from '../shelf-notes/shelf-notes';
import { ticketSavings } from '../domain/ticket-savings';
import { formatCad, unitPrices } from '../domain/conversion';
import { listOffers } from '../domain/leaderboard';
import { isCurrent } from '../domain/offer-status';
import { LoadError } from '../load-error/load-error';
import { LoadingSkeleton } from '../loading-skeleton/loading-skeleton';
import { offerView, placedName } from '../offer-row/offer-view';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';
import { ProofButton } from '../proof-button/proof-button';
import { CompareButton } from '../compare-button/compare-button';

/** La Mia Lista as a shopping ticket (L2-026). */
@Component({
  selector: 'app-lista-page',
  imports: [ShelfNotes, CompareButton, ProofButton, LoadError, LoadingSkeleton, RouterLink],
  templateUrl: './lista-page.html',
  styleUrl: './lista-page.scss',
})
export class ListaPage {
  private readonly repository = inject(CatalogRepository);
  private readonly store = inject(ShortlistStore);
  private readonly time = inject(TimeStore);
  private readonly units = inject(UnitStore);
  private readonly injector = inject(Injector);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  protected readonly state = this.repository.state;
  protected readonly errorReason = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.reason : 'load';
  });
  protected readonly limit = LISTA_LIMIT;
  protected readonly count = this.store.count;

  private readonly listed = computed(() => {
    const state = this.state();
    if (state.kind !== 'ready') return new Map<string, ReturnType<typeof listOffers>[number]>();
    return new Map(listOffers(state.catalog.offers, state.catalog.stores, this.time.asOf()).map((entry) => [entry.offer.id, entry]));
  });

  protected readonly alternatives = computed(() =>
    shelfAlternatives([...this.listed().values()], this.store.entries().map(({ id }) => id)),
  );

  private readonly ticket = computed(() => {
    const listed = this.listed();
    const unit = this.units.unit();
    const saved = this.store.entries().map(({ id }) => ({ id, entry: listed.get(id) }));
    const savings = ticketSavings(saved.flatMap(({ entry }) => entry ?? []));
    const lines = saved.map(({ id, entry }) => {
      if (!entry) return { id, offer: null };
      const units = unitPrices(entry.offer);
      return {
        id,
        offer: offerView(entry, unit),
        lapsed: !isCurrent(entry.status),
        sum: units && { perLitre: units.perLitre, inCase: units.perCase },
        lowestKind: savings.find(saving => saving.lowestIds.has(id))?.kind,
      };
    });
    const stubs = savings.map(({ kind, high, low, less }) => {
      const a = low.entry;
      const b = high.entry;
      const sameStore = a.store.id === b.store.id;
      return {
        kind,
        high: formatCad(high.price),
        low: formatCad(low.price),
        less: formatCad(less),
        tied: less.num === 0n,
        cheapStore: placedName(a.store),
        dearStore: placedName(b.store),
        products: sameStore ? `${a.offer.productName} and ${b.offer.productName}` : null,
        condition: a.offer.memberCondition,
        packsDiffer: a.offer.pack !== b.offer.pack || a.offer.water !== b.offer.water,
      };
    });
    return { lines, stubs };
  });

  protected readonly lines = computed(() => this.ticket().lines);
  protected readonly stubs = computed(() => this.ticket().stubs);

  /** The last removal, while it can still be undone. */
  private readonly removedName = signal('');
  protected readonly removed = computed(() => (this.store.undoable() ? this.removedName() : ''));

  protected remove(id: string, name: string): void {
    this.removedName.set(name);
    this.store.remove(id);
    this.focus('[data-undo]');
  }

  /** The restored line takes the focus, as the Undo control goes away. */
  protected undo(): void {
    const id = this.store.undoable();
    this.store.undo();
    this.focus(`[data-remove="${id}"]`);
  }

  private focus(selector: string): void {
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(), { injector: this.injector });
  }

  protected retry(): void {
    void this.repository.reload();
  }
}
