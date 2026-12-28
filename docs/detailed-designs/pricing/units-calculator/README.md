# Unit prices and Truth Calculator

## Overview

Water is sold in cases, cans and single bottles, so two advertised prices are rarely comparable. This feature converts every price to the same units and offers a calculator for any price seen on a shelf.

**price per litre** — price divided by volume in litres, from which every other unit is derived

**unit** — `$/L`, one 500 mL bottle, or 24 × 500 mL

**exact price** — fraction of whole numbers that is rounded only when it is written

**preset** — calculator example filled from a catalog offer

The unit applies to the whole interface and is kept on the device. Calculator entries are never stored.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `Rational` | `domain/conversion.ts` | Fraction of two `bigint` values |
| `pricePerLitre` | `domain/conversion.ts` | Exact cents per litre, or `null` for an unsized offer |
| `inUnit`, `convert`, `unitPrices` | `domain/conversion.ts` | Exact price in a unit, and the three written prices |
| `formatCad`, `wholeCents` | `domain/conversion.ts` | Round half up once and write dollars |
| `UnitStore` | `units/unit-store.ts` | Holds the chosen `Unit` and saves it |
| `UnitSwitcher` | `unit-switcher/unit-switcher.ts` | Radio group in the header |
| `TruthCalculator` | `truth-calculator/truth-calculator.ts` | Form, result and presets |
| `parseCalculatorField` | `domain/calculator-input.ts` | Accepts or refuses one typed field |
| `calculate`, `compareToHero` | `domain/calculator.ts` | Result and its gap to the best buy |
| `calculatorPresets` | `truth-calculator/calculator-presets.ts` | Two examples from current flyer packs |
| `StickerSum` | `sticker-sum/sticker-sum.ts` | Short calculator for the loading and failure states |

### Rules

- When a sticker comparison presents the best buy, include the same dated shelf alternatives, caveats and source links as a saved best buy. Changing the typed price does not change which shelf observations qualify.
- Place the result before the examples on a phone. Keep the sentence, validation messages, result and full-width drawing within the viewport and give each field at least 44px of height. Let the quantity fields grow with the typed digits.
- Measure the input event to the displayed litre amount with the browser’s monotonic clock and a DOM observer. Only the catalog date is fixed. No change needs a form submission or a request.
- Exercise both limits and an out-of-range value on each side of every field in the browser. A pasted tag must stay in the input, produce only the field error and create neither a result nor a DOM element.
- Describe each invalid field with only its own message. Include the accepted range and dot-decimal hint where a fraction is allowed. Drop the association on correction and withhold the total until all visible fields are valid.
- Reset returns focus to the labelled price input and clears the price, count, mL, example selection, any field messages and any previous result. Reset is an empty form even though the first opening includes the comparison pack.
- Only explicit selection of a current catalog example sets its attribution. Any typed edit or basis change clears it. Matching a preset’s numbers alone cannot identify a source.
- For a valid sticker, divide one dollar by the exact bottle cost. Show the equivalent water volume in text with the price, and draw its level beside the local best buy when available. Withhold both the calculated level and price on empty or invalid input.
- Format the typed amount from its exact cents. Write the calculation, bottle and case amounts and compare the two cases in dollars and percent, including a zero difference. Keep the calculation visible on days without a local winner.
- Begin with the standard 24 × 500 mL comparison and an empty price. Switching the basis keeps the numeric volume, relabels it and omits the count entirely from totals. Restore the last count on returning to individual sizes. Reset clears all entries.
- Start the sentence with a labelled decimal price input. Offer the other volume basis as a button. The untouched calculator prompts for a price with no alert and no calculation.
- Use the placed store name on a calculator example, its provenance and the source link. An example may come from a regional branch, but the comparison still uses the local winner.
- Prices, quantities, distances, countdowns and scores use tabular numerals. Check the computed style after the display font and component styles apply on both phone and desktop.
- A selected unit applies to every shopping view. Comparison names the unit in the row heading and chat uses the short slash label. Neither changes the advertised pack or its price.
- Only the selected radio is a tab stop. The four arrow keys wrap, move focus and replace a single polite message with the spoken unit. Restoring the saved unit on load is silent.
- The board and dossier format expanded facts with the same `IN_UNIT` lookup and `UNIT_NAMES` label as the row amount. An unsized listing never gains a unit equivalent.
- The calculator occupies a reserved space below the radar. It loads on reaching the viewport or immediately on a request such as `/#calculator`. Explicit navigation focuses the price field.
- `pricePerLitre` uses the smallest volume when a pack states a range.
- Each unit is computed from the exact price per litre. A rounded value is never converted again.
- `caseCents` gives whole cents for 24 × 500 mL. Ranking, comparison and the calculator all compare by it.

