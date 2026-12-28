// Every browser test imports `test` from here, so every journey is watched and fails on what a shopper must never
// meet. A test declares what it expects with `guard.allow`.
// Traces to: L2-036.2 (part), L2-036.3 (part), L2-055.1 (part), L2-055.3 (part), L2-056.3 (part), L2-059.2 (part)
import { type BrowserContext, expect, test as base } from '@playwright/test';

/** Runs in the page before the site does. */
function watchPage() {
  const report = (what: string) => (window as unknown as { sorsoGuard(what: string): void }).sorsoGuard(what);
  document.addEventListener('securitypolicyviolation', (event) => report(`policy violation: ${event.violatedDirective} ${event.blockedURI}`));
  // Asking is the breach, whatever the answer would be, so none of these reaches the browser.
  const ask = (target: object | undefined, method: string, name: string) => {
    if (target) Object.defineProperty(target, method, { value: () => report(`permission asked: ${name}`), configurable: true });
  };
  ask(navigator.geolocation, 'getCurrentPosition', 'geolocation');
  ask(navigator.geolocation, 'watchPosition', 'geolocation');
  ask(window.Notification, 'requestPermission', 'notifications');
  ask(navigator.mediaDevices, 'getUserMedia', 'camera or microphone');
}

export class Guard {
  private readonly found: string[] = [];
  private readonly allowed: RegExp[] = [];
  private readonly context: BrowserContext;

  constructor(context: BrowserContext) {
    this.context = context;
  }

  async watch(origin: string) {
    this.context.on('console', (message) => {
      const type = message.type();
      if (type === 'error' || type === 'warning') this.found.push(`console ${type}: ${message.text()} (${message.location().url})`);
    });
    this.context.on('weberror', (error) => this.found.push(`uncaught error: ${error.error().message}`));
    this.context.on('request', (request) => {
      const url = new URL(request.url());
      // Neither leaves the device.
      if (url.protocol === 'data:' || url.protocol === 'blob:') return;
      if (request.method() !== 'GET' || url.origin !== origin) this.found.push(`request: ${request.method()} ${url.href}`);
    });
    await this.context.exposeFunction('sorsoGuard', (what: string) => this.found.push(what));
    await this.context.addInitScript(watchPage);
  }

  /** Declares a report this test expects, such as the one line for a failed load. */
  allow(pattern: RegExp) {
    this.allowed.push(pattern);
  }

  /** Everything seen that the test did not declare. */
  async problems(): Promise<string[]> {
    const cookies = (await this.context.cookies()).map((cookie) => `cookie: ${cookie.name}`);
    return [...this.found, ...cookies].filter((problem) => !this.allowed.some((pattern) => pattern.test(problem)));
  }

  /** For the guard's own tests, once they have seen the breach they provoked. */
  async forget() {
    this.found.length = 0;
    await this.context.clearCookies();
  }
}

export const test = base.extend<{ guard: Guard }>({
  guard: [
    async ({ context, baseURL }, use) => {
      const guard = new Guard(context);
      await guard.watch(new URL(baseURL!).origin);
      await use(guard);
      expect(await guard.problems(), 'the journey guard').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
