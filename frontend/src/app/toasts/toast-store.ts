import { Injectable, computed, signal } from '@angular/core';

export interface Toast {
  text: string;
  /** A refusal (`warn`) is assertive and stays until dismissed; a confirmation leaves by itself. */
  tone: 'good' | 'warn';
  link?: { label: string; path: string };
  undo?: () => void;
}

/** At most this many at once. */
const LIMIT = 3;

/** Messages about what was just done. */
@Injectable({ providedIn: 'root' })
export class ToastStore {
  private readonly list = signal<Toast[]>([]);
  readonly toasts = this.list.asReadonly();

  private readonly outlets = signal<object[]>([]);
  /** The outlet that draws them: the last one up, so that a modal dialog shows its own. */
  readonly outlet = computed(() => this.outlets().at(-1));

  register(outlet: object): () => void {
    this.outlets.update((all) => [...all, outlet]);
    return () => this.outlets.update((all) => all.filter((other) => other !== outlet));
  }

  /** The same message again replaces the one showing. */
  show(toast: Toast): void {
    this.list.update((all) => {
      const next = [...all.filter(other => other.text !== toast.text), toast];
      if (next.length > LIMIT) {
        // A routine confirmation can make room. A refusal or an unexpired Undo cannot.
        const index = next.findIndex(message => message.tone === 'good' && !message.undo);
        if (index !== -1) next.splice(index, 1);
      }
      return next;
    });
  }

  dismiss(text: string): void {
    this.list.update((all) => all.filter((toast) => toast.text !== text));
  }

  clear(): void {
    this.list.set([]);
  }
}
