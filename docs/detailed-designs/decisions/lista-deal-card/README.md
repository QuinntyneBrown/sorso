# La Mia Lista and deal card

## Overview

A shopper needs the chosen offers at the store and may want to send one to someone else. La Mia Lista keeps offers on the device as a store ticket, and the deal card gives each offer its own address and a way to share it.

**La Mia Lista** — shopping list of at most 30 offers at `/lista`

**ticket stub** — line on the list that states the gap between its dearest and cheapest comparable prices

**deal card** — page for one offer at `/deal/<offer id>`

**manual copy** — dialog with selected text, used when a browser can neither share nor copy

The list stores ids and not prices, so a saved offer always shows its present status.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `ShortlistStore` | `shortlist/shortlist-store.ts` | Holds the list, its limit and the last removal |
| `SaveButton` | `save-button/save-button.ts` | Adds one offer and shows that it is saved |
| `ticketSavings` | `domain/ticket-savings.ts` | Exact range and all lowest lines for each kind of water |
| `ShelfNotes` | `shelf-notes/shelf-notes.ts` | Separate source and caveat for each qualifying shelf price |
| `ListaPage` | `lista-page/lista-page.ts` | Ticket, stub, removal and undo |
| `DealPage` | `deal-page/deal-page.ts` | One offer, its sum, its status and sharing |
| `buildShareData` | `share/share-data.ts` | Title, text and address to share |
| `ShareService` | `share/share-service.ts` | Share sheet, then clipboard, then manual copy |
| `ManualCopy` | `manual-copy/manual-copy.ts` | Dialog with the text selected |

### Rules

- Take the branch label from the common offer view for the card, copy text, source dialog and ticket. A regional label must survive saving or opening the offer directly.
- Check the same deal first with clipboard access, then with access refused. Both paths preserve the complete message and clean link. Escape returns focus to Copy deal text. Only the explicit share action invokes the share sheet.
- On every visit the card re-evaluates validity from the current Toronto date. The original link carries only the offer id, even when copied from a page with a query and fragment.
- An expired flyer states its closing date and a stale shelf observation names its last check. A missing id must not offer Share or a guessed alternative.
- If the share sheet fails or is absent, copy the complete card text and announce success once. When neither API works, preselect that same text in the dialog. Closing returns focus to Share.
- Check the three fields sent to the native share sheet against a fixed offer. A cancellation is terminal. It must not initiate a clipboard write or display feedback.
- “Copy deal text” calls `ShareService.copy` directly. It uses the same message and canonical card address as Share. A clipboard refusal opens the selected text, and closing the dialog returns focus to the invoking control.
- Each card reuses `CompareButton`. Only the displayed id is toggled, and the comparison selection, three-offer refusal and Undo stay with `CompareStore`.
- The card uses the shared `SaveButton` with the displayed id and a product and store label. Saved state and announcements come from `ShortlistStore`, including after a reload.
- Use the same `shelfAlternatives` result for the card and its shared text. Never label a matching price as lower. A shelf card itself carries its caveat and confirmation advice.
- The share text carries the primary source and all lower and equal shelf observations for a current best buy. Include each store, its advertised pack and amount, any condition, the check date and source. Require confirmation in store and never include the shopper’s saved list or query string.
- The blank ticket explains how to save an offer and links directly to the leaderboard. One save has one polite announcement. Repeated activation keeps the original saved entry.
- Missing ids count toward the 30-offer limit. Refusing a new id leaves the saved order, timestamps and unsaved button state intact.
- Do not prune a saved id when the refreshed catalog lacks it. Keep the original position but omit its price, source and contribution to savings until the shopper removes it.
- Preserve the order added across reloads. A second removal supersedes the first Undo. Focus moves to Undo when a row is removed and returns to the restored row on activation.
- If the saved ids include the best buy or another flyer tied with it, show each current lower or matching shelf observation once. Keep the original advertised amount and pack, store, conditions, caveat, local check date and direct source together. Do not add observations to the ticket or to a saving.
- Show “Not a current price” in the ticket body alongside an expired or stale price, with the dated validity badge. The line stays available for removal.
- Show one saving per qualifying kind. Mark every joint low within its own group. When all prices are tied, say they cost the same. Changing the display unit leaves the 12 L difference intact.
- `ticketSavings` takes the current ranked lines, splits them by `kindOf`, then subtracts the exact 12 L fractions within each group. At least two offers are needed for a stub. Keep equal prices with a zero difference, and keep the original ticket order.
- `LISTA_LIMIT` is 30, following decision D-01. `add` returns `added`, `present` or `full`.
- `remove` keeps the entry and its position in `held`. `undo` puts it back, and any other change ends that chance.
- A saved id that the catalog no longer holds shows "No longer listed" with a remove control.
- `buildShareData` receives offer facts only. Validity is written as dates, because a message may be read on another day.
- The shared address is `deal/<offer id>` on the base address of the site, without the query of the visitor.
- `ShareOutcome` is `shared`, `cancelled`, `copied` or `manual`. A cancelled share sheet shows no message.

### Data and state

Each `ListaEntry` has an `id` and `addedAt`, stored under `sorso.v1.lista`. Another tab updates the list through `DeviceStorage.watch`. The deal card keeps no state beyond its open dialogs.

### Failure handling

An unknown offer id shows "Offer not found" with a link to current offers. A lapsed card states when the price ended or when it was last checked. A failed catalog load shows `LoadError`.

### Security

The offer id from the address is only compared with catalog ids. Shared text holds nothing about the visitor.

### Dependencies

[Device state](../../platform/resilience-notices/README.md) stores the list, and [provenance](../../trust/guide-provenance/README.md) opens the proof of each offer. [Static build](../../delivery/static-build/README.md) writes a page for each deal address.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-026` | `L1-007` | A shopping list styled as a store ticket, at `/lista`, holding at most 30 offers on the device (D-01). |
| `L2-027` | `L1-007` | Each offer has a card at `/deal/<offer id>` with store, address, product, price in the selected unit, advertised price, status, any caveat or condition, date checked and source. |

## Diagrams

### System context

A shared card leaves the site through the share sheet or clipboard of the device, on the action of the shopper.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The list lives in device storage, and the static host serves each deal address directly.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`ShortlistStore` serves the save control and the ticket. The deal page prepares the text and hands it to `ShareService`.

![C4 component view for La Mia Lista and the deal card](diagrams/c4-component.png)

### Class structure

`ListaEntry` is the only stored type. `ShareData` is built for one share and then discarded.

![Class diagram for La Mia Lista and the deal card](diagrams/class-structure.png)

### Behaviour — save, remove and undo

The store holds the last removal with its position, so undo restores the order of the ticket.

![Sequence diagram: save, remove and undo](diagrams/sequence-save.png)

### Behaviour — share a deal

Each fallback runs only when the one before it is absent or fails, and a cancelled sheet ends the flow.

![Sequence diagram: share a deal](diagrams/sequence-share.png)
