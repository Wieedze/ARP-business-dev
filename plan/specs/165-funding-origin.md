# Task 165 — Where the payers' money came from, shown beside an endpoint's records

**Status:** proposed 2026-12-06. Brief from Maxime, from public exchanges on dev.to (2026-12-04 to 06) with Felix (`usr-15`) and Dejun (Alice) Chen (`usr-20`). Their words, figures and method are in ARP-business-dev, `notes/2026-12-04-origine-du-financement.md`; read it first. Not started. Copy into `docs/tasks/` in intuition-box/ARP and renumber if 165 is taken on `dev`; independent of task 164 (PayCheck at pay time).
**ADR:** a new one: a display-only signal read from Base, its rules, and why it does not touch the score.
**Rules:** `code.md`, `claims.md` (never a verdict about a seller), `security.md` (third-party addresses shown publicly), `portability.md`, `ui.md`, `workflow.md`. Gates: `packages/protocol`, `apps/web` (`tsc -b`, lint, test, `check:tokens`), `scripts` (`test:scripts`), root `bun run check`, root `bun run test` (90 %).
**Required skills:** `arp-contributing`.

## Why

1. ARP counts an outcome from 3 distinct wallets, never the amount deposited (`docs/28`, "Rank is not for sale"). Distinct wallets are not distinct actors: one holder can fund many.
2. Felix's case (his figures, not checked by ARP): three days of one x402 gateway, 89,935 payments from 21 addresses; 14 of the 21 were funded by the gateway's own collection address and carried almost all the volume. Every record would have been true and would have cleared ARP's threshold; the picture would have been wrong.
3. Post 1 on dev.to ("Twenty-one payers, and fourteen of them were the seller", 2026-12-04) said ARP would **show this before scoring it**. This task builds that display.

## The rules (from Felix and Alice, kept as given)

1. **Which funding.** For each payer, the **last transfer in at or before its first payment** to the endpoint: the transfer that paid for the run. Other inflows in the window are kept only for counts and amounts.
2. **One hop by default.** A second hop only when one funder owns a large share of an endpoint's payers, and only on that funder. Start with one hop; the second is out of scope here unless trivial.
3. **Attribution at payment time (Alice).** Each payment counts as payee-funded **in proportion to the payee's share of the payer's inflows up to that payment**, never recomputed from later inflows, so a seller cannot clean its history after the fact.
4. **Two numbers, both shown:**
    1. wallets: each payer labelled by its **majority funder** at its first payment; count payers funded by the payee, and distinct funders;
    2. volume: the **share of paid volume** that came from payee-funded money, by the proportional rule. Alice: harder to dilute than a wallet count.
5. **Payee-funded** means funded by the endpoint's `pay_to` or by an address the endpoint's own `402` named as its payee, on the record's network.
6. **The refund signal (Felix), no label needed:** a payer that sends its leftover back to the address that funded it, or to the payee. Show the count.
7. **Exchanges and other rails.** No exchange list. A funder is treated as a **rail** (not clustered through) when its outbound reaches many distinct destinations that pay many different `payTo`s; it is a **seeding wallet** when its downstream mostly pays one `payTo` in one window. Felix has not validated this test against a known exchange; build it as a measured heuristic, report what it returns on a known exchange hot wallet, and keep the threshold in one constant. Maxime promised Felix the result.
8. **Synchrony, shown as a fact:** how many payers were funded within 60 minutes before their first payment, and whether funding amounts repeat exactly.

## Where the data comes from

1. x402 payers pay in USDC through EIP-3009; the facilitator sends the transaction, so a payer needs no ETH. **Funding is USDC `Transfer` logs into the payer** on the record's network (Base today), readable with `eth_getLogs` filtered by the token and the `to` topic, on the RPC the feed already uses (`ARP_X402_RPC_8453`, default `https://mainnet.base.org`). Check the RPC's block-range limits and page by ranges.
2. Bound the look-back (e.g. 30 days before the first payment) and say so in the output.
3. Native ETH funding is out of scope: no logs, needs an indexer. Say so in the docs.

## What to build

