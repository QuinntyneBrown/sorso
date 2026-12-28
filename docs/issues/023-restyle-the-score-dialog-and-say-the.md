# 023 — Restyle the score dialog and say the kinds are scored apart

**Status:** Completed · **Type:** Epic · **Journey:** J07 · **Effort:** 0.175 days

## Goal

"How this is scored" takes the new look and says still and sparkling water are scored apart.

## Requirements

- [L2-015](../specs/L2.md#l2-015-score-explanation-and-tie-breaks) — Score explanation and tie-breaks

## Design

- [Il Sorso score](../detailed-designs/pricing/il-sorso/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [279 — Explain separate scoring for each water kind](279-explain-separate-scoring-for-each-water-kind.md)
- [x] [280 — Style the score breakdown and bars](280-style-the-score-breakdown-and-bars.md)
- [x] [281 — Present the reason an offer has no score](281-present-the-reason-an-offer-has-no-score.md)

## Notes

- Take class names and layout from the [design system](../design-system/README.md) and the mocks; keep behaviour as it is (behaviour gaps have their own issues). Remove the old rules this view no longer uses.
- `score-dialog/score-dialog.html` never says it (L2-015.3). Mocks: `dialogs/score/`.
- The current modal supports the explanation. Use the dialog tokens from [008](008-move-the-app-shell-to-the-design.md) as the styling lands.
