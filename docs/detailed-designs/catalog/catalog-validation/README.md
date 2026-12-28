# Catalog schema, validation and delivery

## Overview

Every price on sorso comes from one JSON file that a maintainer edits by hand. This feature defines the shape of that file, checks it, publishes it under a name derived from its content, and guards the browser against a bad record.

**source catalog** — hand-edited file `data/catalog.source.json` holding metadata, anchor, stores, offers and notes

**published catalog** — byte-stable copy of the source catalog named by its content hash

**flyer price** — offer with verification `flyer_listing`, read from a published flyer with first and last days

**shelf price** — offer with verification `chain_shelf_price`, seen for the chain rather than for the store

**unsized offer** — offer with basis `unsized`, whose listing gives no volume

An unknown value stays unknown. The schema holds `null` where a listing is silent, and the interface states that the fact is not given. No tool fetches, guesses or fills a value.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `catalog.schema.json` | `data/` | JSON Schema with closed value lists and `additionalProperties` set to `false` |
| `check`, `report` | `tools/catalog/check.ts` | Schema check plus the checks that span records; each `Failure` names a record, a field and a message |
| Build command | `tools/catalog/build.ts` | Orders keys and records, hashes the bytes, and writes the published catalog and its manifest |
| Validate command | `tools/catalog/validate.ts` | Runs `check`, scores every rankable offer, and reports status counts for `--date` |
| Link command | `tools/catalog/check-links.ts` | Reports whether each source address answers; it verifies no price |
| `CATALOG_URL` | `catalog-manifest.ts` | Generated constant naming the hashed file |
| `parseCatalog` | `catalog/parse-catalog.ts` | Browser guard that keeps valid records and lists rejected ones |
| `CatalogRepository` | `catalog/catalog-repository.ts` | Fetches the file and publishes a `CatalogState` signal |

### Rules

- For every branch compare the displayed address, contact, travel and hours with the fixed records. For every offer verify the original price and size, check date, source, and a per-litre amount calculated independently from integer cents and millilitres. Unsized prices keep the sticker amount.
- Keep the source schema strict. During browser recovery normalize missing or unusable phone text to an empty string and missing hours to null. The store and its other facts remain available.
- Track the same qualifying shelf observation through the winner, suggestions, saved ticket, deal and local chat answer. The ticket also states the advertised pack, caveat, check date and source.
- A membership condition travels with the same offer id on the leaderboard, deal card, comparison and saved ticket. Do not apply the condition to a neighbouring offer.
- After removing the two least expensive shelf offers in the fixture, compare the visible count, median and saving with the five remaining still prices. Reload to prove the previous values are gone.
- The build and the browser share `priceError` from `domain/conversion.ts`. A price of zero or less, or a `pack` offer without a positive volume, is refused in both places.
- `check` refuses a duplicate id, an unknown store, a window that ends before it starts, and a shelf price without a caveat. Both `check` and `parseCatalog` call `hasShelfCaveat` to require a shelf caveat with at least one non-whitespace character.
- An entry that is not an object is reported by its place, such as `offers[16]`, and the other records are still checked.
- `parseCatalog` also refuses an unknown verification, a flyer listing with no window, an `unsized` offer with a volume, and a record that repeats the id of an earlier offer. The first record with that id is kept.
- `build.ts` sorts stores, offers and notes by id and writes keys in schema order, including the keys inside a value that may also be `null`. Equal sources therefore produce equal bytes, and the name `catalog.<sha8>.json` changes only with the data.
- `parseCatalog` accepts any minor version of major version 1. Another major version gives the `version` result, and no offer is shown.
- `safeUrl` replaces a source address that is not `https://` with `null`, so no template can link it.

### Data and state

`Catalog`, `Store` and `Offer` in `domain/catalog.ts` mirror the schema. Status, score and unit prices depend on the date or the unit, so no file stores them.

`CatalogRepository.state` is `loading`, `ready` or `error`. The `ready` state carries the kept catalog and the ids of `rejected` records. An `error` carries the reason `load`, `version` or `offline`.

### Failure handling

A failed check stops the build with exit code 1 and one `FAIL` line for each finding. In the browser an invalid offer is left out before any figure is computed. The home page then states how many offers could not be shown.

### Security

Catalog text is untrusted. Angular interpolation renders it as text, and `parseCatalog` admits only closed value lists for brand, water, pack, label, basis and store status.

### Dependencies

[Units and calculator](../../pricing/units-calculator/README.md) supplies `priceError`. [Offer status](../offer-status/README.md) and [Il Sorso](../../pricing/il-sorso/README.md) supply the checks that `validate.ts` runs. [Static build](../../delivery/static-build/README.md) copies the published catalog into the output.

### Not built

- The lower shelf price that `L2-035` requires beside the best buy is absent from the deal card, the comparison suggestions and the chat answer. The [La Mia Lista](../../decisions/lista-deal-card/README.md), [comparison](../../decisions/comparison/README.md) and [Ask sorso](../../discovery/ask-sorso/README.md) designs describe the change.
- The best buy states that a shelf price was seen in Toronto stores. That phrase is fixed text in `hero.html`, and the Walmart entry has a different origin. The design renders the caveat of the shelf offer instead.
- The notice that offers could not be shown appears on the home page only. [Issue 321](../../../issues/321-show-invalid-record-notices-on-direct-routes.md) moves it to the shared notice area.

## Verification

`tools/catalog/catalog.test.ts` runs the commands on copies of the fixture catalog, with the network made to fail: a repeated and a reordered build, each failing rule, and the counts for `--date 2026-12-31`. `npm test` runs it as `test:tools`. `parse-catalog.spec.ts` and `e2e/catalog-guard.spec.ts` cover the browser guard and the schema versions. No catalog that passes the schema can fail the score check, so only its passing result is tested.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-031` | `L1-009` | A JSON Schema, versioned `major.minor`, defines metadata, anchor, stores, offers and notes. Values that depend on today's date, such as status, are not stored. |
| `L2-034` | `L1-009` | Reproducible build and validation of the catalog. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-035` | `L1-009` | No invented facts. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-038` | `L1-011` | Catalog delivery and versioning. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-045` | `L1-013` | The build fails on an invalid catalog (L2-034). The app still defends itself against one. |

## Diagrams

### System context

A maintainer reads retailer and flyer listings and records facts; the shopper only ever receives the published result.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The catalog tools read the source file and write the hashed file that the static host serves to the application.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

The two commands share one `check` function, and the browser applies its own guard to the same shape.

![C4 component view for catalog validation and delivery](diagrams/c4-component.png)

### Class structure

`Catalog` owns stores and offers, and each offer names its store by id. `CatalogRepository` exposes one state value at a time.

![Class diagram for catalog validation and delivery](diagrams/class-structure.png)

### Behaviour — build the published catalog

The build refuses an invalid source before it writes anything, and equal input gives an equal file name.

![Sequence diagram: build the published catalog](diagrams/sequence-build.png)

### Behaviour — load and guard the catalog

The browser checks the version first and then each record, so a bad record reaches no figure.

![Sequence diagram: load and guard the catalog](diagrams/sequence-load.png)
