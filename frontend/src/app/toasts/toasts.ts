import { Component, DestroyRef, ElementRef, afterRenderEffect, computed, inject, signal, viewChild } from '@angular/core';
import { Toast } from '../toast/toast';
import { ToastStore } from './toast-store';

/** The one live region messages appear in. A modal dialog holds its own, or they would be hidden behind it. */
@Component({
  selector: 'app-toasts',
  imports: [Toast],
  templateUrl: './toasts.html',
  styleUrl: './toasts.scss',
  host: { '(document:keydown.escape)': 'store.clear()' },
})
export class Toasts {
  protected readonly store = inject(ToastStore);
  protected readonly active = computed(() => this.store.outlet() === this);

  private readonly stack = viewChild.required<ElementRef<HTMLElement>>('stack');
  protected readonly top = signal(0);
  protected readonly maxHeight = signal<number | null>(null);

  constructor() {
    inject(DestroyRef).onDestroy(this.store.register(this));
    afterRenderEffect((cleanup) => {
      if (!this.active() || !this.store.toasts().length) return;
      const stack = this.stack().nativeElement;
      const tabs = document.querySelector('.tab-bar');
      const place = () => this.position(stack, tabs);
      const observer = new ResizeObserver(place);
      observer.observe(stack);
      if (tabs) observer.observe(tabs);
      document.addEventListener('focusin', place);
      document.addEventListener('scroll', place, true);
      window.addEventListener('resize', place);
      place();
      cleanup(() => {
        observer.disconnect();
        document.removeEventListener('focusin', place);
        document.removeEventListener('scroll', place, true);
        window.removeEventListener('resize', place);
      });
    });
  }

  /** A fixed stack can cross a focused control even when only the page beneath it scrolls. */
  private position(stack: HTMLElement, tabs: Element | null): void {
    const height = stack.scrollHeight;
    const bar = tabs?.getBoundingClientRect();
    let start = 8;
    let end = (bar?.height ? bar.top : innerHeight) - 12;
    let top = bar?.height ? end - height : Math.min(82, end - height);
    const focus = document.activeElement;
    if (focus && focus !== document.body && !stack.contains(focus)) {
      const box = focus.getBoundingClientRect();
      if (box.bottom + 8 > Math.max(start, top) && box.top - 8 < Math.min(end, Math.max(start, top) + height)) {
        // Use the larger free area. A tall stack scrolls within that space.
        if (box.top - start > end - box.bottom) {
          end = box.top - 8;
          top = end - height;
        } else {
          start = box.bottom + 8;
          top = start;
        }
      }
    }
    this.top.set(Math.max(start, top));
    this.maxHeight.set(Math.max(44, end - start));
  }
}