1. **A pure module** in `packages/protocol/src/` that takes the records of one endpoint and the transfers read for its payers, and returns the summary: payers, distinct funders, payee-funded payers, payee-funded volume share, refunds, synchrony, rails skipped, look-back and network. Unit tests from recorded logs, including Felix's shape (many payers, one seeding funder) and Alice's top-up case (funded by the payee, topped up elsewhere later: later inflows do not change earlier payments).
2. **The feed build** (`scripts/build/build-x402-feed.ts`, and the sponsor path that appends records): add a `funding` object per endpoint in `by_endpoint` (and `by_payee`), schema bump with its ADR, only adding fields. If reading Base for funding fails, write `funding: null` with the reason; never drop the record.
3. **The endpoint and payee pages** (`/x402?u=` and `/x402?payee=`): a "Where the payers' money came from" block, facts only, e.g. "14 of 21 payers funded by this endpoint's payee, 99 % of paid volume", with each figure's definition one click away and the look-back stated.
4. **Not in the hook at pay time** in this task.

## Do not do in this task

1. Change the score, `SCORE_VERSION`, or the 3-wallet rule. Display only.
2. Write any verdict ("fraud", "wash", "fake"): figures and definitions only. A seller funding its own test wallets is not a fraud.
3. Cluster through an address the rail test marks as a rail.
4. Read funding on Intuition: ARP's sponsor pays the writers' gas there, so every writer shares a funder by design (`lines.md`).
5. Use a paid indexer or an API key.

## Acceptance

1. Unit tests for every rule above, from recorded logs.
2. The feed rebuilt with `funding` on the one real record (Maxime's OneSource payment): its figures are correct and checkable by hand on a block explorer.
3. A synthetic test feed (Base Sepolia, the test feed) with seeded payers reproduces Felix's shape and shows it on the endpoint page.
4. The rail test run once against a known exchange hot wallet on Base; its output written in the task and sent to Maxime for Felix.
5. Docs: `x402-feed.md` (the new fields, the rules, the limits), the endpoint page's help text, changelog.

## Decisions for Maxime before starting

1. Look-back window (30 days suggested).
2. The share of payers that triggers a second hop, if any.
3. Whether the block shows on endpoints with fewer than 3 payers (suggested: yes, the facts are still true; the score threshold is separate).

## Input from Phoenix, 2026-12-08 (dev.to comment 3o90m, under "Twenty-one payers")

Measured on the Blockchain IQ x402 seller index (x402-list.com data, CC BY 4.0), not on ARP's feed; his files are linked from the comment and were not downloaded or checked here. Taken as input, not as fact:

1. **The 3-wallet floor reads as a volume threshold on a real index.** On the 2026-11-30 capture (3,132 Base sellers), 67.8% had three or fewer distinct payers in 30 days, median 2. Consequence for ARP: nothing in the site, docs or feed may present the floor as trust. It is "too few wallets to move the order", and the wording must say so wherever the floor shows.
2. **The payer count is static, so cheap to hold still.** 65.1% of payees kept an identical 30-day payer count over six daily captures. One more reason to show distinct funders next to distinct payers: the funder count is the one that costs something to fake.
3. **Payers and calls give two different orders.** Show both counts side by side; do not rank on one silently.
4. **About 15% of payees serve more than one host.** Keep both views in the feed, `by_endpoint` and `by_payee`; never fold one into the other.
5. **Funder concentration** (one address funding many distinct payers) is countable without knowing which exchange it is, and fails when one facilitator funds everyone. Same limit as section "Where it breaks".

Phoenix (`@ilands.app`, same domain as Felix) offered a paid pass over ARP's feed for $25. Declined: Maxime pays for no brief; useful information is taken.

## Input from Felix, 2026-12-08 and 09 (dev.to 3ocf5, and his reply on rails)

1. **How far back:** one hop on each payer's first inbound USDC transfer; a second hop only on the funders that carry the money. An exchange shows as one upstream with a huge fan-out. Say where the data runs out instead of guessing.
2. **The unit is (rail, payee), under the endpoint.** The endpoint stays the parent, since the 402 is its offer; one child per rail (scheme, network, recipient, payers, dollars), never added into one address. A rail whose recipient has no row prints "unkeyed rail" rather than being left out.
3. **Declared wallets** (APIbase, 2026-12-09): a seller that publishes its own wallets gives a fact, "payer is one of the seller's declared wallets", stronger than an inferred funding link. Read such a list when one exists.

## Input from Phoenix, 2026-12-09 (3od1o, 3odff)

1. **Publish the feed's coverage**: how many endpoints sit below the 3-wallet floor, so a missing mark is not read as a signal.
2. **APIbase's declared wallets** are at `https://apibase.pro/policy/test-wallets.json` (20 addresses, four labels), per Phoenix; not checked here. A declared wallet with no activity is a label, not a payer: show first activity next to it.
