import type { Page } from '@playwright/test';

interface Tool {
  name: string;
  annotations: { readOnlyHint: boolean };
  execute(input: unknown, client: { signal: AbortSignal }): Promise<unknown> | unknown;
}

interface Registry {
  tools: Tool[];
  calls: string[];
}

declare global {
  interface Window { sorsoRegistry: Registry }
}

/** Capture the tools Angular registers and run their actual handlers inside the page. */
export class BrowserTools {
  constructor(private readonly page: Page) {}

  async install() {
    await this.page.addInitScript(() => {
      const registry: Registry = { tools: [], calls: [] };
      window.sorsoRegistry = registry;
      const context = {
        registerTool(tool: Tool, { signal }: { signal: AbortSignal }) {
          registry.tools.push(tool);
          signal.addEventListener('abort', () => {
            registry.tools = registry.tools.filter(item => item !== tool);
          }, { once: true });
        },
        getTools: async () => registry.tools.map(tool => ({ ...tool, origin: location.origin, source: window })),
        executeTool: async (tool: Tool, input: unknown, client: { signal: AbortSignal }) => {
          registry.calls.push(tool.name);
          return tool.execute(input, client);
        },
      };
      Object.defineProperty(document, 'modelContext', { value: context });
    });
  }

  calls = () => this.page.evaluate(() => window.sorsoRegistry.calls);
  saved = () => this.page.evaluate(() => localStorage.getItem('sorso.v1.lista'));
}
