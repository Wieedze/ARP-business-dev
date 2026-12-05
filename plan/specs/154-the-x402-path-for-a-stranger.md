# Task 154 — The x402 path, end to end, for someone who isn't us

**Status:** proposed 2026-12-05. Brief from Maxime, written up in a Claude session from the public dev.to exchanges of 2026-12-04 and 05. Not started. Copy into `docs/tasks/154-the-x402-path-for-a-stranger.md` in intuition-box/ARP before starting.
**ADR:** a new one for the decisions below (the hook suggesting a line, the wallet link, the feed cadence). It answers the open point task 125 left to the user: « whether `paid_no_delivery` should propose a `no-delivery` line ».
**Rules:** `code.md`, `security.md` (anything that signs or links a wallet), `claims.md`, `portability.md`, `workflow.md`. Gates as usual: `packages/protocol`, `apps/hook`, `apps/mcp`, `apps/cli`, `apps/sponsor`, `apps/web` (`tsc -b`, lint, test, `check:tokens`), root `bun run check`, `test:scripts`, root `bun run test` (90 % coverage).
**Required skills:** `arp-contributing`, `intuition` (through `intuition-integrator`).

## Why

1. Task 152 measured **0 lines from wallets outside ARP** since 2026-11-11, and the funnel of 2026-12-04 shows 0 searches. Nobody outside writes a line, so the x402 feed has nothing real to show.
2. The first record backed by a real payment (2026-12-04, 0.001 USDC on Base mainnet to OneSource) was written by ARP's own test identity, with `arp line` and seven flags typed by hand (`--payment-tx`, `--network`, `--pay-to`, `--asset`, `--price`, `--terms-at`, `--reason`). No stranger will do that.
3. People are waiting for real records: x402station (will read the feed once it has real records), Payload / callx402, Felix (would read it as a claim, with the tx), send21 (needs a view by payee address before it can call anything). Their words are in ARP-business-dev, `outreach/pipeline.csv` and `notes/2026-12-04-origine-du-financement.md`.
4. Intuition mainnet is **not** the blocker. Lines stay on testnet 13579; the feed reads payments on Base mainnet (`x402-feed.md`). The mainnet port stays blocked by ADR `0135` and `0138` (`docs/27`), separately.

**Goal:** a developer who already pays x402 endpoints from Claude Code goes from discovering ARP to a record in `x402-outcomes.json`, without typing a payment field by hand, and sees it on a page they can share. Target: under 10 minutes on a clean machine, measured.

## The flow, and where each step stands (read in the repo on 2026-12-05)

