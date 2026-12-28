# Device state, notices and recovery

## Overview

A phone in a grocery aisle loses its signal, and a browser may block storage. This feature keeps the site useful in both cases and tells the shopper what is wrong and what still works.

**codec** — definition of what one stored key may hold, with its default value

**notice** — message at the top of each page about a lasting condition

**toast** — short message that confirms or refuses one action

**skeleton** — placeholder in the shape of the content that is still loading

Four choices are stored: unit, theme, comparison and La Mia Lista. Filters, sort, calculator entries and chat are never stored.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `DeviceStorage` | `core/device-storage.ts` | The only code that touches `localStorage`; it never throws |
| `Codec` and `CODECS` | `core/codecs.ts` | Key, default and decoder for each stored value |
| `CatalogRepository` | `catalog/catalog-repository.ts` | Loads, times out and retries |
| `LoadingSkeleton` | `loading-skeleton/loading-skeleton.ts` | Placeholder with a way to check a price at once |
| `LoadError` | `load-error/load-error.ts` | Failure view for `load`, `version` or `offline` |
| `StickerSum` | `sticker-sum/sticker-sum.ts` | Price per litre without a catalog |
| `SectionError` | `section-error/section-error.ts` | Replaces one failed section |
| `NoMatches` | `no-matches/no-matches.ts` | Ways back from filters that match nothing |
| `NoticeArea` | `notice-area/notice-area.ts` | Offline, stale, unsaved, rejected record, reset and dropped notices |
| `ToastStore`, `Toasts`, `Toast` | `toasts/toast-store.ts`, `toasts/toasts.ts`, `toast/toast.ts` | At most three messages in one live region |
| `ConnectivityStore` | `connectivity/connectivity-store.ts` | Online state of the device |
| `prepareForOffline` | `offline/offline-ready.ts` | Fetches the remaining code during idle time after the first pointer, wheel or keyboard action |

### Rules

- Evaluate each condition separately. A restored connection, a corrected device clock, a replacement catalog or a successful local save clears only the matching notice and leaves the active view intact.
- Track failed edits by key. A successful edit clears only its own failure. Keep other in-memory changes intact across reads and unrelated preference writes. Dismissal lasts until recovery, and a later failure gets a fresh notice with no second console warning.
- Use compact vertical spacing only for multiple notices on phones. Keep the entire page heading between the last notice and the tabs at 360 × 640, including an expired deal with its own warning.
- Give the shared notice area the number of excluded records. Never render their names, identifiers or prices. Show one dismissible warning for the loaded catalog, including a direct entry to a valid card.
- Place the named Notices region before the header on every route. Explain the limits of loaded prices offline, show the last verification date when stale and state how long blocked device choices last. Only optional notices offer dismissal.
- Only the newest outlet renders messages. Keep an ordinary confirmation’s unused time with the message when a dialog opens or closes. The dialog’s links and dismissal buttons stay keyboard reachable.
- Keep confirmations centered, above the tab bar on phones and below the header on wide screens. Reposition a stack if a focused control moves into its space, keeping a scrollable stack for short windows.
- Leave a refusal until a dismissal or a change that frees space, including in another tab. When the stack fills, evict the oldest ordinary confirmation ahead of any refusal or available Undo. The browser assistant returns its own unavailable result for an ineligible ID without starting a UI action.
- Count only unfocused time toward a routine confirmation’s five-second lifetime. Moving between its link and dismiss button retains the remaining time. Undo has no automatic deadline and ends when the underlying edit is superseded.
- A successful confirmation stays until five seconds after it appears. The shopper keeps focus on the initiating control. Focused messages and Undo are separate cases.
- Announce additions as a status. Use “See list” for /lista and “Compare” for /compare, with an explicit dismiss button. Following the link dismisses that confirmation.
- Before adding to the ticket, refresh its validated contents from the device. Read the current value on a storage event too, so an older queued event cannot undo a newer save. Leave visit-only choices intact when storage is unavailable.
- A stored value is written as `{ v: 1, value }`. A wrong version, type or value resets that key alone.
- `compareCodec` and `listaCodec` keep valid entries, drop duplicates and apply their limits. The repaired value is written back, so its notice appears once.
- `ThemeStore` reads the changed choice in the storage listener and reapplies it to the document. A cleared choice follows the system.
- `CompareStore` accepts the decoded selection from another tab, then removes unavailable ids when the catalog is ready. The receiving tab does not announce a local add.
- `UnitStore` listens for changes to `unitCodec` through `DeviceStorage.watch`. A change in another tab updates the local signal without a second write.
- When a read or write throws, the value stays in memory and `unavailable` turns true.
- A catalog request ends after 10 seconds. An offline failure is tried again once when the connection returns.
- A failure writes one console message without any stored content.
- A `good` toast leaves by itself unless it holds focus or offers Undo. A `warn` toast is an alert and stays until dismissed.
- A modal dialog hosts its own `Toasts`. `ToastStore.outlet` selects the last one, so no message hides behind a dialog.

