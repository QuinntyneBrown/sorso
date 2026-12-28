import type { Page } from '@playwright/test';

interface Download {
  started: number;
  released: number;
  aborted: number;
  progress(value: number): void;
  finish(): void;
}

interface PendingPrompt {
  signal: AbortSignal;
  finish(output: string): void;
  fail(): void;
}

declare global {
  interface Window {
    sorsoDownload: Download;
    sorsoPrompts: PendingPrompt[];
  }
}

/** Exercise the local-model boundary without downloading a model or using a network service. */
export class Model {
  constructor(private readonly page: Page) {}

  started = () => this.page.evaluate(() => window.sorsoDownload.started);
  aborted = () => this.page.evaluate(() => window.sorsoDownload.aborted);
  released = () => this.page.evaluate(() => window.sorsoDownload.released);
  progress = (loaded: number) => this.page.evaluate(n => window.sorsoDownload.progress(n), loaded);
  finish = () => this.page.evaluate(() => window.sorsoDownload.finish());

  pending = () => this.page.evaluate(() => window.sorsoPrompts.length);
  stopped = (i: number) => this.page.evaluate(i => window.sorsoPrompts[i].signal.aborted, i);
  fail = (i: number) => this.page.evaluate(i => window.sorsoPrompts[i].fail(), i);
  reply = (i: number, output = JSON.stringify({
    intent: 'price', brand: 'keep', pack: 'keep', kind: 'keep', label: 'keep', topic: 'none', bottles: 0, maxKm: 0,
  })) => this.page.evaluate(({ i, output }) => window.sorsoPrompts[i].finish(output), { i, output });

  async install(state: 'absent' | 'unavailable' | 'downloadable' | 'available') {
    await this.page.addInitScript((state) => {
      window.sorsoPrompts = [];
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
          if (state === 'available') {
            return Promise.resolve({
              destroy: () => download.released++,
              prompt: () => new Promise<string>((resolve, reject) => window.sorsoPrompts.push({
                signal, finish: resolve, fail: () => reject(new Error('Model unavailable')),
              })),
            });
          }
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
