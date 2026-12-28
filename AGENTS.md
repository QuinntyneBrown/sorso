# AGENTS.md — sorso

A static site showing bottled water prices near L5A 4E6, Mississauga. See [README.md](README.md).

- **Never invent a price, size, date, address or drive time.** Every offer needs a source link. When a listing gives no pack size, use `unsized`; do not guess it.
- A price seen for a chain rather than the store is `chain_shelf_price`: it needs a `caveat` and is never ranked. Never hide a shelf price that beats the hero.
- No backend, database, accounts, tracking or secrets. Everything runs in the browser from static files.
- Angular standalone components and signals, one folder per component, separate `.ts`, `.html` and `.scss`.
- BEM and the tokens in `docs/design-system/tokens/tokens.css`. No utility CSS frameworks.
- Prices are exact fractions, rounded once at display (`domain/conversion.ts`).
- WCAG 2.2 AA in light and dark, from 360px up. Locators belong in `frontend/e2e/pages/`, not in specs.
- Run `npm test` before pushing.

## Issue tracking

Issues live in [docs/issues/](docs/issues/README.md) as numbered Markdown files, created from [TEMPLATE.md](docs/issues/TEMPLATE.md). Browse them with `npm run issues`. Don't use GitHub Issues.
