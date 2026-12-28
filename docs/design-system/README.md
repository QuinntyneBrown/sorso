# sorso design system

Extracted from [docs/mocks](../mocks/README.md) on 2026-12-28. Open [index.html](index.html) in a browser; no server is needed.

Prices, stores and dates in the examples are copied from the mocks. They are not live.

## Status

The app uses these tokens for its body type, foreground, canvas and page gutters. The remaining original components declare only extra tokens. [One dollar buys](components/dollar.html) uses the new design. Existing screens retain their styles in `frontend/src/styles/` until their migration. The CSS budget stays at 30 KB.

The fonts in `assets/fonts/` are shared by both.

## Foundations

| Page | Covers |
|---|---|
| [Colour](foundations/color.html) | Water, ink and one lemon, in light and dark, with every contrast pair. |
| [Typography](foundations/typography.html) | Bodoni Moda for prices and headings, Archivo for the rest. |
| [Spacing](foundations/spacing.html) | A 4px grid, and what goes between what. |
| [Layout](foundations/layout.html) | Column, gutters, breakpoints and page templates. |
| [Elevation](foundations/elevation.html) | Depth without shadows, and the order of layers. |
| [Shape](foundations/shape.html) | Five radii, a pill, and four edges. |
| [Motion](foundations/motion.html) | Durations and curves you can play, and reduced motion. |
| [Iconography](foundations/iconography.html) | The line icons, their sizes and their names. |
| [Theming](foundations/theming.html) | How light, dark, water and paper work. |
| [Responsive](foundations/responsive.html) | What changes between a phone and a desktop. |
| [Accessibility](foundations/accessibility.html) | What the system promises under WCAG 2.2 AA. |
| [Content](foundations/content.html) | How sorso writes prices, dates, errors and Italian. |

## Components

60 components. 52 come from the mocks. The remaining 8 are held in reserve.

