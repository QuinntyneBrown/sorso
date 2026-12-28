# Store radar and store dossier

## Overview

A low price helps only when the store is near. The radar shows where each checked store lies relative to `L5A 4E6`, and the dossier holds what the catalog knows about one store.

**anchor** — point at the centre of the radar, `43.571173, -79.602794`

**bearing** — direction from the anchor to a store, clockwise from north

**dossier** — modal view of one store at `/store/<store id>`

**leader** — line from a moved marker to the true position of its store

The radar uses no map service. A list beside it has the same stores and actions, and serves shoppers who do not use the drawing.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `StoreList` | `store-list/store-list.ts` | The list equivalent of the pins, with source and directions links |
| `Radar` | `radar/radar.ts` | Drawing and list of all stores |
| `project`, `place`, `radiusFor`, `spread` | `domain/geo.ts` | Position, scale and separation of markers |
| `Dossier` | `dossier/dossier.ts` | Drawer from 768px and bottom sheet below it |
| `DossierOffer` | `dossier-offer/dossier-offer.ts` | One offer inside the dossier |
| `dossierFor`, `notesFor` | `domain/dossier.ts` | Facts, offers and notes of one store |
| `Directions` | `directions/directions.ts` | Google Maps and Apple Maps links |
| `directionsUrls` | `domain/directions.ts` | Builds both addresses |
| `StoreNotFound` | `store-not-found/store-not-found.ts` | View for an unknown store id |
| `injectOpenDossier` | `core/open-dossier.ts` | Goes to the store address and keeps the opener focused |

### Rules

- When entering directly at #radar wait for the leaderboard to settle before moving focus to the heading. If the shopper already focused a radar control, cancel the delayed heading request.
- Use the store-offers grid for each status group. Lead with the product and right-aligned price, then show its unit, pack, status, conditions, check date and proof. Keep the offer actions reachable when they wrap. For a store without a current price show the audit instead of a price row.
- Keep the aisle note beside the store’s own verification date and sources. Group the road distance, drive and transit ranges, walk alternative and route with the address. Render the flyer cycle in its own labelled section.
- Give the address a Getting there heading. Keep the store’s checked date, holiday note and phone together under Regular hours. A missing number has no phone link.
- Use the native modal as a full-width bottom sheet up to 767px and a 640px right drawer above that. Scroll the facts between the heading and directions when space permits. Only a click outside the panel dismisses it via the backdrop.
- Use a native disclosure below the map and list. Count omitted stores in the summary. Keep the road and straight-line distinction above the map and repeat it with the pin key and dated audit notes.
- Present the map and numbered list on a deep water background. Each list button opens the store and carries its number and name. Show the amount with its unit and status or an explicit absence, plus the catalog road distance and drive estimate. Make Directions and Source separate keyboard targets.
- Pointing to a store in either view marks its numbered pin and underlines the same store name. The focused store takes priority. The halo never intercepts a touch. Returning from a dossier restores the original pin or list control.
- Keep the measured bearing and square-root distance scale. Draw the two labelled rings with the water crest and shadow tokens and use a droplet at the postal code. Current locations use filled circles, the winning flyer uses a yellow double circle, and a dashed diamond marks an unpriced store. Preserve the square for regional locations.
- The flyer panel draws its store links, dates, terms and validity from the winning and tied flyer records only. The general list can point to a separate, lower shelf price at the very same store.
- Derive each row’s calendar date and source from the very same lowest offer as the displayed amount, including a shelf price. Format the verification instant in Toronto. Keep the source link outside the open-store button. A row with no price has neither a check date for a price nor a price link.
- Native close restores the opener before the return through history finishes. If the shopper has already moved to another control on the page, preserve that new focus when removing the drawer.
- If a damaged record has no phone number, keep the dossier usable. Replace the phone link with “Phone number not published.” Hours still carry the date checked.
- A restored fragment such as `#radar` or `#leaderboard` must not take keyboard focus from the opener after a dossier closes. Home ignores fragment focus requests while the outgoing dossier is still mounted. Direct links and the recovery link from an unknown store still focus their destination.
- `project` gives the great-circle distance and the bearing. `radiusFor` uses a square-root scale, so the crowded centre receives more room.
- `spread` moves markers apart until they no longer overlap. The same input always gives the same drawing, and a moved marker keeps a leader.
- Each store shows the lowest price per litre current there, from `lowestOffer`, whether flyer or shelf. A flyer price wins a tie, and a price with no size shows only when the store has no other. A shelf price says so in the list and in the marker's name.
- The panel above the map and the two rings mark the lowest still water on a flyer, and say "on a flyer", as a store's shelf price can be lower.
- Stores are numbered by driving distance. The best buy has two rings, and a store with no price is a dashed diamond.
- `dossierFor` separates `current`, `upcoming` and `lapsed` offers. A store without a price shows its `auditNote`.
- While the dossier is open, a style rule on the page body stops the page behind it from scrolling.
- Hours recorded as `null` read as not published. No view claims that a store is open.
- Drive and transit times are catalog ranges with the word estimate. Distances have two decimals and are by road. Ring labels are straight-line.

