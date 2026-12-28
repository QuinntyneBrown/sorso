import { Injectable, signal } from '@angular/core';

/** Which offer's proof has been asked for. One dialog serves every view (L2-029). */
@Injectable({ providedIn: 'root' })
export class PriceSourceStore {
  private readonly id = signal<string | null>(null);
  readonly offerId = this.id.asReadonly();

  private opener?: HTMLButtonElement;

  open(offerId: string, opener: HTMLButtonElement): void {
    this.opener = opener;
    this.id.set(offerId);
  }

  close(): void {
    const opener = this.opener;
    this.opener = undefined;
    this.id.set(null);
    if (opener?.isConnected) opener.focus();
  }
}
