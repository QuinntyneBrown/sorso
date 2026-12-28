
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import source from '../../../e2e/fixtures/catalog.source.json';
import { CatalogRepository, type CatalogState } from '../catalog/catalog-repository';
import { parseCatalog } from '../catalog/parse-catalog';
import { CompareStore } from '../compare/compare-store';
import { ConnectivityStore } from '../connectivity/connectivity-store';
import { DeviceStorage } from '../core/device-storage';
import { TimeStore } from '../time/time-store';
import { NoticeArea } from './notice-area';

// Traces to: L2-064.6 (part)
it('a replacement catalog clears stale prices while offline and storage failures remain', () => {
  const result = parseCatalog(source);
  if (result.kind !== 'ok') throw new Error('Invalid test catalog');
  const current: CatalogState = { ...result, kind: 'ready' };
  const state = signal<CatalogState>({ ...current, catalog: { ...result.catalog, offers: [] } });
  const online = signal(false);
  const unavailable = signal(true);
  TestBed.configureTestingModule({
    imports: [NoticeArea],
    providers: [
      { provide: CatalogRepository, useValue: { state } },
      { provide: TimeStore, useValue: { asOf: signal(Date.parse('2026-12-27T12:00:00-05:00')) } },
      { provide: CompareStore, useValue: { dropped: signal(0) } },
      { provide: ConnectivityStore, useValue: { online } },
      { provide: DeviceStorage, useValue: { unavailable, reset: [] } },
    ],
  });
  const view = TestBed.createComponent(NoticeArea);
  const text = () => {
    view.detectChanges();
    return (view.nativeElement as HTMLElement).textContent;
  };
  expect(text()).toContain('These prices need checking.');
  state.set(current);
  expect(text()).not.toContain('These prices need checking.');
  expect(text()).toContain('You are offline.');
  expect(text()).toContain('Your choices will not be saved.');
  online.set(true);
  expect(text()).not.toContain('You are offline.');
  expect(text()).toContain('Your choices will not be saved.');
  unavailable.set(false);
  expect(text().trim()).toBe('');
});