| Component | Shown | States | Source mocks |
|---|---|---|---|
| [Button](components/button.html) | Filled, Lemon and outlined, on water, Outlined | default, hover, focus, pressed, disabled | dialogs/copy-deal/default, dialogs/dossier/default (121 in all) |
| [Icon button](components/icon-button.html) | Close, Theme switch | default, hover, focus, disabled | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Action](components/action.html) | A row of actions, Pressed | default, hover, focus | dialogs/copy-deal/default, dialogs/dossier/default (118 in all) |
| [Link](components/link.html) | In fine print, Under water | default, hover, focus | dialogs/copy-deal/default, dialogs/dossier/default (130 in all) |
| [Menu](components/menu.html) | Actions | default, hover, focus, pressed | in reserve |
| [Number field](components/text-field.html) | In a sentence, With errors | default, focus | pages/calculator/default, pages/home/default (33 in all) |
| [Text area](components/textarea.html) | Read-only, to copy by hand | default, focus | dialogs/copy-deal/default, dialogs/filters/default (6 in all) |
| [Select](components/select.html) | Filter sentence | default, focus | dialogs/filters/default, dialogs/proof/default (63 in all) |
| [Checkbox group](components/checkbox.html) | Brands | default, focus, disabled | dialogs/filters/default, dialogs/filters/no-results (3 in all) |
| [Unit switch](components/unit-switch.html) | In the header | default, focus | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Switch](components/switch.html) | Off and on | default, hover, focus, disabled | in reserve |
| [Form field](components/form-field.html) | Label and control, Error | default, focus | dialogs/copy-deal/default, dialogs/filters/default (8 in all) |
| [Form layout](components/form-layout.html) | Filter dialog foot | container | dialogs/copy-deal/default, dialogs/dossier/default (25 in all) |
| [Filter sentence](components/sentence.html) | At rest, With filters on | container | dialogs/filters/default, dialogs/proof/default (72 in all) |
| [Composer](components/composer.html) | Empty, With a draft | default, focus, disabled | pages/chat/default, pages/chat/answered (25 in all) |
| [Top bar](components/top-bar.html) | Top bar | default, hover, focus | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Tab bar](components/tab-bar.html) | Tab bar | container | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Guide contents](components/sidebar-navigation.html) | Topics | default, hover, focus | pages/guide/default, pages/guide/error (7 in all) |
| [Tabs](components/tabs.html) | Two tabs | default, hover, focus, disabled | in reserve |
| [Breadcrumb](components/breadcrumb.html) | Two levels | default, hover, focus | in reserve |
| [Pagination](components/pagination.html) | Numbered | default, hover, focus, pressed | in reserve |
| [Skip link](components/skip-link.html) | Shown on focus | default, focus | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Footer](components/footer.html) | Footer | container | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Container, region and water](components/container.html) | Text on the page and in water | container | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Card](components/card.html) | Plain, linked and chosen | default, hover, focus, pressed | in reserve |
| [Dialog](components/dialog.html) | Head | container | dialogs/copy-deal/default, dialogs/dossier/default (28 in all) |
| [Drawer](components/drawer.html) | An offer in the drawer | container | dialogs/copy-deal/default, dialogs/dossier/default (28 in all) |
| [Disclosure](components/disclosure.html) | Folded note, Open note | default, focus | dialogs/dossier/default, pages/guide/default (39 in all) |
| [Tooltip](components/tooltip.html) | Shown | default, hover | in reserve |
| [Divider](components/divider.html) | Hairline, strong and dashed | container |  (0 in all) |
| [Paper and receipt](components/receipt.html) | Proof of a price | container | dialogs/proof/default, pages/lista/default (14 in all) |
| [Hero: price at the waterline](components/hero.html) | Hero: price at the waterline | container | dialogs/copy-deal/default, pages/deal/default (22 in all) |
| [Best buy facts](components/depth.html) | Facts and a price worth a call | default, hover, focus | pages/compare/default, pages/home/default (23 in all) |
| [One dollar buys](components/dollar.html) | One dollar buys | container | pages/home/default, pages/one-dollar/default (13 in all) |
| [Offer row](components/offer-row.html) | Best and next, Open, A shelf price, Lapsed | default, hover, focus, open | dialogs/filters/default, dialogs/proof/default (50 in all) |
| [Comparison table](components/versus.html) | Three offers, Suggestions | default, hover, focus | pages/compare/default, pages/compare/cleared (13 in all) |
| [Vessel](components/vessel.html) | Best and others | container | pages/compare/default, pages/compare/expired (11 in all) |
| [Truth Calculator](components/calculator.html) | The answer in words | container | pages/calculator/default, pages/home/default (23 in all) |
| [Store radar](components/radar.html) | Pins | default, focus | dialogs/dossier/default, pages/home/default (34 in all) |
| [Store list](components/store-list.html) | Stores | default, hover, focus | dialogs/dossier/default, pages/home/default (32 in all) |
| [Lista ticket](components/ticket.html) | Ticket, What it saves | container | pages/lista/default, pages/lista/empty (8 in all) |
| [Deal card](components/poster.html) | Poster and facts | container | dialogs/copy-deal/default, pages/deal/default (12 in all) |
| [Packs and cases](components/packs.html) | Twelve cans and a case | container | pages/guide/default, pages/guide/error (7 in all) |
| [Figure and headings](components/figure.html) | From display to fine print | container | dialogs/copy-deal/default, dialogs/dossier/default (167 in all) |
| [Data table](components/table.html) | Two offers | container | pages/compare/default, pages/compare/expired (11 in all) |
| [List](components/list.html) | Offers in an answer | container | dialogs/dossier/default, dialogs/dossier/freshco (29 in all) |
| [Facts](components/description-list.html) | An offer’s facts | container | dialogs/copy-deal/default, dialogs/dossier/default (70 in all) |
| [Store initial](components/avatar.html) | Three sizes | container | in reserve |
| [Flag](components/flag.html) | Shelf price, Lapsed | container | dialogs/filters/default, dialogs/proof/default (61 in all) |
| [Chip](components/chip.html) | Off and on | default, hover, focus, pressed, disabled | pages/leaderboard/default, pages/leaderboard/filtered (54 in all) |
| [Conversation](components/conversation.html) | One turn, Starters | default, hover, focus | pages/chat/default, pages/chat/answered (25 in all) |
| [Toast](components/toast.html) | Added, with a next step, Undo | container | notifications/toast/compare-added, notifications/toast/copied (10 in all) |
| [Notice](components/notice.html) | One notice, Stacked | container | notifications/banner/dropped-offer, notifications/banner/info (7 in all) |
| [Inline message](components/inline-message.html) | Error, Caveat | container | pages/compare/default, pages/lista/default (14 in all) |
| [Meter and progress](components/progress-bar.html) | Score parts, Download | container | dialogs/score/default, dialogs/score/last-day (4 in all) |
| [Drops](components/spinner.html) | Waiting | container | pages/chat/loading, pages/chat/thinking (2 in all) |
| [Skeleton](components/skeleton.html) | Vessels | container | pages/compare/loading, pages/deal/loading (7 in all) |
| [Empty state](components/empty-state.html) | No matches, No current deal | container | pages/lista/default, dialogs/filters/no-results (30 in all) |
| [Not found](components/error-page.html) | Not found | container | dialogs/copy-deal/default, pages/deal/default (22 in all) |
| [Section error](components/section-error.html) | Calculator | container | pages/calculator/error, pages/home/section-error (4 in all) |