| # | Step | Today | Where |
| --- | --- | --- | --- |
| 1 | Discover ARP (post, Glama, MCP registry) and land on the site | exists | `apps/web` Landing, docs |
| 2 | Install the Claude Code plugin, sponsored, no wallet | exists | `install.md`, quickstart |
| 3 | Link the wallet that pays, so its payments count as the agent's | **missing** as a guided step; the feed already accepts the `agentWallet` of an ERC-8004 agent the writer holds | `packages/protocol/src/x402-feed.ts` (reads `agentWallet`), no setter found in `apps/` |
| 4 | The agent makes a paid call; the hook classifies it | **partial**: `payment_required`, `payment_refused`, `paid_proof_only`, `paid_no_delivery` exist; a settled call that **worked** has no class | `apps/hook/src/classify.ts`, `README.md` |
| 5 | Write the line | **manual**: `arp line` with seven flags; the hook writes locally and sends nothing | `apps/mcp/src/line.ts`, `cli.md` |
| 6 | The line becomes a record in the feed | **manual**: `scripts/build/build-x402-feed.ts` is run by hand; no schedule found | `scripts/build/` |
| 7 | See it | exists since 0.0.8 (link to the line's public page) | `LineCheckPage` |
| 8 | Before the next payment, read the endpoint | **partial**: a "last purchase" block in a tool's page, no page per endpoint | `components/atom/LastPurchase.tsx` |

## What to build, in this order

### A. The hook: a settled call that worked, and the terms it paid against

1. Add a class for a call whose payload holds a settlement (`success: true`, a network, a transaction) and a usable result, e.g. `paid_worked`. Today it falls outside the payment classes.
2. Keep, with each paid outcome, what a line needs: the settlement's network and transaction, and the `402` terms the call paid against (`payTo`, `asset`, amount, when the `402` came). The challenge is detected already (`CHALLENGE` in `classify.ts`); check whether the terms are in the same tool call's payload or only in the preceding `payment_required` one, and join them if needed. If they can't be recovered reliably, say so and leave the field to the user rather than guessing.
3. Still local only: the hook makes no network call (README).

### B. Suggest the line, never send it alone

1. After a paid call, the agent proposes one public line about it: tool URL (already redacted the way `arp line` does), outcome, reason, transaction, payer. It shows **exactly what would be published** and that the paying wallet becomes public (`what-arp-publishes.md`).
2. The user says yes or no. On yes, the same path as `arp line` with every field pre-filled; nothing typed by hand.
3. Never write without that yes. The consent rule is an open decision below.
4. Cover `worked` as well as the failure reasons: a `worked` line is the easiest first line and the commonest case.

### C. Link the paying wallet

1. Web: a page where the user connects the wallet that pays, and signs once so it becomes the `agentWallet` of the agent they hold. `MintIdentity` / `AgentImport` already connect a wallet; reuse that.
2. CLI equivalent, e.g. `arp wallet link`, for people without a browser wallet.
3. Find the ERC-8004 registry's setter for `agentWallet` and its signature requirements in the repo's ABIs before building. If the registry ARP reads does not allow it, stop and report; do not invent a mapping of ARP's own.
4. The page says plainly: use a wallet dedicated to the agent's payments, never a personal one.
5. The page never asks for a private key and never moves funds; it only asks for a signature.

### D. A page per x402 endpoint

1. Route such as `/x402?u=<endpoint_canonical>`, reading the feed (`by_endpoint`, `records`).
2. Shows: records, `worked`, `failed`, `no-delivery`, `buyer_side`, distinct payers, `payee_check` and its date, the latest records with links to their transactions and to their lines.
3. Says what a record does not prove (the section of the same name in `x402-feed.md`).
4. Linked from `LastPurchase` and from the line's public page.
5. Leave room for a "funding origin" panel, but do not build the signal here (separate task, spec in ARP-business-dev `notes/2026-12-04-origine-du-financement.md`).

### E. A "try it" path for x402

1. A `/start/x402` profile (`StartPage` already has profiles, ADR `0114`).
2. Steps: install, fund a dedicated wallet with about 1 USDC on Base, link it (C), pay one real endpoint once (an endpoint and price to choose, see decisions), accept the suggested line (B), then watch it appear: line written, then in the feed.
3. Each step shows its live state, not a checklist.

### F. The feed rebuilds on its own

1. Run `build-x402-feed.ts` on a schedule and publish the result, so a new record appears without anyone at the keyboard.
2. Acceptance: a record visible on the site within the cadence chosen below. If Base does not answer, the script already writes no file; keep that.

### G. Optional, only if A to F are done: a view by payee address

`by_payee` beside `by_endpoint` in the feed, so a pay page keyed by address (send21) has something to call. Schema bump with its ADR.

## Do not do in this task

1. Write any line without the user's explicit yes.
2. Change the line request's struct or version without a reason the struct needs (task 150's rule).
3. Touch the score or `SCORE_VERSION`.
4. Port anything to Intuition mainnet.
5. Build the funding-origin signal.
6. Hold, move or ask for funds or keys anywhere.

## Acceptance

1. On a clean machine (the Docker test in `install.md`), fresh Claude Code, plugin installed, a dedicated wallet holding USDC on Base: one paid call, one yes, and the record is in `x402-outcomes.json`, with no payment field typed by hand. Time it and write the time down.
2. Same with a `worked` call and with a failure.
3. The endpoint page shows that record; the line's public page links to it.
4. Gates green, 90 % coverage.
5. Docs updated: `x402-feed.md`, `install.md`, quickstart, `cli.md`, `mcp-tools.md`, `apps/hook/README.md`, `skills/arp/SKILL.md`, a new "try x402" doc, changelog.
6. Re-run `scripts/measure/outside-lines.ts` afterwards and report the number, whatever it is.

## Decisions for Maxime before starting

1. **Consent**: ask before every line, or let the user say "yes for this endpoint from now on"?
2. **Which outcomes to suggest**: `worked` and failures (recommended), or failures only?
3. **Wallet link**: web, CLI, or both?
4. **Feed cadence and where it runs**: e.g. hourly, on GitHub Actions or on ARP's server.
5. **The endpoint the try-it path recommends**, and at what price (OneSource at 0.001 USDC was used on 2026-12-04).
