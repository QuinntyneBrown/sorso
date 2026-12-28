import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CompareStore } from '../compare/compare-store';
import { ShortlistStore } from '../shortlist/shortlist-store';
import { CURRENT_VIEW, NAVIGATION } from '../navigation';
import { ThemeToggle } from '../theme-toggle/theme-toggle';
import { UnitSwitcher } from '../unit-switcher/unit-switcher';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ThemeToggle, UnitSwitcher],
  host: { '(window:scroll)': 'onScroll()' },
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly stuck = signal(false);
  protected readonly items = NAVIGATION;
  protected readonly match = CURRENT_VIEW;
  protected readonly compared = inject(CompareStore).count;
  protected readonly saved = inject(ShortlistStore).count;

  protected onScroll(): void {
    this.stuck.set(window.scrollY > 24);
  }
}
