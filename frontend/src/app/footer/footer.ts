import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { longDate } from '../offer-row/offer-view';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly state = inject(CatalogRepository).state;
  private readonly revision = inject(DOCUMENT).querySelector('meta[name="build-revision"]')?.getAttribute('content');

  protected readonly checked = computed(() => {
    const state = this.state();
    return state.kind === 'ready' ? longDate(state.catalog.metadata.verifiedDate) : null;
  });

  /** With no telemetry, this line is how a report is traced to a build and a set of prices (L2-059). */
  protected readonly buildLine = computed(() => {
    const state = this.state();
    const metadata = state.kind === 'ready' ? state.catalog.metadata : null;
    return [
      metadata && `Edition ${metadata.edition}`,
      this.revision && `Build ${this.revision}`,
      metadata && `Catalog schema ${metadata.schemaVersion}`,
    ].filter(Boolean).join(' · ');
  });
}
