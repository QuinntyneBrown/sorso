import type { Page } from '@playwright/test';

interface Download {
  started: number;
  released: number;
  aborted: number;
  progress(value: number): void;
  finish(): void;
}

declare global {
  interface Window { sorsoDownload: Download }
}

/** Exercise the local-model boundary without downloading a model or using a network service. */
export class Model {
  constructor(private readonly page: Page) {}

  started = () => this.page.evaluate(() => window.sorsoDownload.started);
  aborted = () => this.page.evaluate(() => window.sorsoDownload.aborted);
  released = () => this.page.evaluate(() => window.sorsoDownload.released);
  progress = (loaded: number) => this.page.evaluate(n => window.sorsoDownload.progress(n), loaded);
  finish = () => this.page.evaluate(() => window.sorsoDownload.finish());

  async install(state: 'absent' | 'unavailable' | 'downloadable') {
    await this.page.addInitScript((state) => {
      const events = new EventTarget();
      const download: Download = {
        started: 0, released: 0, aborted: 0,
        progress: loaded => events.dispatchEvent(Object.assign(new Event('downloadprogress'), { loaded })),
        finish: () => { throw new Error('No pending installation'); },
      };
      window.sorsoDownload = download;
      const model = {
        availability: async () => state,
        create: ({ signal, monitor }: { signal: AbortSignal; monitor: (target: EventTarget) => void }) => {
          download.started++;
          if (state !== 'downloadable') throw new Error('Unexpected model session');
          monitor(events);
          signal.addEventListener('abort', () => download.aborted++, { once: true });
          return new Promise(resolve => {
            download.finish = () => resolve({ destroy: () => download.released++ });
          });
        },
      };
      Object.defineProperty(window, 'LanguageModel', { value: state === 'absent' ? undefined : model });
    }, state);
  }
}
