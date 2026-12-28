import { Component, ElementRef, afterRenderEffect, computed, input, output, viewChild } from '@angular/core';
import { WEIGHTS, kindOf, notRatedReason, type Score } from '../domain/il-sorso';
import type { Rational } from '../domain/conversion';
import type { Listed } from '../domain/leaderboard';
import { NOT_RATED, placedName } from '../offer-row/offer-view';

/** The offer being explained; `score` is absent when it is not rated. */
export interface ScoreSubject { entry: Listed; score?: Score }

/** A component is shown to one decimal place, half up, and without a trailing zero. */
const oneDecimal = ({ num, den }: Rational) => Number((20n * num + den) / (2n * den)) / 10;

/** "How this is scored": the three weights and this offer's three components (L2-015.3). */
@Component({
  selector: 'app-score-dialog',
  templateUrl: './score-dialog.html',
  styleUrl: './score-dialog.scss',
})
export class ScoreDialog {
  readonly subject = input.required<ScoreSubject>();
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly name = computed(() => {
    const { offer, store } = this.subject().entry;
    return `${offer.productName}, ${placedName(store)}`;
  });

  protected readonly reason = computed(() => {
    const reason = notRatedReason(this.subject().entry);
    return reason && NOT_RATED[reason];
  });

  protected readonly breakdown = computed(() => {
    const { entry: { offer, store, status }, score } = this.subject();
    if (!score) return null;
    const { n, higher, equal } = score.cohort;
    return {
      total: score.total,
      parts: [
        {
          label: 'Price', weight: WEIGHTS.p, value: oneDecimal(score.p),
          why: n === 1 ? `The only ${kindOf(offer)} water on a flyer, so it sits in the middle` : `Cheaper than ${higher} of ${n - 1} other ${kindOf(offer)} waters, ${equal} tied`,
        },
        { label: 'Proximity', weight: WEIGHTS.d, value: oneDecimal(score.d), why: `${store.drivingKm.toFixed(2)} km drive from L5A 4E6` },
        {
          label: 'Freshness of check', weight: WEIGHTS.f, value: oneDecimal(score.f),
          why: status.ageDays === 0 ? 'Checked today' : `Checked ${status.ageDays} ${status.ageDays === 1 ? 'day' : 'days'} ago`,
        },
      ],
    };
  });

  constructor() {
    // A second score can replace the first within a frame, reusing the native dialog.
    afterRenderEffect(() => {
      this.subject();
      const dialog = this.dialog().nativeElement;
      if (dialog.open) return;
      this.reported = false;
      dialog.showModal();
    });
  }

  /** The shopper can move directly to the next score before the native close event. */
  protected close(): void {
    this.dialog().nativeElement.close();
    this.notifyClosed();
  }

  private reported = false;

  protected notifyClosed(): void {
    if (this.reported || this.dialog().nativeElement.open) return;
    this.reported = true;
    this.closed.emit();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    const dialog = this.dialog().nativeElement;
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) this.close();
  }
}