### Data and state

The open store is the `:id` part of the address, a child route of `Home`. The prices page therefore stays in place behind the dossier. `Home.storeId` follows the router.

### Failure handling

`Home.unknownStore` shows `StoreNotFound` for an id that the catalog does not hold. Closing uses browser history when the dossier was opened inside the site, and otherwise goes to `/`. Focus returns to the opener, or to the page heading when the opener is gone.

### Security

The store id from the address is only compared with catalog ids. External links have `rel="noopener noreferrer"` and hold no visitor data. The site never requests the device location.

### Dependencies

[Leaderboard](../../discovery/leaderboard-filters/README.md) supplies `board`, `lowestOffer` and `offerView`, and [Il Sorso](../../pricing/il-sorso/README.md) supplies scores.

### Test strategy

Compare both provider URLs and query fields at every branch, then activate each link. Intercept the new tab locally before any request can reach a provider. Verify that its opener and referrer are empty and no location prompt occurs.

For the unpriced store retain the audit text, including its geographic caveat, without creating any offer or numeric price row. Hold hours at null and require the dated call prompt and correct telephone link.

Verify the current store group against all fixture records. Advance the clock through the beginning and end of one Metro flyer with the drawer still open, and confirm each change of group.

For each fixture store, compare rendered contact, travel, regular hours, check date, holiday note, water aisle, flyer cycle and sources with the original fields. Check the exact telephone action, road precision and estimate labels, including the optional walk.

Open No Frills directly over a loaded best buy. Separately use the sixth ranked store from the expanded leaderboard and use browser Back. Confirm the expanded results and focus survive. Follow the unknown store link all the way to the focused radar.

At 360px and 1280px, verify that the native store dialog is modal, the heading takes focus, Tab wraps in both directions and scrolling the backdrop leaves the page still. Close by Escape, button or backdrop and check the opener and page scroll lock.

At 360px, verify the accessible list button for every pin and open the same store from the map and the list by pointer, Enter and Space. Wait for navigation back to the radar before starting the next action.

Compare the sign of each SVG translation with the store coordinates relative to the fixture origin. Verify the 2 km and 5 km ring text separately from the road-distance explanation.

Check each SVG button against the road-sorted fixture and corresponding list row. Count circles on the winning marker, inspect the dashed diamond on the unpriced store and retain the request guard throughout.

`journeys.spec.ts` checks each store's lowest price, shelf label, distance, drive estimate and directions link in the radar list, and opens the Costco dossier directly to check its audit note. `domain.spec.ts` covers ties, unsized and lapsed prices in `lowestOffer`.

### Not built

- **Short store list (`L2-019`).** The list shows all 8 stores at every width. Below 768px the design shows a short list and a control that reveals the rest. The number of stores in the short list is `<TO SUPPLY>`.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-019` | `L1-006` | The radar plots stores by bearing and straight-line distance from `43.571173, -79.602794`, north up, with labelled rings. It uses no third-party map. A list with the same stores and actions is its accessible equivalent. |
| `L2-020` | `L1-006` | A side drawer from 768px and a bottom sheet below it, at `/store/<store id>`. |
| `L2-021` | `L1-006` | Dossier content. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-022` | `L1-006` | Directions. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |
| `L2-023` | `L1-006` | Distance and travel-time labels. [L2.md](../../../specs/L2.md) states this requirement only as acceptance criteria. |

## Diagrams

### System context

Directions open in a map service that the shopper chooses; sorso sends that service only the postal code and the store address.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The radar and dossier load on demand from the static host and draw from the catalog already in memory.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`Home` hosts both views. Each opens a store through the router, so a dossier has its own address.

![C4 component view for the store radar and dossier](diagrams/c4-component.png)

### Class structure

`Dossier` in `domain/dossier.ts` is a value; the component of the same name renders it.

![Class diagram for the store radar and dossier](diagrams/class-structure.png)

### Behaviour — draw the radar

Positions depend only on the catalog, so a change of unit rewrites labels and moves no marker.

![Sequence diagram: draw the radar](diagrams/sequence-plot.png)

### Behaviour — open and close a dossier

The address changes first and the dossier follows it, so browser Back closes the dossier as well.

![Sequence diagram: open and close a dossier](diagrams/sequence-dossier.png)
