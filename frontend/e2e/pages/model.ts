import type { Page } from '@playwright/test';

/** Exercise the local-model boundary without downloading a model or using a network service. */
export class Model {
  constructor(private readonly page: Page) {}

  async install(state: 'absent' | 'unavailable') {
    await this.page.addInitScript((state) => {
      const model = {
        availability: async () => state,
        create: () => { throw new Error('Unexpected model session'); },
      };
      Object.defineProperty(window, 'LanguageModel', { value: state === 'absent' ? undefined : model });
    }, state);
  }
}
