import { Component, DestroyRef, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Toast as Message } from '../toasts/toast-store';

/** How long a confirmation stays. */
const LASTS_MS = 5000;
// A message may move from the page to a modal outlet and back during its five seconds.
const remaining = new WeakMap<Message, number>();

/** One message. */
@Component({
  selector: 'app-toast',
  imports: [RouterLink],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  readonly toast = input.required<Message>();
  readonly dismissed = output<void>();

  /** The list's Italian name is marked as Italian wherever a message says it (L2-049). */
  protected readonly parts = computed(() => this.toast().text.split(/(La Mia Lista)/).filter(Boolean));

  private started = 0;
  private readonly destroy = inject(DestroyRef);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    this.destroy.onDestroy(() => this.pause());
    queueMicrotask(() => this.wait());
  }

  protected pause(): void {
    if (this.timer === undefined) return;
    clearTimeout(this.timer);
    this.timer = undefined;
    const left = remaining.get(this.toast()) ?? LASTS_MS;
    remaining.set(this.toast(), Math.max(0, left - (performance.now() - this.started)));
  }

  protected wait(): void {
    if (this.destroy.destroyed || this.timer !== undefined || this.toast().tone !== 'good' || this.toast().undo) return;
    this.started = performance.now();
    this.timer = setTimeout(() => {
      this.timer = undefined;
      this.dismissed.emit();
    }, remaining.get(this.toast()) ?? LASTS_MS);
  }
}