## Patterns

| Pattern | Covers |
|---|---|
| [Forms](patterns/forms.html) | Sentences you fill in, and the filter dialog. |
| [Feedback and loading](patterns/feedback.html) | Which message to use for what, and how to wait. |
| [Empty and error states](patterns/empty-states.html) | What to say when there is nothing to show. |
| [Navigation and page structure](patterns/navigation.html) | Five links, one long page, and a way back. |
| [Dialogs and overlays](patterns/dialogs.html) | Short detours that come straight back. |
| [Tables and lists](patterns/tables.html) | Ranked offers, stores and comparisons. |
| [Notifications](patterns/notifications.html) | Toasts and notices: when, where, and for how long. |
| [Content and tone](patterns/content.html) | How a price is written, wherever it appears. |

## Tokens

- [`tokens/tokens.css`](tokens/tokens.css): the source of truth, with light and dark themes (271 tokens).
- [`tokens/tokens.json`](tokens/tokens.json): the same in DTCG form, generated from it.
- [`tokens/contrast-pairs.json`](tokens/contrast-pairs.json): every foreground and background pair that must pass.
- [`assets/components.css`](assets/components.css): every component class, also used by the mocks.

## Changelog

**2026-12-28: first extraction from the mocks.** The stylesheets that were here moved, unchanged, to `frontend/src/styles/`.

- Colour: the page, text, accent, border, focus and danger roles take the mocks’ values. The water, winner, paper, poster and map roles are new.
- Names kept: `--color-bg-*`, `--color-fg-*`, `--color-border-*`, `--color-accent*`, `--color-focus-*`, status colours, `--space-*`, `--radius-*`, `--font-size-*`, `--text-*`, `--z-*`, `--duration-*`.
- Names dropped: pixel-named steps (`--size-*`, `--border-1` and so on, `--font-size-72`) and the app-only colours (`--color-pool`, `--color-marble`, `--color-counter` and similar). The app’s own copy still has them.
- `--radius-lg` is 28px (was 22px) and `--radius-xl` is 44px (was 28px).

## Drift found in the mocks

| Where | Issue | Resolution |
|---|---|---|
| `.offer-row__track` | corner radius 3px 999px 999px 3px | 2px 999px 999px 2px |
| `.store-list__item` | corner radius 10px | 14px |
| `.dialog--side` | corner radius 36px 0 0 36px | 28px 0 0 28px |
| `.meter` | corner radius 2px 7px 7px 2px | 2px 6px 6px 2px |
| `.meter__fill` | corner radius 0 7px 7px 0 | 0 6px 6px 0 |
| `.check-group__box` | corner radius 7px | 6px |
| `.field__control` | corner radius 12px | 14px |
| `.poster` | corner radius 10px | 14px |
| `.composer__input` | corner radius 42px | 44px |
| `.turn__q` | corner radius 28px 28px 4px 28px | 28px 28px 2px 28px |
| `.skeleton` | corner radius 8px | 6px |
| `.tab-bar__link[aria-current]::before` | corner radius 0 0 3px 3px | 0 0 2px 2px |
| `.toast` | corner radius 24px | 28px |
| `.skeleton--poster` | corner radius 10px | 14px |
| Colours in `docs/mocks/assets/tokens.css` | Raw hex values, some shared by several roles | 61 named primitives; every role points at one |
| Durations and curves in `ui.css` | 3 raw durations and 8 raw curves | Named `--duration-*` and `--ease-*` tokens, same values |
| Spacing | 272 values already on the 4px grid | Now `--space-*` tokens, same values |
| Sizes that belong to one component | 376 pixel values left as they are | Kept: heights, column widths and type steps for narrow phones. Snapping them would redraw the design |

## Verification

Run on 2026-12-28.

| Check | Result |
|---|---|
| `check_design_system.py` | 81 pages, 0 errors, 0 warnings |
| `check_contrast.py` | 152 pairs pass in the two themes, 0 fail |
| axe, WCAG 2.2 A and AA, all 81 pages | No failures, light at 1280px and dark at 360px (embedded mocks were left out) |
| Sideways scroll, all pages at 360px and 1280px, both themes | None. Wide examples of the radar and top bar scroll inside their own box |
| Mocks before and after they moved to this system | 18 mocks compared at 360px and 1280px, both themes: only the corners listed above changed |
| `check_mocks.py` | 167 mocks, 0 errors, 0 warnings |

Not checked: a screen reader, real phones, and browsers other than Chromium. A sample of pages was reviewed by eye, not all 81.
