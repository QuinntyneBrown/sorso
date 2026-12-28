import type { Page } from '@playwright/test';

interface Tool {
  name: string;
  annotations: { readOnlyHint: boolean };
  execute(input: unknown, client: { signal: AbortSignal }): Promise<unknown> | unknown;
}

interface ToolResponse {
  status: string;
  message?: string;
  total?: number;
  offers?: { offerId: string; drivingKm: number }[];
  cheapestIds?: string[];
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

  registrations = () => this.page.evaluate(() =>
    window.sorsoRegistry.tools.map(t => [t.name, t.annotations.readOnlyHint]));

  async install(mode: 'normal' | 'absent' | 'reject-compare' = 'normal') {
    await this.page.addInitScript(mode => {
      const registry: Registry = { tools: [], calls: [] };
      window.sorsoRegistry = registry;
      const context = {
        registerTool(tool: Tool, { signal }: { signal: AbortSignal }) {
          if (mode === 'reject-compare' && tool.name === 'compare_water_offers') {
            throw new DOMException('Registration not permitted', 'NotAllowedError');
          }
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
      Object.defineProperty(document, 'modelContext', { value: mode === 'absent' ? undefined : context });
      Object.defineProperty(navigator, 'modelContext', { value: undefined });
    }, mode);
  }

  invoke(name: string, input: unknown): Promise<ToolResponse> {
    return this.page.evaluate(async ({ name, input }) => {
      const registry = window.sorsoRegistry;
      const tool = registry.tools.find(item => item.name === name);
      if (!tool) throw new Error(`Unregistered tool ${name}`);
      registry.calls.push(name);
      return await tool.execute(input, { signal: new AbortController().signal }) as ToolResponse;
    }, { name, input });
  }

  search = (input: unknown) => this.invoke('search_water_offers', input);
  compare = (offerIds: string[]) => this.invoke('compare_water_offers', { offerIds });
  async changeTicketOnApproval(ids: string[]) {
    await this.page.evaluate(ids => {
      window.confirm = () => {
        // The other tab has written but the storage event is still queued.
        const value = ids.map(id => ({ id, addedAt: '2026-12-27T17:00:00.000Z' }));
        localStorage.setItem('sorso.v1.lista', JSON.stringify({ v: 1, value }));
        return true;
      };
    }, ids);
  }

  async expireOnApproval(instant: string) {
    await this.page.evaluate(instant => {
      window.confirm = () => {
        // Only this isolated page changes time, while the synchronous approval is pending.
        Date.now = () => Date.parse(instant);
        return true;
      };
    }, instant);
  }

  save = (offerId: string) => this.invoke('save_water_offer', { offerId });
  choices = () => this.page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage } }));
  calls = () => this.page.evaluate(() => window.sorsoRegistry.calls);
  saved = () => this.page.evaluate(() => localStorage.getItem('sorso.v1.lista'));
}
