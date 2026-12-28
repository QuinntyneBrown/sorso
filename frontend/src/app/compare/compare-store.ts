import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { COMPARE_LIMIT, compareCodec } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';
import { ToastStore } from '../toasts/toast-store';

export { COMPARE_LIMIT };

const REFUSED = 'You can compare three offers. Remove one first.';
const ADDED = 'Added to your comparison.';
const REMOVED = 'Removed from your comparison.';
const CLEARED = 'Comparison cleared.';

/** The offers marked for comparison, in the order they were marked. Only ids are held (L2-024). */
@Injectable({ providedIn: 'root' })
export class CompareStore {
  private readonly storage = inject(DeviceStorage);
  private readonly toasts = inject(ToastStore);
  private readonly catalog = inject(CatalogRepository);
  private readonly selected = signal<string[]>(this.storage.read(compareCodec));

  readonly ids = computed(() => this.selected().slice(0, COMPARE_LIMIT));
  readonly count = computed(() => this.ids().length);
  /** How many saved offers turned out to be gone from the price list. */
  readonly dropped = signal(0);

  constructor() {
    this.storage.watch(compareCodec, () => {
      this.toasts.dismiss(ADDED);
      this.toasts.dismiss(REMOVED);
      this.toasts.dismiss(CLEARED);
      this.selected.set(this.storage.read(compareCodec));
      this.prune();
      if (this.count() < COMPARE_LIMIT) this.toasts.dismiss(REFUSED);
    });
    // Ids are only judged against a catalog that loaded: a failed load keeps the selection.
    effect(() => {
      const state = this.catalog.state();
      if (state.kind === 'ready') untracked(() => this.prune());
    });
  }

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    if (this.has(id)) this.remove(id);
    else this.add(id);
  }

  add(id: string): 'added' | 'full' | 'present' {
    if (this.has(id)) return 'present';
    if (this.count() >= COMPARE_LIMIT) {
      this.toasts.show({ text: REFUSED, tone: 'warn', link: { label: 'Compare', path: '/compare' } });
      return 'full';
    }
    this.save([...this.ids(), id]);
    this.toasts.show({ text: ADDED, tone: 'good', link: { label: 'Compare', path: '/compare' } });
    return 'added';
  }

  remove(id: string, restored?: () => void): void {
    if (this.has(id)) this.reduceTo(this.ids().filter((other) => other !== id), REMOVED, restored);
  }

  clear(restored?: () => void): void {
    if (this.count()) this.reduceTo([], CLEARED, restored);
  }

  private reduceTo(remaining: string[], text: string, restored?: () => void): void {
    const before = this.ids();
    this.save(remaining);
    this.toasts.show({
      text,
      tone: 'good',
      undo: () => {
        // A later selection in this tab or another must win over the old snapshot.
        if (this.selected() !== remaining) return;
        this.save(before);
        restored?.();
      },
    });
  }

  private prune(): void {
    const state = this.catalog.state();
    if (state.kind !== 'ready') return;
    const listed = new Set(state.catalog.offers.map((offer) => offer.id));
    const all = this.selected();
    const known = all.filter((id) => listed.has(id));
    const kept = known.slice(0, COMPARE_LIMIT);
    this.dropped.set(all.length - known.length || this.dropped());
    const stored = this.storage.read(compareCodec);
    if (stored.length !== kept.length || kept.some((id, i) => stored[i] !== id)) this.save(kept);
  }

  private save(ids: string[]): void {
    this.toasts.dismiss(REMOVED);
    this.toasts.dismiss(CLEARED);
    this.toasts.dismiss(REFUSED);
    if (ids.length < this.count()) this.toasts.dismiss(ADDED);
    this.selected.set(ids);
    this.storage.write(compareCodec, ids);
  }
}