### States

| State | Condition | View |
|---|---|---|
| Loading | Request held | `LoadingSkeleton`, region marked busy |
| Failed | 404, 500, invalid JSON or timeout | `LoadError` with a retry and `StickerSum` |
| Offline at first load | No connection | `LoadError` with the reason `offline` |
| Offline later | Connection lost after loading | Content stays; notice in `NoticeArea` |
| No match | Filters leave nothing | `NoMatches` |
| No current still flyer | No current still flyer applies | `Hero` in its `lapsed` view |
| No current offers | The entire current set is empty before filtering | `Leaderboard` gives the catalog check date and the number of old offers available to reveal |
| Section failed | Unexpected error in one section | `SectionError`; the rest works |

### Security

Stored text is untrusted. Only shapes that a codec accepts reach a store, and an id is matched against a fixed pattern.

### Dependencies

[Catalog validation](../../catalog/catalog-validation/README.md) defines the load result. [Units](../../pricing/units-calculator/README.md) supply the sum for `StickerSum`.

### Test strategy

After the first load fails, take the page offline and change the pack and sticker price. Verify a rounded per-litre value, then an invalid-price message and recovery. No comparison or retry may appear as a consequence of typing.

Force a single bearing calculation to fail inside the deferred radar in a test tab. Check the error boundary and its reset separately from a missing JavaScript download. Keep the selected price unit, document and loaded catalog during recovery.

Deliver the static shell, fail its first catalog request while offline, then dispatch a return to online and count subsequent catalog requests. Verify the same document, preloaded scripts and valid price state during the next disconnection.

Block one catalog request at a time. Each failure gets one application warning without response contents. Release a handled timeout, retry and check for a second request in the original document. A retry must also return focus to the loaded view.

Open the local calculator with the keyboard while the host holds the request. Verify the input focus, selected volume, exact per-litre result, absence of a server form and the loaded board after release.

Hold the catalog response on a narrow and a wide display. Count loading status regions, check the busy state and inspect placeholder animations before release. Observe layout shifts between the settled placeholders and the loaded list. The throttled five-run measurement is separate.

Interleave duplicates and malformed entries with valid ones before both storage limits. The first valid occurrence wins. Compare the repaired storage and rendered lists across navigation and reload.

Seed one unusable stored value alongside three valid values. Compare the full serialized data after repair. Check the named notice, reload with the repaired version and verify that the same notice does not recur.

Reject the first ticket write with QuotaExceededError, restore the original storage method immediately and verify the next edit writes the entire in-memory ticket. Check the order again after a reload.

Make access to localStorage throw before the theme script runs. The four device choices stay usable in memory. Count one non-sensitive console diagnostic, dismiss the one notice and continue navigating in the same tab.

`journeys.spec.ts` covers a filter that matches nothing and the stale notice. `tabs.spec.ts` checks all four shared choices with two live pages. It checks the exact keys and values after filtering, calculating and asking a question. `recovery.spec.ts` covers failed loads, damaged storage, reconnecting, a failed section and calculations without the catalog. Toast timing is verified separately.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-039` | `L1-012` | Only unit, theme, comparison and La Mia Lista are stored, in `localStorage` under keys beginning `sorso.v1.`. Filters, sort, calculator entries and chat are not stored. |
| `L2-040` | `L1-012` | Storage unavailable or full. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-041` | `L1-012` | Corrupted or outdated stored state. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-043` | `L1-013` | Loading state. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-044` | `L1-013` | No-match and no-current states. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-046` | `L1-013` | Load failure, offline and retry. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-064` | `L1-013` | **Notices** sit at the top of every page and describe a lasting condition. **Toasts** confirm an action. |

## Diagrams

### System context

The feature serves the shopper when the connection or the browser fails; no external system takes part.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The application keeps working when either the static host or device storage is unavailable.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

Stores write through `DeviceStorage`, and `NoticeArea` reads every lasting condition from one place each.

![C4 component view for device state, notices and recovery](diagrams/c4-component.png)

### Class structure

Each `Codec` names its default and its decoder. `DeviceStorage` applies them without knowledge of the features.

![Class diagram for device state, notices and recovery](diagrams/class-structure.png)

### Behaviour — fail, retry and recover

The failure state offers a sum that needs no catalog, and the content returns without a page reload.

![Sequence diagram: fail, retry and recover](diagrams/sequence-retry.png)

### Behaviour — repair or lose storage

One bad value resets itself alone. Blocked storage leaves the choice in memory for the visit.

![Sequence diagram: repair or lose storage](diagrams/sequence-storage.png)

### Behaviour — confirm or refuse an action

The tone decides both the live region and how long the message stays.

![Sequence diagram: confirm or refuse an action](diagrams/sequence-toast.png)
