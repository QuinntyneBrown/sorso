# Issues

Work on sorso is tracked as numbered Markdown files in this folder, not in GitHub Issues. Create each one from [TEMPLATE.md](TEMPLATE.md).

## Browse

Run `npm run issues` and open `http://127.0.0.1:4321` (`PORT` overrides the port). It needs only Node, so `npm ci` is not required. The page updates when a file under `docs/` changes.

Without the server, open [tools/issues-viewer/index.html](../../tools/issues-viewer/index.html) from disk and pick the repository folder.

## Conventions

- **File name:** `NNN-short-slug.md`, numbered from `001` without gaps. Never reuse a number.
- **Title:** the first `# ` heading, `# NNN — Title`.
- **Meta line:** the first line containing `**Status:**`, with fields separated by `·`:

  `**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days`

  | Field | Values |
  | --- | --- |
  | Status | `Open` or `Completed` (`Done` and `Closed` also count as complete) |
  | Type | `Slice` or `Epic`; epics are left out of the slice metrics |
  | Journey | a code from [journeys.md](../journeys.md), or `n/a` |
  | Effort | a number of days |

- **Checklists:** `- [ ]` and `- [x]` items are counted for each issue.
- **Links:** relative links to `.md` files under `docs/` open inside the viewer.

## All issues

None yet. Add each new issue here.
