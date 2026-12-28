<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
    <img alt="sorso" src="docs/assets/logo-light.svg" width="260">
  </picture>
</p>

<p align="center"><strong>Who has bottled water on sale near <code>L5A 4E6</code> (Mississauga, ON), and the best buy of the week.</strong></p>

**sorso** is Italian for "sip". It is a static Angular site built from the `bozza` template on the code of its sibling, [filet](https://github.com/QuinntyneBrown/filet).

## What it does

- **Best Buy of the Week:** the lowest still water on a current flyer in Mississauga, with drive time, end date and directions. If a chain lists a lower shelf price, the page says so.
- **Leaderboard:** every offer by price per litre, with filters for brand, pack, still or sparkling, distance and store.
- **Fair units:** switch every price between `$/L`, one 500 mL bottle and 24 × 500 mL.
- **Il Sorso:** a score out of 100: 60% price, 25% proximity, 15% how recently the price was checked. Still and sparkling are scored apart.
- **Also:** store radar, side-by-side comparison, La Mia Lista (a shopping list kept on the device), deal cards, a Truth Calculator, a buyer's guide and Ask sorso, an on-device chat.

## Run it

Needs Node `^22.22.3 || ^24.15.0 || >=26`.

```sh
npm ci
npm run build
npm run serve      # http://127.0.0.1:4173
```

`npx playwright install chromium`, then `npm test`, runs the catalog checks, production dependency audit, tool tests, unit tests, build, static checks, browser journeys, size budgets and secret scan. The audit needs registry access. High or critical production findings fail the run. Set `CHROMIUM_PATH` to use a browser you already have. The browser tests read a fixed copy of the 2026-12-27 prices (`frontend/e2e/fixtures/`), so a price refresh does not change their results, and any console message, off-site request, cookie or policy violation fails them.

## The prices

Prices live in [data/catalog.source.json](data/catalog.source.json) and are checked against [the schema](data/catalog.schema.json). They are **updated by hand**; nothing refreshes them automatically. Most flyers run Thursday to Wednesday.

| `verification` | Meaning | Ranked? |
| --- | --- | --- |
| `flyer_listing` | Seen on a published flyer listing, with its dates | Yes, when a volume is given |
| `chain_shelf_price` | Seen online for the chain, not for this store | No. Listed as "confirm in store" |

To refresh: edit the offers, set `verifiedAt` and `metadata.verifiedDate`, then run `npm run catalog:validate`. A flyer price expires at midnight Toronto time on its last day. A price with no end date goes stale after 7 days.

First check, 2026-12-27: prices came from third-party flyer and price listings, linked from each offer. No retailer's own site was read. Store addresses, hours and drive times were carried over from filet's check of 2026-12-24.

## Requirements and design

- [High-level requirements](docs/specs/L1.md), with open decisions and known gaps
- [Detailed requirements](docs/specs/L2.md), with acceptance criteria
- [HTML mocks](docs/mocks/index.html) of every screen and state; open the file in a browser
- [Design system](docs/design-system/README.md): tokens, components and patterns, taken from the mocks
- [Detailed designs](docs/detailed-designs/README.md), with diagrams

## Not done yet

- Hosting and a domain
- Automatic price refresh
- Giant Tiger, Shoppers Drug Mart and an Ontario Costco price

## License

[MIT](LICENSE)
