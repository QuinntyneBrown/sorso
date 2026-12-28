import { RouterLink } from '@angular/router';
import { Component, computed, input, output, signal } from '@angular/core';
import { injectOpenDossier } from '../core/open-dossier';
import { CompareButton } from '../compare-button/compare-button';
import type { WaterLevel } from '../domain/one-dollar';
import type { OfferView } from './offer-view';

import { SaveButton } from '../save-button/save-button';
import { ProofButton } from '../proof-button/proof-button';
/** One offer on the board. The advertised price stays with the pack at every width. */
@Component({
  selector: 'li[app-offer-row]',
  imports: [ProofButton, RouterLink, SaveButton, CompareButton],
  templateUrl: './offer-row.html',
  styleUrl: './offer-row.scss',
  host: {
    class: 'ledger__row',
    '[class.ledger__row--lead]': 'lead()',
    '[class.ledger__row--stale]': 'lapsed()',
    '[attr.data-offer]': 'offer().id',
  },
})
export class OfferRow {
  readonly offer = input.required<OfferView>();
  readonly level = input<WaterLevel>();
  protected readonly bottles = computed(() => {
    const level = this.level();
    return level && (level.tenths / 10).toFixed(1);
  });
  /** The first offer of the ranked list carries the art and says why it is first. */
  readonly lead = input<string | null>(null);
  readonly lapsed = input(false);
  /** The control that asked for the explanation, so focus can return to it. */
  readonly explain = output<HTMLElement>();

  protected readonly openDossier = injectOpenDossier();
  protected readonly open = signal(false);
  protected readonly detailId = computed(() => `offer-${this.offer().id}`);

  protected explainScore(event: Event): void {
    this.explain.emit(event.currentTarget as HTMLElement);
  }

  protected toggle(): void {
    this.open.update((open) => !open);
  }
}
