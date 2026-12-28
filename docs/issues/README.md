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
- **Done:** [the definition of done](../definition-of-done.md) says what each checklist step means and when it is N/A.
- **Links:** relative links to `.md` files under `docs/` open inside the viewer.

## Reserved work

Only the Codex session that opened [065](065-check-the-built-content-security-policy.md) may implement or close issues marked **Reserved for** `sorso-codex-065`. Other processes skip these issues when choosing work. The reservation does not grant approval for owner decisions.

Each reserved slice covers one observable result. Start from a failing check, apply [the definition of done](../definition-of-done.md), and commit one slice at a time. Fetch `origin/main` before publishing, rebase local commits if it moved, run `npm test` on the result, push normally and verify the remote before the next slice.

## All issues

Pick the lowest ready slice in the relevant queue. An epic tracks its children and is complete only after they all pass. A dependency on an epic waits for all its children. "Owner" marks one that needs a decision, an account or a manual check by the owner (see its Notes).

| # | Issue | Journey | Days | Owner |
| --- | --- | --- | --- | --- |
| 001 | [Write the definition of done](001-write-the-definition-of-done.md) | n/a | 0.5 |  |
| 002 | [Pin browser tests to a fixture catalog and guard every journey](002-pin-browser-tests-to-a-fixture-catalog.md) | J22 | 2 |  |
| 003 | [Show each store's true lowest price on the radar list](003-show-each-stores-true-lowest-price-on.md) | J08 | 1 |  |
| 004 | [Stop Ask sorso substituting another water, brand or store](004-stop-ask-sorso-substituting-another-water-brand.md) | J17 | 1.5 |  |
| 005 | Epic · [Cover conversion, status and score rules with unit tests](005-cover-conversion-status-and-score-rules-with.md) | J16 | 0.525 |  |
| 006 | [Test the catalog tools and the browser record guard](006-test-the-catalog-tools-and-the-browser.md) | J21 | 2 |  |
| 007 | Epic · [Audit production dependencies in npm test](007-audit-production-dependencies-in-npm-test.md) | J22 | 0.175 |  |
| 008 | Epic · [Move the app shell to the design system](008-move-the-app-shell-to-the-design.md) | J20 | 0.7 |  |
| 009 | Epic · [Restyle notices and toasts and finish their behaviour](009-restyle-notices-and-toasts-and-finish-their.md) | J19 | 0.55 |  |
| 010 | Epic · [Keep unit, theme and comparison in step across tabs](010-keep-unit-theme-and-comparison-in-step.md) | J19 | 0.3 |  |
| 011 | Epic · [Restyle the best buy](011-restyle-the-best-buy.md) | J01 | 0.7 |  |
| 012 | Epic · [Complete the best buy: shelf price actions, score and saving](012-complete-the-best-buy-shelf-price-actions.md) | J01 | 0.5 |  |
| 013 | Epic · [Add "One dollar buys"](013-add-one-dollar-buys.md) | J02 | 0.525 |  |
| 014 | Epic · [Restyle the leaderboard and the unpriced stores](014-restyle-the-leaderboard-and-the-unpriced-stores.md) | J03 | 0.575 |  |
| 015 | Epic · [Give every offer row all its facts in the chosen unit](015-give-every-offer-row-all-its-facts.md) | J04 | 0.4 |  |
| 016 | Epic · [Shorten the leaderboard with "Show all"](016-shorten-the-leaderboard-with-show-all.md) | J03 | 0.2 |  |
| 017 | Epic · [Say so when the leaderboard has no current offer](017-say-so-when-the-leaderboard-has-no.md) | J16 | 0.275 |  |
| 018 | Epic · [Restyle the filters, chips and no-match state](018-restyle-the-filters-chips-and-no-match.md) | J05 | 0.4 |  |
| 019 | Epic · [Add the filter sentence](019-add-the-filter-sentence.md) | J05 | 0.275 |  |
| 020 | Epic · [Correct the distance and store filter choices](020-correct-the-distance-and-store-filter-choices.md) | J05 | 0.1 |  |
| 021 | Epic · [List still and sparkling apart when sorted by score](021-list-still-and-sparkling-apart-when-sorted.md) | J05 | 0.225 |  |
| 022 | Epic · [Offer pairs of filters to remove when nothing matches](022-offer-pairs-of-filters-to-remove-when.md) | J19 | 0.15 |  |
| 023 | Epic · [Restyle the score dialog and say the kinds are scored apart](023-restyle-the-score-dialog-and-say-the.md) | J07 | 0.175 |  |
| 024 | Epic · [Restyle the proof dialog](024-restyle-the-proof-dialog.md) | J15 | 0.175 |  |
| 025 | Epic · [Restyle the store radar and list](025-restyle-the-store-radar-and-list.md) | J08 | 0.375 |  |
| 026 | Epic · [Show a short store list on phones](026-show-a-short-store-list-on-phones.md) | J08 | 0.175 | Yes |
| 027 | Epic · [Restyle the store dossier](027-restyle-the-store-dossier.md) | J09 | 0.3 |  |
| 028 | Epic · [Turn the Truth Calculator into a sentence in the new look](028-turn-the-truth-calculator-into-a-sentence.md) | J06 | 0.65 |  |
| 029 | Epic · [Restyle the comparison page](029-restyle-the-comparison-page.md) | J11 | 0.425 |  |
| 030 | Epic · [Add Undo and complete comparison suggestions](030-add-undo-and-complete-comparison-suggestions.md) | J11 | 0.425 |  |
| 031 | Epic · [Give each kind of comparison its own verdict and show advertised prices](031-give-each-kind-of-comparison-its-own.md) | J11 | 0.475 |  |
| 032 | Epic · [Restyle La Mia Lista](032-restyle-la-mia-lista.md) | J12 | 0.35 |  |
| 033 | Epic · [Complete the ticket: a sum per kind and visible warnings](033-complete-the-ticket-a-sum-per-kind.md) | J12 | 0.375 |  |
| 034 | Epic · [Restyle the deal card and copy dialog](034-restyle-the-deal-card-and-copy-dialog.md) | J13 | 0.225 |  |
| 035 | Epic · [Complete sharing: shelf price, list, compare and copy](035-complete-sharing-shelf-price-list-compare-and.md) | J13 | 0.4 |  |
| 036 | Epic · [Restyle the buyer's guide](036-restyle-the-buyers-guide.md) | J14 | 0.275 |  |
| 037 | Epic · [Finish the guide: folding topics, all seven listed, dated claims](037-finish-the-guide-folding-topics-all-seven.md) | J14 | 0.4 |  |
| 038 | Epic · [Restyle Ask sorso](038-restyle-ask-sorso.md) | J17 | 0.5 |  |
| 039 | Epic · [Answer questions about stores and end dates](039-answer-questions-about-stores-and-end-dates.md) | J17 | 0.3 |  |
| 040 | Epic · [Understand budgets and exclusions](040-understand-budgets-and-exclusions.md) | J17 | 0.375 |  |
| 041 | Epic · [Judge a typed deal and name the lower shelf price](041-judge-a-typed-deal-and-name-the.md) | J17 | 0.25 |  |
| 042 | Epic · [Verify the rest of Ask sorso](042-verify-the-rest-of-ask-sorso.md) | J17 | 0.65 |  |
| 043 | Epic · [Restyle loading, failure and not-found states](043-restyle-loading-failure-and-not-found-states.md) | J19 | 0.575 |  |
| 044 | Epic · [Name not-found views correctly and keep focus after the dossier](044-name-not-found-views-correctly-and-keep.md) | J20 | 0.15 |  |
| 045 | Epic · [Remove the old stylesheets](045-remove-the-old-stylesheets.md) | J20 | 0.475 |  |
| 046 | Epic · [Support forced colours, short windows and text spacing](046-support-forced-colours-short-windows-and-text.md) | J20 | 0.55 |  |
| 047 | Epic · [Prove the layout from 320px to 1440px](047-prove-the-layout-from-320px-to-1440px.md) | J20 | 0.5 |  |
| 048 | Epic · [Prove every journey by keyboard with announcements](048-prove-every-journey-by-keyboard-with-announcements.md) | J20 | 0.425 |  |
| 049 | Epic · [Record the originality and licence review](049-record-the-originality-and-licence-review.md) | J22 | 0.275 | Yes |
| 050 | Epic · [Acceptance tests for the best buy and leaderboard](050-acceptance-tests-for-the-best-buy-and.md) | J01 | 0.45 |  |
| 051 | Epic · [Acceptance tests for radar, dossier and directions](051-acceptance-tests-for-radar-dossier-and-directions.md) | J09 | 0.5 |  |
| 052 | Epic · [Acceptance tests for comparison, list and deal card](052-acceptance-tests-for-comparison-list-and-deal.md) | J12 | 0.2 |  |
| 053 | Epic · [Acceptance tests for storage, loading, offline and unit](053-acceptance-tests-for-storage-loading-offline-and.md) | J19 | 0.675 |  |
| 054 | Epic · [Acceptance tests for direct paths, security and privacy](054-acceptance-tests-for-direct-paths-security-and.md) | J22 | 0.575 |  |
| 055 | Epic · [Test the browser assistant tools](055-test-the-browser-assistant-tools.md) | J18 | 0.5 |  |
| 056 | Epic · [Cover the state matrix in both themes](056-cover-the-state-matrix-in-both-themes.md) | J20 | 2.375 |  |
| 057 | Epic · [Measure load and interaction performance](057-measure-load-and-interaction-performance.md) | J22 | 0.825 | Yes |
| 058 | Epic · [Fail the build on an untested acceptance criterion](058-fail-the-build-on-an-untested-acceptance.md) | J22 | 0.5 |  |
| 059 | Epic · [Choose a host and publish the site](059-choose-a-host-and-publish-the-site.md) | J22 | 0.275 | Yes |
| 060 | Epic · [Give the site a domain](060-give-the-site-a-domain.md) | J22 | 0.15 | Yes |
| 061 | Epic · [Add Giant Tiger and Shoppers Drug Mart stores](061-add-giant-tiger-and-shoppers-drug-mart.md) | J21 | 0.6 | Yes |
| 062 | Epic · [Add an Ontario Costco price](062-add-an-ontario-costco-price.md) | J21 | 0.15 | Yes |
| 063 | Epic · [Decide how prices are refreshed automatically](063-decide-how-prices-are-refreshed-automatically.md) | J21 | 0.15 | Yes |
| 064 | Epic · [Propose a price refresh for review](064-propose-a-price-refresh-for-review.md) | J21 | 0.4 | Yes |
| 065 | [Check the content security policy in the built page](065-check-the-built-content-security-policy.md) | J22 | 0.05 |  |
| 066 | [Reject shelf prices without a readable caveat](066-reject-shelf-prices-without-a-caveat.md) | J21 | 0.05 |  |
| 067 | [Sync the selected unit between tabs](067-sync-the-selected-unit-between-tabs.md) | J19 | 0.05 |  |
| 068 | [Sync the theme between tabs](068-sync-the-theme-between-tabs.md) | J19 | 0.05 |  |
| 069 | [Sync comparison selections between tabs](069-sync-comparison-selections-between-tabs.md) | J19 | 0.1 |  |
| 070 | [Verify that ticket changes reach another tab](070-verify-that-ticket-changes-reach-another-tab.md) | J19 | 0.05 |  |
| 071 | [Limit saved choices to the four device keys](071-limit-saved-choices-to-the-four-device-keys.md) | J19 | 0.05 |  |
| 072 | [Calculate bottles per dollar exactly](072-calculate-bottles-per-dollar-exactly.md) | J02 | 0.05 |  |
| 073 | [Select the two still flyers for one dollar](073-select-the-two-still-flyers-for-one-dollar.md) | J02 | 0.05 |  |
| 074 | [Show both bottle counts with their sources](074-show-both-bottle-counts-with-their-sources.md) | J02 | 0.125 |  |
| 075 | [Draw the last bottle to its fractional level](075-draw-the-last-bottle-to-its-fractional-level.md) | J02 | 0.1 |  |
| 076 | [Respect reduced motion when the bottles appear](076-respect-reduced-motion-when-the-bottles-appear.md) | J02 | 0.1 |  |
| 077 | [Check bottle captions at every breakpoint](077-check-bottle-captions-at-every-breakpoint.md) | J02 | 0.1 |  |
| 078 | [Limit distance choices to the agreed radii](078-limit-distance-choices-to-the-agreed-radii.md) | J05 | 0.05 |  |
| 079 | [Include unpriced stores in the store choices](079-include-unpriced-stores-in-the-store-choices.md) | J05 | 0.05 |  |
| 080 | [Find pairs of filters that restore results](080-find-pairs-of-filters-that-restore-results.md) | J19 | 0.05 |  |
| 081 | [Apply both filter removals in one action](081-apply-both-filter-removals-in-one-action.md) | J19 | 0.1 |  |
| 082 | [Keep cheapest order independent of units](082-keep-cheapest-order-independent-of-units.md) | J05 | 0.05 |  |
| 083 | [Keep unranked offers last when sorting by drive](083-keep-unranked-offers-last-when-sorting-by-drive.md) | J05 | 0.05 |  |
| 084 | [Rank still and sparkling scores separately](084-rank-still-and-sparkling-scores-separately.md) | J05 | 0.125 |  |
| 085 | [Keep an equal shelf price beside the winner](085-keep-an-equal-shelf-price-beside-the-winner.md) | J01 | 0.05 |  |
| 086 | [Show the actual shelf caveat and proof](086-show-the-actual-shelf-caveat-and-proof.md) | J01 | 0.075 |  |
| 087 | [Call the store from the shelf note](087-call-the-store-from-the-shelf-note.md) | J01 | 0.05 |  |
| 088 | [Open the shelf store from the best buy](088-open-the-shelf-store-from-the-best-buy.md) | J01 | 0.05 |  |
| 089 | [Open the score from the best buy](089-open-the-score-from-the-best-buy.md) | J01 | 0.05 |  |
| 090 | [Show the usual case price beside the saving](090-show-the-usual-case-price-beside-the-saving.md) | J01 | 0.075 |  |
| 091 | [Suppress savings without enough evidence](091-suppress-savings-without-enough-evidence.md) | J01 | 0.05 |  |
| 092 | [Check best buy eligibility and tied stores](092-check-best-buy-eligibility-and-tied-stores.md) | J01 | 0.05 |  |
| 093 | [Check membership terms beside the winning price](093-check-membership-terms-beside-the-winning-price.md) | J01 | 0.05 |  |
| 094 | [Keep the advertised pack price visible on phones](094-keep-the-advertised-pack-price-visible-on-phones.md) | J04 | 0.075 |  |
| 095 | [Give expanded rows their drive estimate](095-give-expanded-rows-their-drive-estimate.md) | J04 | 0.05 |  |
| 096 | [Use the selected unit in every row label](096-use-the-selected-unit-in-every-row-label.md) | J04 | 0.05 |  |
| 097 | [Explain shelf and range prices before expansion](097-explain-shelf-and-range-prices-before-expansion.md) | J04 | 0.075 |  |
| 098 | [Check the unsized row as sold](098-check-the-unsized-row-as-sold.md) | J04 | 0.05 |  |
| 099 | Epic · [Add the bottle equivalent to a sized row](099-add-the-bottle-equivalent-to-a-sized-row.md) | J04 | 0.1 |  |
| 100 | [Start with five ranked rows](100-start-with-five-ranked-rows.md) | J03 | 0.075 |  |
| 101 | [Keep qualifying shelf prices in the short list](101-keep-qualifying-shelf-prices-in-the-short-list.md) | J03 | 0.075 |  |
| 102 | [Check the list limits after a filter change](102-check-the-list-limits-after-a-filter-change.md) | J03 | 0.05 |  |
| 103 | [Name the last check when no offers are current](103-name-the-last-check-when-no-offers-are.md) | J16 | 0.075 |  |
| 104 | [Show dated badges on lapsed offers](104-show-dated-badges-on-lapsed-offers.md) | J16 | 0.075 |  |
| 105 | [Move an expired offer at Toronto midnight](105-move-an-expired-offer-at-toronto-midnight.md) | J16 | 0.05 |  |
| 106 | [Separate upcoming prices from current offers](106-separate-upcoming-prices-from-current-offers.md) | J16 | 0.075 |  |
| 107 | [Refuse a fourth comparison in plain language](107-refuse-a-fourth-comparison-in-plain-language.md) | J11 | 0.05 |  |
| 108 | [Undo removal of one comparison column](108-undo-removal-of-one-comparison-column.md) | J11 | 0.075 |  |
| 109 | [Undo clearing the comparison](109-undo-clearing-the-comparison.md) | J11 | 0.075 |  |
| 110 | [Invalidate comparison undo after another change](110-invalidate-comparison-undo-after-another-change.md) | J11 | 0.05 |  |
| 111 | [Suggest unselected deals including a qualifying shelf price](111-suggest-unselected-deals-including-a-qualifying-shelf-price.md) | J11 | 0.075 |  |
| 112 | [Explain a shelf suggestion on Compare](112-explain-a-shelf-suggestion-on-compare.md) | J11 | 0.05 |  |
| 113 | [Drop retired comparisons with notice](113-drop-retired-comparisons-with-notice.md) | J11 | 0.05 |  |
| 114 | [Include the advertised pack price in each column](114-include-the-advertised-pack-price-in-each-column.md) | J11 | 0.075 |  |
| 115 | [Add the bottle equivalent to each comparison](115-add-the-bottle-equivalent-to-each-comparison.md) | J11 | 0.075 |  |
| 116 | [Name mixed drinks without choosing a winner](116-name-mixed-drinks-without-choosing-a-winner.md) | J11 | 0.075 |  |
| 117 | [Recommend a call for a cheaper shelf price](117-recommend-a-call-for-a-cheaper-shelf-price.md) | J11 | 0.075 |  |
| 118 | [Explain a missing size on Compare](118-explain-a-missing-size-on-compare.md) | J11 | 0.075 |  |
| 119 | [Exclude lapsed and future columns from the verdict](119-exclude-lapsed-and-future-columns-from-the-verdict.md) | J11 | 0.05 |  |
| 120 | [Check case differences and joint low prices](120-check-case-differences-and-joint-low-prices.md) | J11 | 0.05 |  |
| 121 | [Compute a ticket saving separately for each kind](121-compute-a-ticket-saving-separately-for-each-kind.md) | J12 | 0.05 |  |
| 122 | [Print the two savings on separate ticket stubs](122-print-the-two-savings-on-separate-ticket-stubs.md) | J12 | 0.05 |  |
| 123 | [Make the lapsed ticket warning visible](123-make-the-lapsed-ticket-warning-visible.md) | J12 | 0.05 |  |
| 124 | [Name the shelf alternative on the ticket](124-name-the-shelf-alternative-on-the-ticket.md) | J12 | 0.075 |  |
| 125 | [Verify ticket order on reload and undo](125-verify-ticket-order-on-reload-and-undo.md) | J12 | 0.05 |  |
| 126 | [Retain a removable missing ticket line](126-retain-a-removable-missing-ticket-line.md) | J12 | 0.05 |  |
| 127 | [Enforce the thirty-offer ticket limit](127-enforce-the-thirty-offer-ticket-limit.md) | J12 | 0.05 |  |
| 128 | [Add the shelf alternative to shared text](128-add-the-shelf-alternative-to-shared-text.md) | J13 | 0.05 |  |
| 129 | [Name the shelf alternative on the card](129-name-the-shelf-alternative-on-the-card.md) | J13 | 0.05 |  |
| 130 | [Save the offer from its deal card](130-save-the-offer-from-its-deal-card.md) | J13 | 0.05 |  |
| 131 | [Compare the offer from its deal card](131-compare-the-offer-from-its-deal-card.md) | J13 | 0.05 |  |
| 132 | [Offer a direct copy action on a card](132-offer-a-direct-copy-action-on-a-card.md) | J13 | 0.05 |  |
| 133 | [Check native sharing and cancellation](133-check-native-sharing-and-cancellation.md) | J13 | 0.05 |  |
| 134 | [Exercise both share fallbacks](134-exercise-both-share-fallbacks.md) | J13 | 0.05 |  |
| 135 | [Exercise lapsed and unknown card links](135-exercise-lapsed-and-unknown-card-links.md) | J13 | 0.05 |  |
| 136 | [Complete the guide topic list](136-complete-the-guide-topic-list.md) | J14 | 0.05 |  |
| 137 | [Fold guide topics on phones](137-fold-guide-topics-on-phones.md) | J14 | 0.075 |  |
| 138 | [Open and focus a linked guide topic](138-open-and-focus-a-linked-guide-topic.md) | J14 | 0.05 |  |
| 139 | [Date availability claims in the guide](139-date-availability-claims-in-the-guide.md) | J14 | 0.075 |  |
| 140 | [Link each pack example to its dated flyer](140-link-each-pack-example-to-its-dated-flyer.md) | J14 | 0.05 |  |
| 141 | [Check the named sources for guide advice](141-check-the-named-sources-for-guide-advice.md) | J14 | 0.05 |  |
| 142 | [Keep guide text when prices fail](142-keep-guide-text-when-prices-fail.md) | J14 | 0.05 |  |
| 143 | [Recognize store questions in both chat paths](143-recognize-store-questions-in-both-chat-paths.md) | J17 | 0.05 |  |
| 144 | [Answer store hours without an open-now claim](144-answer-store-hours-without-an-open-now-claim.md) | J17 | 0.075 |  |
| 145 | [Answer address and phone questions](145-answer-address-and-phone-questions.md) | J17 | 0.05 |  |
| 146 | [Answer road-distance questions](146-answer-road-distance-questions.md) | J17 | 0.05 |  |
| 147 | [Answer when a flyer ends](147-answer-when-a-flyer-ends.md) | J17 | 0.075 |  |
| 148 | [Recognize a budget in cents](148-recognize-a-budget-in-cents.md) | J17 | 0.05 |  |
| 149 | [Fit whole packs inside the budget](149-fit-whole-packs-inside-the-budget.md) | J17 | 0.05 |  |
| 150 | [State what the budget buys](150-state-what-the-budget-buys.md) | J17 | 0.075 |  |
| 151 | [Round a bottle request up to whole packs](151-round-a-bottle-request-up-to-whole-packs.md) | J17 | 0.05 |  |
| 152 | [Parse exclusions independently of positive filters](152-parse-exclusions-independently-of-positive-filters.md) | J17 | 0.075 |  |
| 153 | [State and apply the exclusions in chat](153-state-and-apply-the-exclusions-in-chat.md) | J17 | 0.075 |  |
| 154 | [Recognize a typed pack and price](154-recognize-a-typed-pack-and-price.md) | J17 | 0.05 |  |
| 155 | [Judge a typed deal with the calculator](155-judge-a-typed-deal-with-the-calculator.md) | J17 | 0.075 |  |
| 156 | [Name the qualifying shelf price in answers](156-name-the-qualifying-shelf-price-in-answers.md) | J17 | 0.075 |  |
| 157 | [Explain why a shelf price is unranked](157-explain-why-a-shelf-price-is-unranked.md) | J17 | 0.05 |  |
| 158 | [Verify the private chat entry state](158-verify-the-private-chat-entry-state.md) | J17 | 0.05 |  |
| 159 | [Check the basic search fallback](159-check-the-basic-search-fallback.md) | J17 | 0.05 |  |
| 160 | [Verify model download requires a request](160-verify-model-download-requires-a-request.md) | J17 | 0.05 |  |
| 161 | [Stop the model download cleanly](161-stop-the-model-download-cleanly.md) | J17 | 0.05 |  |
| 162 | [Verify case totals and sparkling road limits](162-verify-case-totals-and-sparkling-road-limits.md) | J17 | 0.05 |  |
| 163 | [Carry constraints through follow-up questions](163-carry-constraints-through-follow-up-questions.md) | J17 | 0.075 |  |
| 164 | [Withdraw a recommendation when its price expires](164-withdraw-a-recommendation-when-its-price-expires.md) | J17 | 0.05 |  |
| 165 | [Check composer and new chat keyboard actions](165-check-composer-and-new-chat-keyboard-actions.md) | J17 | 0.05 |  |
| 166 | [Prevent a stopped question from answering late](166-prevent-a-stopped-question-from-answering-late.md) | J17 | 0.05 |  |
| 167 | [Retain the question on a recoverable failure](167-retain-the-question-on-a-recoverable-failure.md) | J17 | 0.05 |  |
| 168 | [Treat model output and chat input as plain data](168-treat-model-output-and-chat-input-as-plain.md) | J17 | 0.075 |  |
| 169 | [Keep questions off the network and out of storage](169-keep-questions-off-the-network-and-out-of.md) | J17 | 0.05 |  |
| 170 | [Verify the static build has no server bundle](170-verify-the-static-build-has-no-server-bundle.md) | J22 | 0.05 |  |
| 171 | [Check the built catalog, images and fonts](171-check-the-built-catalog-images-and-fonts.md) | J22 | 0.075 |  |
| 172 | [Check every direct path on a plain host](172-check-every-direct-path-on-a-plain-host.md) | J22 | 0.075 |  |
| 173 | [Check the fallback page on an unknown path](173-check-the-fallback-page-on-an-unknown-path.md) | J22 | 0.05 |  |
| 174 | [Keep the anonymous build free of CNAME](174-keep-the-anonymous-build-free-of-cname.md) | J22 | 0.05 |  |
| 175 | [Check secrets scanning covers the built files](175-check-secrets-scanning-covers-the-built-files.md) | J22 | 0.05 |  |
| 176 | [Check outbound links on each kind of page](176-check-outbound-links-on-each-kind-of-page.md) | J22 | 0.075 |  |
| 177 | [Render catalog markup as plain text](177-render-catalog-markup-as-plain-text.md) | J22 | 0.05 |  |
| 178 | [Handle invalid route and saved IDs](178-handle-invalid-route-and-saved-ids.md) | J22 | 0.05 |  |
| 179 | [Refuse non-HTTPS catalog links](179-refuse-non-https-catalog-links.md) | J22 | 0.05 |  |
| 180 | [Exercise discovery of the three water tools](180-exercise-discovery-of-the-three-water-tools.md) | J18 | 0.05 |  |
| 181 | [Verify assistant search filters and ordering](181-verify-assistant-search-filters-and-ordering.md) | J18 | 0.075 |  |
| 182 | [Verify the evidence on assistant results](182-verify-the-evidence-on-assistant-results.md) | J18 | 0.05 |  |
| 183 | [Check assistant comparisons including ties](183-check-assistant-comparisons-including-ties.md) | J18 | 0.05 |  |
| 184 | [Reject malformed assistant arguments](184-reject-malformed-assistant-arguments.md) | J18 | 0.05 |  |
| 185 | [Recover assistant queries after catalog retry](185-recover-assistant-queries-after-catalog-retry.md) | J18 | 0.075 |  |
| 186 | [Require explicit approval for an assistant save](186-require-explicit-approval-for-an-assistant-save.md) | J18 | 0.05 |  |
| 187 | [Recheck expiry while approval is pending](187-recheck-expiry-while-approval-is-pending.md) | J18 | 0.05 |  |
| 188 | [Refuse duplicate and over-limit assistant saves](188-refuse-duplicate-and-over-limit-assistant-saves.md) | J18 | 0.05 |  |
| 189 | [Count the dollar comparison in the script budget](189-count-the-dollar-comparison-in-the-script-budget.md) | J22 | 0.05 |  |
| 190 | [Keep offline preparation out of the initial transfer](190-keep-offline-preparation-out-of-the-initial-transfer.md) | J22 | 0.075 |  |
| 191 | [Load the calculator when it is needed](191-load-the-calculator-when-it-is-needed.md) | J22 | 0.075 |  |
| 192 | [Check every part of the lapsed best buy](192-check-every-part-of-the-lapsed-best-buy.md) | J01 | 0.05 |  |
| 193 | [Check the complete winning flyer in all units](193-check-the-complete-winning-flyer-in-all-units.md) | J01 | 0.05 |  |
| 194 | [Check every winner action and direction target](194-check-every-winner-action-and-direction-target.md) | J01 | 0.05 |  |
| 195 | [Exercise the saving boundaries in the browser](195-exercise-the-saving-boundaries-in-the-browser.md) | J01 | 0.05 |  |
| 196 | [Check days left and the final night](196-check-days-left-and-the-final-night.md) | J01 | 0.05 |  |
| 197 | [Roll through the last minute of a flyer](197-roll-through-the-last-minute-of-a-flyer.md) | J01 | 0.05 |  |
| 198 | [Check the skipped rank and all expanded controls](198-check-the-skipped-rank-and-all-expanded-controls.md) | J03 | 0.05 |  |
| 199 | [Verify multiple brands and a pack together](199-verify-multiple-brands-and-a-pack-together.md) | J05 | 0.05 |  |
| 200 | [Check choices with no results and unnamed brands](200-check-choices-with-no-results-and-unnamed-brands.md) | J05 | 0.05 |  |
| 201 | [Check the eight labelled radar pins](201-check-the-eight-labelled-radar-pins.md) | J08 | 0.05 |  |
| 202 | [Check radar bearing and ring labels](202-check-radar-bearing-and-ring-labels.md) | J08 | 0.05 |  |
| 203 | [Exercise small-screen store selection](203-exercise-small-screen-store-selection.md) | J08 | 0.075 |  |
| 204 | [Check dossier focus containment and dismissal](204-check-dossier-focus-containment-and-dismissal.md) | J09 | 0.05 |  |
| 205 | [Verify direct store paths and Back](205-verify-direct-store-paths-and-back.md) | J09 | 0.05 |  |
| 206 | [Check every store fact against the catalog](206-check-every-store-fact-against-the-catalog.md) | J09 | 0.075 |  |
| 207 | [Separate current and dated dossier offers](207-separate-current-and-dated-dossier-offers.md) | J09 | 0.05 |  |
| 208 | [Verify unavailable store facts without a guess](208-verify-unavailable-store-facts-without-a-guess.md) | J09 | 0.05 |  |
| 209 | [Check both mapping links for every store](209-check-both-mapping-links-for-every-store.md) | J10 | 0.05 |  |
| 210 | [Verify empty, single and complete comparison states](210-verify-empty-single-and-complete-comparison-states.md) | J11 | 0.05 |  |
| 211 | [Check three comparison columns at phone width](211-check-three-comparison-columns-at-phone-width.md) | J11 | 0.05 |  |
| 212 | [Verify ticket entry and the empty return link](212-verify-ticket-entry-and-the-empty-return-link.md) | J12 | 0.05 |  |
| 213 | [Check a reopened deal card after sharing](213-check-a-reopened-deal-card-after-sharing.md) | J13 | 0.05 |  |
| 214 | [Check keyboard unit selection and announcements](214-check-keyboard-unit-selection-and-announcements.md) | J04 | 0.05 |  |
| 215 | [Carry the same unit through every shopping view](215-carry-the-same-unit-through-every-shopping-view.md) | J04 | 0.05 |  |
| 216 | [Check tabular numerals on shopping facts](216-check-tabular-numerals-on-shopping-facts.md) | J04 | 0.05 |  |
| 217 | [Block device storage on first load](217-block-device-storage-on-first-load.md) | J19 | 0.05 |  |
| 218 | [Recover a ticket after a quota failure](218-recover-a-ticket-after-a-quota-failure.md) | J19 | 0.05 |  |
| 219 | [Isolate a corrupted preference and repair it once](219-isolate-a-corrupted-preference-and-repair-it-once.md) | J19 | 0.05 |  |
| 220 | [Keep valid stored IDs and apply both limits](220-keep-valid-stored-ids-and-apply-both-limits.md) | J19 | 0.05 |  |
| 221 | [Check the busy state while the catalog is delayed](221-check-the-busy-state-while-the-catalog-is.md) | J19 | 0.05 |  |
| 222 | [Calculate during a held load](222-calculate-during-a-held-load.md) | J19 | 0.05 |  |
| 223 | [Exercise failed requests and inline retry](223-exercise-failed-requests-and-inline-retry.md) | J19 | 0.075 |  |
| 224 | [Recover after reconnecting without a reload](224-recover-after-reconnecting-without-a-reload.md) | J19 | 0.05 |  |
| 225 | [Contain and retry a failed section](225-contain-and-retry-a-failed-section.md) | J19 | 0.05 |  |
| 226 | [Calculate after a failed load](226-calculate-after-a-failed-load.md) | J19 | 0.05 |  |
| 227 | [Name a missing store in the document title](227-name-a-missing-store-in-the-document-title.md) | J20 | 0.05 |  |
| 228 | [Name a missing offer in the document title](228-name-a-missing-offer-in-the-document-title.md) | J20 | 0.05 |  |
| 229 | [Focus the destination after leaving a dossier](229-focus-the-destination-after-leaving-a-dossier.md) | J20 | 0.05 |  |
| 230 | [Keep selected controls distinct in forced colours](230-keep-selected-controls-distinct-in-forced-colours.md) | J20 | 0.075 |  |
| 231 | [Release the bars in a short viewport](231-release-the-bars-in-a-short-viewport.md) | J20 | 0.075 |  |
| 232 | [Apply the text-spacing overrides](232-apply-the-text-spacing-overrides.md) | J20 | 0.05 |  |
| 233 | [Check the target size of primary actions](233-check-the-target-size-of-primary-actions.md) | J20 | 0.075 |  |
| 234 | [Make each status understandable without colour](234-make-each-status-understandable-without-colour.md) | J20 | 0.05 |  |
| 235 | [Stop motion in reduced-motion mode](235-stop-motion-in-reduced-motion-mode.md) | J20 | 0.075 |  |
| 236 | [Check continuous motion and flash limits](236-check-continuous-motion-and-flash-limits.md) | J20 | 0.05 |  |
| 237 | [Check English and Italian language markup](237-check-english-and-italian-language-markup.md) | J20 | 0.05 |  |
| 238 | [Check phone pages at the 320px minimum](238-check-phone-pages-at-the-320px-minimum.md) | J20 | 0.05 |  |
| 239 | [Check two-hundred-percent text resizing](239-check-two-hundred-percent-text-resizing.md) | J20 | 0.05 |  |
| 240 | [Exercise the specified width grid](240-exercise-the-specified-width-grid.md) | J20 | 0.075 |  |
| 241 | [Verify phone sheets and single columns](241-verify-phone-sheets-and-single-columns.md) | J20 | 0.05 |  |
| 242 | [Verify tablet navigation and drawer placement](242-verify-tablet-navigation-and-drawer-placement.md) | J20 | 0.05 |  |
| 243 | [Verify adjacent panels on a laptop](243-verify-adjacent-panels-on-a-laptop.md) | J20 | 0.05 |  |
| 244 | [Check wide containers and guide line length](244-check-wide-containers-and-guide-line-length.md) | J20 | 0.05 |  |
| 245 | [Rotate a phone with a dialog open](245-rotate-a-phone-with-a-dialog-open.md) | J20 | 0.075 |  |
| 246 | [Check the safe edges of fixed bars](246-check-the-safe-edges-of-fixed-bars.md) | J20 | 0.05 |  |
| 247 | [Verify the landmarks and skip link first](247-verify-the-landmarks-and-skip-link-first.md) | J20 | 0.05 |  |
| 248 | [Shop the prices and calculator by keyboard](248-shop-the-prices-and-calculator-by-keyboard.md) | J20 | 0.05 |  |
| 249 | [Reach store actions by keyboard](249-reach-store-actions-by-keyboard.md) | J20 | 0.05 |  |
| 250 | [Complete a comparison and ticket by keyboard](250-complete-a-comparison-and-ticket-by-keyboard.md) | J20 | 0.05 |  |
| 251 | [Read and ask using only the keyboard](251-read-and-ask-using-only-the-keyboard.md) | J20 | 0.05 |  |
| 252 | [Measure focus thickness and contrast](252-measure-focus-thickness-and-contrast.md) | J20 | 0.075 |  |
| 253 | [Check a single announcement for each change](253-check-a-single-announcement-for-each-change.md) | J20 | 0.05 |  |
| 254 | [Check graphic and icon equivalents](254-check-graphic-and-icon-equivalents.md) | J20 | 0.05 |  |
| 255 | [Set the winner price at the waterline](255-set-the-winner-price-at-the-waterline.md) | J01 | 0.1 |  |
| 256 | [Place the winning store and condition at the price](256-place-the-winning-store-and-condition-at-the.md) | J01 | 0.075 |  |
| 257 | [Place the countdown on the waterline](257-place-the-countdown-on-the-waterline.md) | J01 | 0.075 |  |
| 258 | [Group the winner actions at the surface](258-group-the-winner-actions-at-the-surface.md) | J01 | 0.075 |  |
| 259 | [Group shelf evidence and facts below the surface](259-group-shelf-evidence-and-facts-below-the-surface.md) | J01 | 0.1 |  |
| 260 | [Restyle the no-deal panel](260-restyle-the-no-deal-panel.md) | J01 | 0.075 |  |
| 261 | [Verify the winner fits before scrolling](261-verify-the-winner-fits-before-scrolling.md) | J01 | 0.05 |  |
| 262 | [Restyle the board summary and counts](262-restyle-the-board-summary-and-counts.md) | J03 | 0.075 |  |
| 263 | [Apply the ranked row grid](263-apply-the-ranked-row-grid.md) | J03 | 0.1 |  |
| 264 | [Stack a ranked row on phones](264-stack-a-ranked-row-on-phones.md) | J03 | 0.075 |  |
| 265 | [Restyle expanded row facts and actions](265-restyle-expanded-row-facts-and-actions.md) | J03 | 0.075 |  |
| 266 | [Restyle shelf and unsized rows](266-restyle-shelf-and-unsized-rows.md) | J03 | 0.075 |  |
| 267 | [Distinguish expired, stale and upcoming rows](267-distinguish-expired-stale-and-upcoming-rows.md) | J03 | 0.05 |  |
| 268 | [Style the stores with no current price](268-style-the-stores-with-no-current-price.md) | J03 | 0.075 |  |
| 269 | [Check store exclusions and audit notes](269-check-store-exclusions-and-audit-notes.md) | J03 | 0.05 |  |
| 270 | [Style the phone filter and sort controls](270-style-the-phone-filter-and-sort-controls.md) | J05 | 0.075 |  |
| 271 | [Restyle the full phone filter sheet](271-restyle-the-full-phone-filter-sheet.md) | J05 | 0.1 |  |
| 272 | [Center the full filters above the breakpoint](272-center-the-full-filters-above-the-breakpoint.md) | J05 | 0.075 |  |
| 273 | [Restyle removable filter chips](273-restyle-removable-filter-chips.md) | J05 | 0.075 |  |
| 274 | [Restyle the no-match choices](274-restyle-the-no-match-choices.md) | J05 | 0.075 |  |
| 275 | [Put kind and brand into the filter sentence](275-put-kind-and-brand-into-the-filter-sentence.md) | J05 | 0.075 |  |
| 276 | [Add pack and radius to the sentence](276-add-pack-and-radius-to-the-sentence.md) | J05 | 0.075 |  |
| 277 | [Complete the sentence with sort and all filters](277-complete-the-sentence-with-sort-and-all-filters.md) | J05 | 0.075 |  |
| 278 | [Preserve the filter sentence across resize](278-preserve-the-filter-sentence-across-resize.md) | J05 | 0.05 |  |
| 279 | [Explain separate scoring for each water kind](279-explain-separate-scoring-for-each-water-kind.md) | J07 | 0.05 |  |
| 280 | [Style the score breakdown and bars](280-style-the-score-breakdown-and-bars.md) | J07 | 0.075 |  |
| 281 | [Present the reason an offer has no score](281-present-the-reason-an-offer-has-no-score.md) | J07 | 0.05 |  |
| 282 | [Show flyer proof as a receipt](282-show-flyer-proof-as-a-receipt.md) | J15 | 0.075 |  |
| 283 | [Show shelf and unsized proof variants](283-show-shelf-and-unsized-proof-variants.md) | J15 | 0.05 |  |
| 284 | [Verify receipt source destinations](284-verify-receipt-source-destinations.md) | J15 | 0.05 |  |
| 285 | [Add a source to each priced store](285-add-a-source-to-each-priced-store.md) | J08 | 0.075 |  |
| 286 | [Apply the radar rings and bearing layout](286-apply-the-radar-rings-and-bearing-layout.md) | J08 | 0.1 |  |
| 287 | [Style pin selection and focus](287-style-pin-selection-and-focus.md) | J08 | 0.075 |  |
| 288 | [Apply the nearby store row design](288-apply-the-nearby-store-row-design.md) | J08 | 0.075 |  |
| 289 | [Explain radar rings and road distances](289-explain-radar-rings-and-road-distances.md) | J08 | 0.05 |  |
| 290 | [Style the dossier drawer and phone sheet](290-style-the-dossier-drawer-and-phone-sheet.md) | J09 | 0.075 |  |
| 291 | [Lay out dossier contact and hours facts](291-lay-out-dossier-contact-and-hours-facts.md) | J09 | 0.075 |  |
| 292 | [Lay out dossier access and travel facts](292-lay-out-dossier-access-and-travel-facts.md) | J09 | 0.075 |  |
| 293 | [Group the dossier offers by status](293-group-the-dossier-offers-by-status.md) | J09 | 0.075 |  |
| 294 | [Start the calculator sentence with the price](294-start-the-calculator-sentence-with-the-price.md) | J06 | 0.075 |  |
| 295 | [Switch between individual sizes and total volume](295-switch-between-individual-sizes-and-total-volume.md) | J06 | 0.075 |  |
| 296 | [Show all unit amounts and the case difference](296-show-all-unit-amounts-and-the-case-difference.md) | J06 | 0.075 |  |
| 297 | [Show the water level for a typed deal](297-show-the-water-level-for-a-typed-deal.md) | J06 | 0.075 |  |
| 298 | [Attach evidence to calculator presets](298-attach-evidence-to-calculator-presets.md) | J06 | 0.05 |  |
| 299 | [Reset the calculator within the form](299-reset-the-calculator-within-the-form.md) | J06 | 0.05 |  |
| 300 | [Connect calculator errors to the affected fields](300-connect-calculator-errors-to-the-affected-fields.md) | J06 | 0.075 |  |
| 301 | [Check calculator limits and literal markup](301-check-calculator-limits-and-literal-markup.md) | J06 | 0.05 |  |
| 302 | [Check price updates without submitting](302-check-price-updates-without-submitting.md) | J06 | 0.05 |  |
| 303 | [Keep the calculator sentence usable below 576px](303-keep-the-calculator-sentence-usable-below-576px.md) | J06 | 0.075 |  |
| 304 | [Set the shared type and page width](304-set-the-shared-type-and-page-width.md) | J20 | 0.075 |  |
| 305 | [Place the sorso home mark in the header](305-place-the-sorso-home-mark-in-the-header.md) | J20 | 0.075 |  |
| 306 | [Mark the active header link](306-mark-the-active-header-link.md) | J20 | 0.075 |  |
| 307 | [Place the five destinations in the phone bar](307-place-the-five-destinations-in-the-phone-bar.md) | J20 | 0.075 |  |
| 308 | [Check navigation count changes](308-check-navigation-count-changes.md) | J20 | 0.05 |  |
| 309 | [Restyle the unit switches](309-restyle-the-unit-switches.md) | J20 | 0.075 |  |
| 310 | [Restyle the theme control](310-restyle-the-theme-control.md) | J20 | 0.05 |  |
| 311 | [Check theme selection at first paint](311-check-theme-selection-at-first-paint.md) | J20 | 0.05 |  |
| 312 | [Use the sorso footer](312-use-the-sorso-footer.md) | J20 | 0.075 |  |
| 313 | [Check the build and data line](313-check-the-build-and-data-line.md) | J20 | 0.05 |  |
| 314 | [Style the skip link](314-style-the-skip-link.md) | J20 | 0.05 |  |
| 315 | [Link an added offer to the right page](315-link-an-added-offer-to-the-right-page.md) | J19 | 0.05 |  |
| 316 | [Clear routine confirmations after five seconds](316-clear-routine-confirmations-after-five-seconds.md) | J19 | 0.05 |  |
| 317 | [Preserve a focused toast and Undo](317-preserve-a-focused-toast-and-undo.md) | J19 | 0.05 |  |
| 318 | [Keep refusal messages until resolved](318-keep-refusal-messages-until-resolved.md) | J19 | 0.05 |  |
| 319 | [Keep the toast clear of focused controls](319-keep-the-toast-clear-of-focused-controls.md) | J19 | 0.075 |  |
| 320 | [Apply the lasting notice pattern](320-apply-the-lasting-notice-pattern.md) | J19 | 0.075 |  |
| 321 | [Show invalid record notices on direct routes](321-show-invalid-record-notices-on-direct-routes.md) | J19 | 0.05 |  |
| 322 | [Stack the notices on a phone](322-stack-the-notices-on-a-phone.md) | J19 | 0.05 |  |
| 323 | [Clear unsaved status on a successful write](323-clear-unsaved-status-on-a-successful-write.md) | J19 | 0.05 |  |
| 324 | [Clear each resolved notice independently](324-clear-each-resolved-notice-independently.md) | J19 | 0.05 |  |
| 325 | [Calculate the common water scale for the current board](325-calculate-the-common-water-scale-for-the-current.md) | J04 | 0.025 |  |
| 326 | [Show the water and its bottle count on each priced row](326-show-the-water-and-its-bottle-count-on.md) | J04 | 0.05 |  |
| 327 | [Rescale the water when filtering out the leader](327-rescale-the-water-when-filtering-out-the-leader.md) | J04 | 0.025 |  |
| 328 | [Style the empty and one-offer comparison](328-style-the-empty-and-one-offer-comparison.md) | J11 | 0.05 |  |
| 329 | [Style suggestions under the comparison](329-style-suggestions-under-the-comparison.md) | J11 | 0.075 |  |
| 330 | [Line up two offer columns](330-line-up-two-offer-columns.md) | J11 | 0.075 |  |
| 331 | [Highlight a comparison winner or tie](331-highlight-a-comparison-winner-or-tie.md) | J11 | 0.075 |  |
| 332 | [Style comparisons without a flyer winner](332-style-comparisons-without-a-flyer-winner.md) | J11 | 0.075 |  |
| 333 | [Align three offers on phones](333-align-three-offers-on-phones.md) | J11 | 0.075 |  |
| 334 | [Style the blank ticket](334-style-the-blank-ticket.md) | J12 | 0.05 |  |
| 335 | [Style a current ticket line](335-style-a-current-ticket-line.md) | J12 | 0.075 |  |
| 336 | [Style remove and undo on the ticket](336-style-remove-and-undo-on-the-ticket.md) | J12 | 0.05 |  |
| 337 | [Style lapsed and missing ticket lines](337-style-lapsed-and-missing-ticket-lines.md) | J12 | 0.075 |  |
| 338 | [Style the ticket saving](338-style-the-ticket-saving.md) | J12 | 0.05 |  |
| 339 | [Fit a full ticket and its refusal](339-fit-a-full-ticket-and-its-refusal.md) | J12 | 0.05 |  |
| 340 | [Lay out the current flyer poster](340-lay-out-the-current-flyer-poster.md) | J13 | 0.075 |  |
| 341 | [Show poster caveats and old prices](341-show-poster-caveats-and-old-prices.md) | J13 | 0.05 |  |
| 342 | [Place share and copy actions on the poster](342-place-share-and-copy-actions-on-the-poster.md) | J13 | 0.05 |  |
| 343 | [Style the manual copy dialog](343-style-the-manual-copy-dialog.md) | J13 | 0.05 |  |
| 344 | [Lay out the guide contents](344-lay-out-the-guide-contents.md) | J14 | 0.075 |  |
| 345 | [Set guide typography and references](345-set-guide-typography-and-references.md) | J14 | 0.075 |  |
| 346 | [Apply the pack chart design](346-apply-the-pack-chart-design.md) | J14 | 0.075 |  |
| 347 | [Keep the guide readable when prices fail](347-keep-the-guide-readable-when-prices-fail.md) | J14 | 0.05 |  |
| 348 | [Test the opening and closing instants of a flyer](348-test-the-opening-and-closing-instants-of-a.md) | J16 | 0.05 |  |
| 349 | [Check the shelf cutoff and a new observation](349-check-the-shelf-cutoff-and-a-new-observation.md) | J16 | 0.05 |  |
| 350 | [Keep an older flyer through its last day](350-keep-an-older-flyer-through-its-last-day.md) | J16 | 0.05 |  |
| 351 | [Compare one instant in four browser time zones](351-compare-one-instant-in-four-browser-time-zones.md) | J16 | 0.075 |  |
| 352 | [Check every exact conversion and half-cent](352-check-every-exact-conversion-and-half-cent.md) | J04 | 0.05 |  |
| 353 | [Check both sides of each calculator limit](353-check-both-sides-of-each-calculator-limit.md) | J06 | 0.05 |  |
| 354 | [Test score cohorts and the tied cans](354-test-score-cohorts-and-the-tied-cans.md) | J07 | 0.05 |  |
| 355 | [Test distance and freshness cutoffs](355-test-distance-and-freshness-cutoffs.md) | J07 | 0.05 |  |
| 356 | [Check every score by offer on two dates](356-check-every-score-by-offer-on-two-dates.md) | J07 | 0.05 |  |
| 357 | [Break tied scores by each specified key](357-break-tied-scores-by-each-specified-key.md) | J07 | 0.05 |  |
| 358 | [Check the persistent price warning on every route](358-check-the-persistent-price-warning-on-every-route.md) | J16 | 0.05 |  |
| 359 | [Style the start of Ask sorso](359-style-the-start-of-ask-sorso.md) | J17 | 0.05 |  |
| 360 | [Place the question box and send control](360-place-the-question-box-and-send-control.md) | J17 | 0.075 |  |
| 361 | [Style the search and model options](361-style-the-search-and-model-options.md) | J17 | 0.05 |  |
| 362 | [Show model download progress and recovery](362-show-model-download-progress-and-recovery.md) | J17 | 0.05 |  |
| 363 | [Style a pending or failed question](363-style-a-pending-or-failed-question.md) | J17 | 0.05 |  |
| 364 | [Put proof on chat price cards](364-put-proof-on-chat-price-cards.md) | J17 | 0.075 |  |
| 365 | [Lay out quantities and follow-up answers](365-lay-out-quantities-and-follow-up-answers.md) | J17 | 0.05 |  |
| 366 | [Style store answers and missing results](366-style-store-answers-and-missing-results.md) | J17 | 0.05 |  |
| 367 | [Keep the chat draft within reach](367-keep-the-chat-draft-within-reach.md) | J17 | 0.05 |  |
| 368 | [Style the waiting best buy](368-style-the-waiting-best-buy.md) | J19 | 0.075 |  |
| 369 | [Give comparison its own loading shape](369-give-comparison-its-own-loading-shape.md) | J19 | 0.05 |  |
| 370 | [Give the ticket its own loading shape](370-give-the-ticket-its-own-loading-shape.md) | J19 | 0.05 |  |
| 371 | [Give a deal its own loading shape](371-give-a-deal-its-own-loading-shape.md) | J19 | 0.05 |  |
| 372 | [Style a failed price load and retry](372-style-a-failed-price-load-and-retry.md) | J19 | 0.075 |  |
| 373 | [Keep one heading on failed secondary pages](373-keep-one-heading-on-failed-secondary-pages.md) | J19 | 0.05 |  |
| 374 | [Style the sticker sum during loading and failure](374-style-the-sticker-sum-during-loading-and-failure.md) | J19 | 0.075 |  |
| 375 | [Place a section error inside its own view](375-place-a-section-error-inside-its-own-view.md) | J19 | 0.05 |  |
| 376 | [Style an unknown path](376-style-an-unknown-path.md) | J19 | 0.05 |  |
| 377 | [Style an unknown deal](377-style-an-unknown-deal.md) | J19 | 0.05 |  |
| 378 | [Scan app and reference styles for utility frameworks](378-scan-app-and-reference-styles-for-utility-frameworks.md) | J20 | 0.05 |  |
| 379 | [Check component colours and type against tokens](379-check-component-colours-and-type-against-tokens.md) | J20 | 0.075 |  |
| 380 | [Remove the remaining legacy component sheet](380-remove-the-remaining-legacy-component-sheet.md) | J20 | 0.075 |  |
| 381 | [Retire old tokens and unused fonts](381-retire-old-tokens-and-unused-fonts.md) | J20 | 0.05 |  |
| 382 | [Check spacing and BEM against the reference styles](382-check-spacing-and-bem-against-the-reference-styles.md) | J20 | 0.075 |  |
| 383 | [Reconcile the design adoption notes](383-reconcile-the-design-adoption-notes.md) | J20 | 0.05 |  |
| 384 | [Measure water per dollar for the comparison](384-measure-water-per-dollar-for-the-comparison.md) | J11 | 0.05 |  |
| 385 | [Scale browser workers to the test machine](385-scale-browser-workers-to-the-test-machine.md) | J22 | 0.05 |  |
| 386 | [Guard the browser test conventions](386-guard-the-browser-test-conventions.md) | J20 | 0.075 |  |
| 387 | [Check token contrast during the build](387-check-token-contrast-during-the-build.md) | J20 | 0.05 |  |
| 388 | [Scan the current best buy in both themes](388-scan-the-current-best-buy-in-both-themes.md) | J20 | 0.05 |  |
| 389 | [Scan the final flyer day in both themes](389-scan-the-final-flyer-day-in-both-themes.md) | J20 | 0.05 |  |
| 390 | [Scan the market without a current flyer in both themes](390-scan-the-market-without-a-current-flyer-in.md) | J20 | 0.05 |  |
| 391 | [Scan One dollar buys in both themes](391-scan-one-dollar-buys-in-both-themes.md) | J20 | 0.05 |  |
| 392 | [Scan the three leaderboard units in both themes](392-scan-the-three-leaderboard-units-in-both-themes.md) | J20 | 0.05 |  |
| 393 | [Scan a filtered leaderboard in both themes](393-scan-a-filtered-leaderboard-in-both-themes.md) | J20 | 0.05 |  |
| 394 | [Scan a no-match leaderboard in both themes](394-scan-a-no-match-leaderboard-in-both-themes.md) | J20 | 0.05 |  |
| 395 | [Scan the score sort in both themes](395-scan-the-score-sort-in-both-themes.md) | J20 | 0.05 |  |
| 396 | [Scan the full filters in both themes](396-scan-the-full-filters-in-both-themes.md) | J20 | 0.05 |  |
| 397 | [Scan a score explanation in both themes](397-scan-a-score-explanation-in-both-themes.md) | J20 | 0.05 |  |
| 398 | [Scan the price radar in both themes](398-scan-the-price-radar-in-both-themes.md) | J20 | 0.05 |  |
| 399 | [Scan a priced store dossier in both themes](399-scan-a-priced-store-dossier-in-both-themes.md) | J20 | 0.05 |  |
| 400 | [Scan a store without a price in both themes](400-scan-a-store-without-a-price-in-both.md) | J20 | 0.05 |  |
| 401 | [Scan an unknown store in both themes](401-scan-an-unknown-store-in-both-themes.md) | J20 | 0.05 |  |
| 402 | [Scan a valid calculator result in both themes](402-scan-a-valid-calculator-result-in-both-themes.md) | J20 | 0.05 |  |
| 403 | [Scan a rejected calculator input in both themes](403-scan-a-rejected-calculator-input-in-both-themes.md) | J20 | 0.05 |  |
| 404 | [Scan an empty comparison in both themes](404-scan-an-empty-comparison-in-both-themes.md) | J20 | 0.05 |  |
| 405 | [Scan one selected offer in both themes](405-scan-one-selected-offer-in-both-themes.md) | J20 | 0.05 |  |
| 406 | [Scan two comparable offers in both themes](406-scan-two-comparable-offers-in-both-themes.md) | J20 | 0.05 |  |
| 407 | [Scan three comparison columns in both themes](407-scan-three-comparison-columns-in-both-themes.md) | J20 | 0.05 |  |
| 408 | [Scan mixed drinks side by side in both themes](408-scan-mixed-drinks-side-by-side-in-both.md) | J20 | 0.05 |  |
| 409 | [Scan a filled ticket in both themes](409-scan-a-filled-ticket-in-both-themes.md) | J20 | 0.05 |  |
| 410 | [Scan a ticket with old offers in both themes](410-scan-a-ticket-with-old-offers-in-both.md) | J20 | 0.05 |  |
| 411 | [Scan a blank ticket in both themes](411-scan-a-blank-ticket-in-both-themes.md) | J20 | 0.05 |  |
| 412 | [Scan a current deal card in both themes](412-scan-a-current-deal-card-in-both-themes.md) | J20 | 0.05 |  |
| 413 | [Scan manual copying in both themes](413-scan-manual-copying-in-both-themes.md) | J20 | 0.05 |  |
| 414 | [Scan a missing deal in both themes](414-scan-a-missing-deal-in-both-themes.md) | J20 | 0.05 |  |
| 415 | [Scan the buyer’s guide in both themes](415-scan-the-buyer-s-guide-in-both-themes.md) | J20 | 0.05 |  |
| 416 | [Scan the proof dialog in both themes](416-scan-the-proof-dialog-in-both-themes.md) | J20 | 0.05 |  |
| 417 | [Scan the expired and stale labels in both themes](417-scan-the-expired-and-stale-labels-in-both.md) | J20 | 0.05 |  |
| 418 | [Scan an unconfirmed shelf label in both themes](418-scan-an-unconfirmed-shelf-label-in-both-themes.md) | J20 | 0.05 |  |
| 419 | [Scan a pending catalog in both themes](419-scan-a-pending-catalog-in-both-themes.md) | J20 | 0.05 |  |
| 420 | [Scan a failed catalog in both themes](420-scan-a-failed-catalog-in-both-themes.md) | J20 | 0.05 |  |
| 421 | [Scan offline browsing in both themes](421-scan-offline-browsing-in-both-themes.md) | J20 | 0.05 |  |
| 422 | [Scan a stale catalog in both themes](422-scan-a-stale-catalog-in-both-themes.md) | J20 | 0.05 |  |
| 423 | [Scan unsaved changes in both themes](423-scan-unsaved-changes-in-both-themes.md) | J20 | 0.05 |  |
| 424 | [Scan an unknown page in both themes](424-scan-an-unknown-page-in-both-themes.md) | J20 | 0.05 |  |
| 425 | [Scan a dismissal and Undo toast in both themes](425-scan-a-dismissal-and-undo-toast-in-both.md) | J20 | 0.05 |  |
| 426 | [Scan the initial chat in both themes](426-scan-the-initial-chat-in-both-themes.md) | J20 | 0.05 |  |
| 427 | [Scan a pending answer in both themes](427-scan-a-pending-answer-in-both-themes.md) | J20 | 0.05 |  |
| 428 | [Scan a price answer in both themes](428-scan-a-price-answer-in-both-themes.md) | J20 | 0.05 |  |
| 429 | [Scan a compared answer in both themes](429-scan-a-compared-answer-in-both-themes.md) | J20 | 0.05 |  |
| 430 | [Scan a no-result answer in both themes](430-scan-a-no-result-answer-in-both-themes.md) | J20 | 0.05 |  |
| 431 | [Scan a failed answer in both themes](431-scan-a-failed-answer-in-both-themes.md) | J20 | 0.05 |  |
| 432 | [Scan a model download in both themes](432-scan-a-model-download-in-both-themes.md) | J20 | 0.05 |  |
| 433 | [Record the performance measurement tool](433-record-the-performance-measurement-tool.md) | J22 | 0.05 | Yes |
| 434 | [Collect five fresh production navigations](434-collect-five-fresh-production-navigations.md) | J22 | 0.075 |  |
| 435 | [Time the first visible best buy](435-time-the-first-visible-best-buy.md) | J22 | 0.05 |  |
| 436 | [Check the largest contentful paint](436-check-the-largest-contentful-paint.md) | J22 | 0.05 |  |
| 437 | [Check cumulative layout shift](437-check-cumulative-layout-shift.md) | J22 | 0.05 |  |
| 438 | [Check total blocking time](438-check-total-blocking-time.md) | J22 | 0.05 |  |
| 439 | [Keep text visible while fonts load](439-keep-text-visible-while-fonts-load.md) | J22 | 0.05 |  |
| 440 | [Build an isolated 200-offer performance fixture](440-build-an-isolated-200-offer-performance-fixture.md) | J22 | 0.075 |  |
| 441 | [Measure a unit switch on 200 offers](441-measure-a-unit-switch-on-200-offers.md) | J22 | 0.05 |  |
| 442 | [Measure a filter change on 200 offers](442-measure-a-filter-change-on-200-offers.md) | J22 | 0.075 |  |
| 443 | [Measure a sort on 200 offers](443-measure-a-sort-on-200-offers.md) | J22 | 0.05 |  |
| 444 | [Measure opening a drawer on 200 offers](444-measure-opening-a-drawer-on-200-offers.md) | J22 | 0.05 |  |
| 445 | [Check a minute of countdown updates](445-check-a-minute-of-countdown-updates.md) | J22 | 0.075 |  |
| 446 | [Record a ten-minute memory profile](446-record-a-ten-minute-memory-profile.md) | J22 | 0.075 |  |
| 447 | [Check one folder and external files per component](447-check-one-folder-and-external-files-per-component.md) | J22 | 0.05 |  |
| 448 | [Check standalone components and signal state](448-check-standalone-components-and-signal-state.md) | J22 | 0.05 |  |
| 449 | [Enumerate the acceptance criteria](449-enumerate-the-acceptance-criteria.md) | J22 | 0.075 |  |
| 450 | [Read criterion traces from executable tests](450-read-criterion-traces-from-executable-tests.md) | J22 | 0.075 |  |
| 451 | [Validate manual verification records](451-validate-manual-verification-records.md) | J22 | 0.05 |  |
| 452 | [Report uncovered acceptance criteria](452-report-uncovered-acceptance-criteria.md) | J22 | 0.075 |  |
| 453 | [Fail npm test on an untested criterion](453-fail-npm-test-on-an-untested-criterion.md) | J22 | 0.05 |  |
| 454 | [Run the entire suite in a clean clone](454-run-the-entire-suite-in-a-clean-clone.md) | J22 | 0.075 |  |
| 455 | [Inventory the typefaces and their licences](455-inventory-the-typefaces-and-their-licences.md) | J22 | 0.05 |  |
| 456 | [Trace the icons and their licences](456-trace-the-icons-and-their-licences.md) | J22 | 0.05 |  |
| 457 | [Inventory illustrations and brand assets](457-inventory-illustrations-and-brand-assets.md) | J22 | 0.075 |  |
| 458 | [Record the origin of customer-facing copy](458-record-the-origin-of-customer-facing-copy.md) | J22 | 0.05 |  |
| 459 | [Record the owner’s manual originality review](459-record-the-owner-s-manual-originality-review.md) | J22 | 0.05 | Yes |
| 460 | [Record the static host selection](460-record-the-static-host-selection.md) | J22 | 0.05 | Yes |
| 461 | [Prepare the tested static output for release](461-prepare-the-tested-static-output-for-release.md) | J22 | 0.075 |  |
| 462 | [Publish the checked main build](462-publish-the-checked-main-build.md) | J22 | 0.05 | Yes |
| 463 | [Verify direct paths at the published address](463-verify-direct-paths-at-the-published-address.md) | J22 | 0.05 |  |
| 464 | [Check published compression and freshness](464-check-published-compression-and-freshness.md) | J22 | 0.05 |  |
| 465 | [Confirm the domain and registrar](465-confirm-the-domain-and-registrar.md) | J22 | 0.05 | Yes |
| 466 | [Configure the approved name and HTTPS](466-configure-the-approved-name-and-https.md) | J22 | 0.05 | Yes |
| 467 | [Use the public name on links and shares](467-use-the-public-name-on-links-and-shares.md) | J22 | 0.05 |  |
| 468 | [Record the Giant Tiger branch](468-record-the-giant-tiger-branch.md) | J21 | 0.05 | Yes |
| 469 | [Record the Shoppers Drug Mart branch](469-record-the-shoppers-drug-mart-branch.md) | J21 | 0.05 | Yes |
| 470 | [Separate fixture counts from store additions](470-separate-fixture-counts-from-store-additions.md) | J21 | 0.05 |  |
| 471 | [Check Giant Tiger travel and branch facts](471-check-giant-tiger-travel-and-branch-facts.md) | J21 | 0.075 |  |
| 472 | [Check Shoppers travel and branch facts](472-check-shoppers-travel-and-branch-facts.md) | J21 | 0.075 |  |
| 473 | [Add the verified Giant Tiger record](473-add-the-verified-giant-tiger-record.md) | J21 | 0.075 |  |
| 474 | [Add the verified Shoppers record](474-add-the-verified-shoppers-record.md) | J21 | 0.075 |  |
| 475 | [Check the Giant Tiger water listing](475-check-the-giant-tiger-water-listing.md) | J21 | 0.075 |  |
| 476 | [Check the Shoppers water listing](476-check-the-shoppers-water-listing.md) | J21 | 0.075 |  |
| 477 | [Check for Ontario warehouse price evidence](477-check-for-ontario-warehouse-price-evidence.md) | J21 | 0.05 |  |
| 478 | [Obtain a dated Costco source if none is public](478-obtain-a-dated-costco-source-if-none-is.md) | J21 | 0.05 | Yes |
| 479 | [Publish only an applicable Ontario Costco listing](479-publish-only-an-applicable-ontario-costco-listing.md) | J21 | 0.05 |  |
| 480 | [Record permitted catalog sources](480-record-permitted-catalog-sources.md) | J21 | 0.05 | Yes |
| 481 | [Record where price proposals may run](481-record-where-price-proposals-may-run.md) | J21 | 0.05 | Yes |
| 482 | [Write the refresh decision and acceptance criteria](482-write-the-refresh-decision-and-acceptance-criteria.md) | J21 | 0.05 | Yes |
| 483 | [Read one approved source into a proposal](483-read-one-approved-source-into-a-proposal.md) | J21 | 0.075 |  |
| 484 | [Check proposal links and flyer windows](484-check-proposal-links-and-flyer-windows.md) | J21 | 0.05 |  |
| 485 | [Keep unconfirmed shelf proposals unranked](485-keep-unconfirmed-shelf-proposals-unranked.md) | J21 | 0.05 |  |
| 486 | [Keep unknown proposal sizes unsized](486-keep-unknown-proposal-sizes-unsized.md) | J21 | 0.05 |  |
| 487 | [Validate the proposed catalog without publishing](487-validate-the-proposed-catalog-without-publishing.md) | J21 | 0.075 |  |
| 488 | [Produce a reviewable price change report](488-produce-a-reviewable-price-change-report.md) | J21 | 0.05 |  |
| 489 | [Verify a dry run leaves published prices alone](489-verify-a-dry-run-leaves-published-prices-alone.md) | J21 | 0.05 |  |
| 490 | [Check the production dependency lock](490-check-the-production-dependency-lock.md) | J22 | 0.05 |  |
| 491 | [Run the production dependency audit](491-run-the-production-dependency-audit.md) | J22 | 0.05 |  |
| 492 | [Exclude privileged routes and server forms](492-exclude-privileged-routes-and-server-forms.md) | J22 | 0.075 |  |
| 493 | [Set the initial phone store count](493-set-the-initial-phone-store-count.md) | J08 | 0.05 | Yes |
| 494 | [Show and expand the short phone store list](494-show-and-expand-the-short-phone-store-list.md) | J08 | 0.075 |  |
| 495 | [Check store expansion at the width boundary](495-check-store-expansion-at-the-width-boundary.md) | J08 | 0.05 |  |
| 496 | [Keep scores stable across filters and units](496-keep-scores-stable-across-filters-and-units.md) | J07 | 0.05 |  |
| 497 | [Check that score explanations describe value](497-check-that-score-explanations-describe-value.md) | J07 | 0.05 |  |
| 498 | [Check all five unrated rows and explanations](498-check-all-five-unrated-rows-and-explanations.md) | J07 | 0.05 |  |
| 499 | [Compare all scores across clocks and input orders](499-compare-all-scores-across-clocks-and-input-orders.md) | J07 | 0.05 |  |
| 500 | [Check deal copying through both clipboard outcomes](500-check-deal-copying-through-both-clipboard-outcomes.md) | J13 | 0.05 |  |
| 501 | [Recalculate savings and counts after a catalog change](501-recalculate-savings-and-counts-after-a-catalog-change.md) | J21 | 0.05 |  |
| 502 | [Carry membership terms through shopping views](502-carry-membership-terms-through-shopping-views.md) | J21 | 0.075 |  |
| 503 | [Follow a qualifying shelf price through every best buy](503-follow-a-qualifying-shelf-price-through-every-best-buy.md) | J21 | 0.075 |  |
| 504 | [Keep an untrusted chat exchange private and read only](504-keep-an-untrusted-chat-exchange-private-and-read-only.md) | J17 | 0.05 |  |
| 505 | [Keep missing store facts out of contact links](505-keep-missing-store-facts-out-of-contact-links.md) | J09 | 0.075 |  |
| 506 | [Trace displayed store and offer facts to their records](506-trace-displayed-store-and-offer-facts-to-their-records.md) | J21 | 0.075 |  |
| 507 | [Run shopping journeys from a plain static origin](507-run-shopping-journeys-from-a-plain-static-origin.md) | J22 | 0.05 |  |
| 508 | [Drop the unused control examples](508-drop-the-unused-control-examples.md) | J20 | 0.05 |  |
| 509 | [Trim old token declarations](509-trim-old-token-declarations.md) | J20 | 0.05 |  |
| 510 | [Limit the bottle drops to five seconds](510-limit-the-bottle-drops-to-five-seconds.md) | J20 | 0.05 |  |
| 511 | [Ship the tilted bottle once](511-ship-the-tilted-bottle-once.md) | J01 | 0.05 |  |
| 512 | [Fit the price to the waterline](512-fit-the-price-to-the-waterline.md) | J01 | 0.05 |  |
| 513 | [Let the water settle after one rise](513-let-the-water-settle-after-one-rise.md) | J01 | 0.05 |  |
| 514 | [Label regional prices in browser tools](514-qualify-regional-browser-tool-results.md) | J18 | 0.05 |  |
| 515 | [Label regional branches in chat replies](515-qualify-regional-chat-answers.md) | J17 | 0.05 |  |
| 516 | [Label regional calculator examples](516-qualify-regional-calculator-examples.md) | J06 | 0.05 |  |
| 517 | [Check regional names in saved and shared deals](517-check-regional-saved-and-shared-deals.md) | J13 | 0.05 |  |
| 518 | [Check regional comparison names](518-check-regional-comparison-names.md) | J11 | 0.05 |  |
| 519 | [Keep the radar flyer tied to its own source](519-keep-the-radar-flyer-tied-to-its-own-source.md) | J08 | 0.05 |  |
| 520 | [Read the comparison check date in Toronto](520-read-the-comparison-check-date-in-toronto.md) | J11 | 0.05 |  |
| 521 | [Check dated sources from rows through saved offers](521-check-dated-sources-from-rows-through-saved-offers.md) | J15 | 0.075 |  |
| 522 | [Keep an early radar action focused](522-keep-an-early-radar-action-focused.md) | J08 | 0.05 |  |
| 523 | [Name shelf alternatives in the calculator](523-name-shelf-alternatives-in-the-calculator.md) | J06 | 0.075 |  |
| 524 | [Keep a short toast stack reachable inside a drawer](524-keep-a-short-toast-stack-reachable-inside-a-drawer.md) | J19 | 0.05 |  |
| 525 | [Preserve an early filter choice after the sheet closes](525-preserve-an-early-filter-choice-after-the-sheet-closes.md) | J05 | 0.05 |  |
| 526 | [Keep keyboard position when dismissing a notice](526-keep-keyboard-position-when-dismissing-a-notice.md) | J19 | 0.05 |  |
| 527 | [Return from a dismissed confirmation](527-return-from-a-dismissed-confirmation.md) | J19 | 0.05 |  |
