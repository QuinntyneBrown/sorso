# Ask sorso

## Overview

Ask sorso is a chat page at `/chat`. A shopper asks about water prices in plain words, and the answer comes only from the catalog. No question leaves the device.

**query** — closed record of what was asked: an intent and optional brand, pack, kind, water, label, distance, amount, store and unlisted name

**basic search** — pattern matching that turns a question into a query without a model

**Gemini Nano** — language model that some browsers run on the device through the Prompt API

**plan** — query proposed by the model and accepted only after validation

The model never writes an answer. It may propose a plan, and the page writes every sentence and price itself.

## Description

### Components

| Building block | Location | Role |
|---|---|---|
| `ChatPage` | `chat-page/chat-page.ts` | Conversation, draft, pending question, failures and download |
| `shoppingQuery` | `chat-page/query.ts` | Builds a `Query` from the words, the previous query and an optional plan |
| `parsePlan` | `chat-page/query.ts` | Rejects any model output outside the closed shape |
| `unheldNames` | `chat-page/unheld.ts` | Finds a brand, store or kind of water the catalog does not hold |
| `LocalModel` | `chat-page/local-model.ts` | Availability, download and one session for each question |
| `WaterReader` | `chat-page/water-reader.ts` | Calls the two read tools and verifies the result |
| `answers` | `chat-page/answer.ts` | Turns each `Turn` into text and offer cards |

### Rules

- Keep the outside-Mississauga qualifier in store answers and ranking explanations, even on follow-up questions. The qualifier changes only the displayed name. Search still matches the original branch.
- When the branch phone is unavailable, name the store and say “Phone number not published.” Do not produce a sentence with an empty number.
- Observe requests, navigation, browser storage and console output from before an untrusted question until after retry and local fallback. The only permitted operation in this case is the read-only price lookup.
- For a card without an HTTPS source, show its check date followed by “No source link” in the existing proof line. Omit the arrow and the anchor.
- For a ranking question about a named store, read its current chain observation directly. Explain that a chain observation cannot establish the branch price. Use its caveat, check date and source, never a ranked result or another chain.
- Use the shared shelf notes whenever an answer presents the best buy or a tied winner, including a typed-deal verdict. Keep every current lower or equal observation with its own price, advertised pack, caveat, check date and listing. Never count it as a ranked answer.
- Route a typed pack directly to the calculator before model interpretation. Keep its inputs on the turn, outside the model and read tools. Ask for the missing value and accept a size reply. Compute the selected unit and the case-price verdict against the current best buy. Without a current reference only state the shopper’s own unit price.
- Use the same decimal parser as the calculator for the stated price, pack count and volume. Keep exact millilitres for litre inputs. Missing or ambiguous details need a clarification. A budget without a quoted deal stays a spending limit.
- Apply exclusions locally to every candidate before selecting the two offers, including comparison follow-ups. Say which terms were left out, including on an empty result. An explicit new positive choice can replace an earlier exclusion.
- Read exclusions from the shopper’s words before positive terms. Preserve the other words, including “No Frills”. A negation can cover alternatives joined with “or”. A model’s optional exclusion list accepts catalog keys only and cannot add a restriction of its own.
- Keep a valid budget across refinements and comparisons. Apply it to whole packs locally after validating the read tool’s first page. Search all matches so an affordable single can beat an unaffordable multipack. A price outside the limit is never recommended. Refuse ambiguous money before searching.
- For a budget, divide integer cents by the advertised whole-pack price and round down. Calculate the total from that price. Count bottles or cans only for an explicit unambiguous pack matching its published volume. Never treat an unsized listing as a single item.
- Read one explicit spending amount from the question, independently of kilometres and bottle counts. Use the calculator’s decimal price rules to get integer cents. A typed price for a particular pack is a deal question. An invalid or ambiguous budget needs clarification.
- For an end-date question use the selected current flyer and its source. If only an unranked match exists, use its own window or explicitly say that the shelf observation has no end date. Keep check dates separate from end dates and retain the caveat.
- For a distance question, give kilometres by road from L5A 4E6. Label the recorded low and high driving minutes an estimate. Keep the referenced branch and its check date even when the shopper asks without repeating its name.
- Use the literal branch address or phone from the requested store. A phone follow-up uses that same branch. A new named chain replaces it. Show the existing check date, listing and details action for either fact.
- Quote the stored schedule and holiday note as checked, even for “open now”. Give the branch, store check date, first available listing link and details action. A missing schedule reads “Hours not published”. A store answer does not claim live opening status.
- Resolve a store fact from the shopper’s wording and a catalog branch. A local model can classify a store question but cannot choose a branch, supply a fact or trigger a write. A follow-up can refer to the last named store. A new, unknown name must never fall back to that store.
- `intent` is `price`, `closest`, `compare`, `end`, `ranking`, `store`, `guide` or `scope`. Only words of the shopper add a constraint, and a follow-up keeps the earlier ones.
- "Spring" and "purified" set `water` as well as the still kind, so one never answers for the other.
- A brand, store or kind of water the catalog does not hold is kept in `unheld`. The reply says there is no price for it, `WaterReader` reads nothing, and earlier brand or store choices are dropped. It lasts over follow-ups until the shopper names something held or asks about water afresh.
- `unheldNames` blanks every name the catalog holds, then matches a short list of kinds, brands and grocers, then reads the words after "at" or "from" and beside "water", "price", "deals" and "of". A list of ordinary words and adjective endings keeps them from being read as names. A name in another position is missed.
- A question that only mentions water, such as one about a water bill, gets the `scope` reply. One about tap water gets the guide's advice for water at home.
- `WaterReader` asks for at most two offers. It compares the returned ids with `searchPage` and fails on any mismatch.
- A tool obtained from the browser is used only when it is read-only and has the origin and window of the page. Otherwise the page calls `waterReads` directly.
- A bottle request takes up to 2400 bottles. For a case request use the number of advertised packs. Round bottle counts up to whole packs and show the actual quantity supplied. Use advertised cents for the total. A range or unknown count cannot support a bottle total. Keep comparable water volumes separate from this purchase.
- `answers` runs again when the clock, unit or catalog changes. An answer about a lapsed offer then states that the offer has expired.
- A `guide` answer shows the introduction of a topic and links to it.

