# 046 — Support forced colours, short windows and text spacing

**Status:** Open · **Type:** Epic · **Journey:** J20 · **Effort:** 0.55 days

## Goal

Chosen controls stay distinct in forced colours, sticky bars release in short windows, and text can be spaced out.

## Requirements

- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility
- [L2-049](../specs/L2.md#l2-049-motion-and-language) — Motion and language

## Design

- [App shell, theming and accessibility](../detailed-designs/platform/app-shell/README.md)

## Slices

**Reserved for:** `sorso-codex-065` only. Track progress here. Other processes skip this epic and its children.

- [x] [230 — Keep selected controls distinct in forced colours](230-keep-selected-controls-distinct-in-forced-colours.md)
- [x] [231 — Release the bars in a short viewport](231-release-the-bars-in-a-short-viewport.md)
- [x] [232 — Apply the text-spacing overrides](232-apply-the-text-spacing-overrides.md)
- [x] [233 — Check the target size of primary actions](233-check-the-target-size-of-primary-actions.md)
- [x] [234 — Make each status understandable without colour](234-make-each-status-understandable-without-colour.md)
- [x] [235 — Stop motion in reduced-motion mode](235-stop-motion-in-reduced-motion-mode.md)
- [x] [236 — Check continuous motion and flash limits](236-check-continuous-motion-and-flash-limits.md)
- [ ] [237 — Check English and Italian language markup](237-check-english-and-italian-language-markup.md)

- [x] [510 — Limit the bottle drops to five seconds](510-limit-the-bottle-drops-to-five-seconds.md)

## Notes

- No rule handles `forced-colors` or a height of 500px or less (L2-048.7-8). Test L2-048.5, target sizes and motion (L2-048.3, L2-049).
- Check each state as it is implemented and repeat the checks after [045](045-remove-the-old-stylesheets.md).
