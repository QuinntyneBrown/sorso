# Definition of done

An issue in [docs/issues/](issues/README.md) is done when each of the eight steps below is settled, in this order. [AGENTS.md](../AGENTS.md) wins where it and this file differ.

## Ticking the checklist

| State | Written as | Meaning |
| --- | --- | --- |
| Not settled | `- [ ] 3. …` | Still to do, or blocked. |
| Done | `- [x] 3. …` | The work was done, or checked and found already true. |
| Does not apply | `- [ ] 3. … — N/A: <reason>`, ticked `- [x]` when the issue is completed | The step has nothing to act on in this issue. |

- A step is N/A only for the reason given under it below, or one as concrete. Effort, time or a missing account never make a step N/A.
- A step that applies but cannot be finished, for example because it needs the owner's decision, account, purchase or manual check, stays unticked. The issue stays `Open` and its Notes say exactly what is needed.
- A **UI change** is one a shopper can see or operate: layout, look, wording, a control or a state. Steps 3–5 apply to UI changes only. If a change only corrects wording or data within a layout that is already designed, they are N/A, but any mock that shows the old wording or data is corrected.

## The eight steps

### 1. L1/L2 requirements added or updated

Every behaviour the issue adds or changes is in [L1](specs/L1.md) and [L2](specs/L2.md), with Given/When/Then acceptance criteria, and the issue links the L2 entries. Keep existing numbers.

**N/A** when the issue changes no product behaviour, such as a process document or a decision that alters no requirement.

### 2. Journeys updated at start

Before the work starts, [journeys.md](journeys.md) has the issue's journey, with an estimate in days and a completion percentage that match what is now known.

**N/A** when the issue's journey is `n/a`.

### 3. Magic Patterns design confirmed (UI)

Every affected screen, dialog and state exists in the [sorso design in Magic Patterns](https://www.magicpatterns.com/os/cbWCMGpKdjGk646jqfgXzk), and it is added there first if missing. L2 decides behaviour; the design decides look and wording.

**N/A** when there is no UI change.

### 4. HTML mocks match the design (UI)

[docs/mocks](mocks/README.md) shows every affected state, in light and dark, on a phone and a desktop, as the design draws it. Where the design and L2 disagree, the mocks' README records it. `check_mocks.py` reports no errors.

**N/A** when there is no UI change.

### 5. Design system updated (UI)

Every new or changed component and token is in [docs/design-system](design-system/README.md), and `check_design_system.py` and `check_contrast.py` report no failures. The app takes its tokens and class names from there.

**N/A** when there is no UI change, or the change needs no new or changed component or token.

### 6. Detailed design written

Before the code, the matching design in [docs/detailed-designs](detailed-designs/README.md) describes what will be built. Once it is built, it no longer says "Not built" for that part.

**N/A** when the issue changes no code structure or behaviour that a design describes, such as documentation or catalog data only.

### 7. Acceptance tests written and failing, then passing; `npm test` green

- Each acceptance criterion the issue delivers has a test marked `// Traces to: L2-xxx`, or a recorded reason for a manual check (`L2-058`). Browser tests keep their locators in `frontend/e2e/pages/`.
- A test for new or changed behaviour is run before the code and fails for the expected reason. A test added for behaviour that already works is shown able to fail, by breaking that behaviour for one run and then restoring it.
- `npm test` passes before the push.

**N/A** for the tests when the issue changes no software, such as documentation or a recorded decision. `npm test` must still pass, so this step is ticked, not left out.

### 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

- **Requirement statuses.** Each L2 entry the issue delivers or changes has one status line directly under `**Traces to:**`:
  - `**Status:** Implemented` — every acceptance criterion passes its test or its recorded manual check.
  - `**Status:** Partial — <what is missing>` — anything less.

  An entry with no status line has not been assessed. It is not claimed as implemented or missing, and an issue only adds lines to the entries it works on.
- **Journeys.** [journeys.md](journeys.md) has the final estimate and completion percentage.
- **Issue.** `**Status:** Completed` and the checklist ticked; an epic that lists the issue has it ticked there; [docs/issues/README.md](issues/README.md) agrees with the issue's title, journey and estimate.
- **Push.** Commit as `NNN: <issue title>` and push to `main`, without force.

This step is never N/A as a whole. Leave out only the part that has nothing to act on: no L2 entry, or no journey.