| Field | Accepted |
|---|---|
| Price | `0.01` to `10000.00`, at most two decimals, with a dot |
| Volume | `1` to `100000` mL |
| Count | Whole number from `1` to `100` |

A comma decimal is refused and the message names the dot, as decision D-03 requires.

### Data and state

`UNIT_NAMES` holds the written and spoken form of each unit. `UnitStore` reads and writes through `DeviceStorage` under `sorso.v1.unit`. The calculator keeps its entries in a signal form that ends with the page.

### Failure handling

`errors` shows a message only after its field was edited or left. An invalid field has `aria-invalid` and is linked to its message, and the result is absent until each field is valid.

### Security

Typed text is matched against one pattern and never evaluated. Markup therefore reads as an invalid number.

### Dependencies

The calculator reads the best buy through `selectHero` from the [best buy](../../discovery/best-buy/README.md) design. The saved unit relies on [device state](../../platform/resilience-notices/README.md).

### Test strategy

Use literal inputs at and beyond the inclusive price, count and volume limits. Match the field name and range in each error. Validate zero and negative values independently against a copy of the source catalog.

Use fixed CAD strings for each of the five conversion examples and the half-cent case. Neither the expected bottle price nor the expected case price is calculated from the displayed per-litre price.

`domain.spec.ts` covers conversion, the range rule and the calculator. `journeys.spec.ts` covers switching, reload and an invalid price.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-008` | `L1-003` | One control sets the unit for the whole interface: `$/L` (default), `500 mL` or `24-pack` (24 × 500 mL). |
| `L2-009` | `L1-003` | Prices are exact fractions. From the exact price per litre: one 500 mL bottle is `÷ 2`; 24 × 500 mL is `× 12`. Each output is rounded once, half-up to cents, at display. A rounded value is never converted again. |
| `L2-010` | `L1-003` | The calculator reads as a sentence: a price, then a count and size of bottles or cans, or one total volume. |
| `L2-011` | `L1-003` | Limits: price `0.01` to `10000.00`, at most two decimals, with a dot; volume `1` to `100000` mL; count a whole number `1` to `100`. A leading `$` and surrounding spaces are ignored. |

## Diagrams

### System context

The shopper enters a price from a shelf label, and the result is computed on the device.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

Conversion and the calculator run in the application. Only the chosen unit reaches device storage.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

All prices pass through `conversion.ts`, whether they come from the catalog or from the form.

![C4 component view for units and the Truth Calculator](diagrams/c4-component.png)

### Class structure

`Rational` carries every exact amount, and `UnitPrices` holds the three written values derived from it.

![Class diagram for units and the Truth Calculator](diagrams/class-structure.png)

### Behaviour — switch the unit

One signal changes and each visible price is computed again from its exact value.

![Sequence diagram: switch the unit](diagrams/sequence-switch.png)

### Behaviour — work out a typed price

The result appears only when each field is valid, and it states the gap to the best buy.

![Sequence diagram: work out a typed price](diagrams/sequence-calculate.png)