### Data and state

The conversation, draft and model state are signals of `ChatPage`. They end with the page, and no question enters a URL, a log or storage. `Mode` is `checking`, `nano`, `download` or `basic`.

### Failure handling

A failure sets `failure` to `model` or `search`, restores the question to the box and offers another try. A model failure also offers basic search. `stop` aborts the request, so no late reply appears. A failed catalog load offers a retry inside the page.

A download starts only from its button, reports progress and can be stopped.

### Security

The question reaches the model as data with fixed `instructions` and a response constraint. `parsePlan` validates the reply again. The chat calls read tools only, so it cannot change the list.

### Dependencies

[WebMCP tools](../webmcp/README.md) supply the reads. The [guide](../../trust/guide-provenance/README.md) supplies `TOPICS`.

### Test strategy

A unique test question must appear only in the conversation. Inspect requests, console output, URL changes, history and browser storage. Navigate away and return to an empty conversation.

The model boundary test registers the real application tools in a page-local registry. Invalid extra plan fields must run nothing. Fallback may read prices. Plain question text must not turn into markup or change La Mia Lista.

Reject a request without turning the failed submission into a conversation entry. Retry with the exact question, then require one answer and a focused, empty composer.

Control a separate model session per question. Stop and Escape must both abort and release the first session. A late reply arriving during the next question must not replace it.

The keyboard check uses the labelled composer, Enter, Shift+Enter and the New chat action. Verify the focused control after sending and resetting, and retain no earlier log entries.

Use the controlled Toronto clock to retire a result while its conversation stays open. Check again within that same conversation and continue past the stale threshold.

The follow-up test changes the pack, compares by keyboard, asks for the closest branch and then tightens the radius. The other constraints must survive each turn.

Run the case and sparkling starters in separate conversations. Test the inclusive road limit against one branch at the boundary and a cheaper one outside it.

A cancelled download may still report progress or return a session. Check that the signal is aborted, a late session is released, the download button regains focus and basic search still works.

Control the download promise and progress from the test page. Count starts and released sessions at the Prompt API boundary. Ordinary searches must work before the shopper opts in.

The browser stub removes the model or reports it unavailable. Both paths must answer through the same dated local search without creating a model session.

The private entry test covers the named heading and textbox, the enforced character limit, the three example questions and the on-device privacy text.

`domain.spec.ts` covers `shoppingQuery`, including unlisted names, ordinary wording and follow-ups. `journeys.spec.ts` covers the price of three cases and the replies for what the catalog does not hold.

## Requirements

The feature realizes the following level-2 (L2) requirements. Each refines the level-1 (L1) requirement named beside it. The text is quoted from the [L2 requirements](../../../specs/L2.md), which also hold the acceptance criteria.

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-061` | `L1-019` | A chat at `/chat` that answers water price questions on the device, using only catalog facts and the shopper’s inputs. It uses basic search, or Gemini Nano through the browser's Prompt API when the shopper has it. |

## Diagrams

### System context

The question stays between the shopper and the device; sorso has no service that could receive it.

![C4 system context for sorso](../../diagrams/c4-context.png)

### Containers

The page uses the loaded catalog. A model download, when the shopper starts one, belongs to the browser and not to sorso.

![C4 container view for sorso](../../diagrams/c4-container.png)

### Components

`ChatPage` runs three steps for each question: interpret, read and answer. The model takes part only in the first.

![C4 component view for Ask sorso](diagrams/c4-component.png)

### Class structure

A `Turn` joins the question, its `Query` and the `Result`. Prices are absent from it, because `answers` computes them at display.

![Class diagram for Ask sorso](diagrams/class-structure.png)

### Behaviour — ask and answer

The words of the shopper decide the constraints, and the reader verifies each id before the page writes a price.

![Sequence diagram: ask and answer](diagrams/sequence-ask.png)

### Behaviour — download the model

The shopper starts the download, can stop it, and keeps basic search throughout.

![Sequence diagram: download the model](diagrams/sequence-download.png)
