# 167: Lumière PayCheck attribution (Elijah's three requests)

**Done 2026-12-09** as ARP task 165, commit `b7b43ee` on `dev` (task-verifier PASS, post-mortem 154). Left: name PayCheck in the next release announcement.

**For:** Maxime's Claude Code agent, in `intuition-box/ARP`. Follow the repo's own process (task file in `docs/tasks/`, rules, `task-verifier` at the end). Pick the next free task number there (165 at the time of writing on `main` and `dev`).
**Source:** Elijah's mail of 2026-12-09 in the thread "Paid x402 calls that return nothing" (`usr-07`). Maxime agreed to all three the same day.
**When:** after 2026-12-14, before the next release is announced.
**Size:** small. Docs, one string, its tests and the rebuilt bundles. No behaviour change.

## 1. A heading of its own on the x402-feed page

In `apps/web/public/docs/x402-feed.md`, the paragraph that starts `**PayCheck's grade, on its own line** (task 164).` sits inside `## Where it is`, where it is easy to miss. Move it to a new section right after `## Where it is`:

```
## Lumière PayCheck grades
```

Keep its text as it is; drop the bold lead-in that the heading now replaces. Fix any in-site link that pointed at the old place (`#where-it-is` used for PayCheck) and add `#lumiere-paycheck-grades` where install.md and what-arp-publishes.md mention PayCheck.

## 2. Name PayCheck in the install notice

Current (`packages/protocol/src/paycheck.ts:34`, `PAYCHECK_NOTICE`):

> ARP now also shows PayCheck's grade before an x402 payment. Only a 3-character prefix of a hash of the URL is sent to lumierepaycheck.org. Turn it off with ARP_PAYCHECK=off.

New, keeping the privacy sentence Elijah's example left out:

> ARP now also shows grades from Lumière PayCheck (lumierepaycheck.org) before an x402 payment. Only a 3-character prefix of a hash of the URL is sent to it. Turn it off with ARP_PAYCHECK=off.

Change it everywhere the exact string is held: `packages/protocol/src/paycheck.ts`, `packages/protocol/test/paycheck.test.ts`, `apps/hook/test/paycheck.test.ts`, `apps/cli/test/install.test.ts`, `apps/web/public/docs/install.md`. `docs/tasks/164-paycheck-at-pay.md` quotes the old wording as what shipped: leave it, add a note pointing to this task. Rebuild `packaging/claude/arp/bin/arp.js` and `hook.js` the usual way, never by hand. Users who already saw the notice do not see it again; that is fine.

## 3. Release announcement

Not a code change. When the release carrying 1 and 2 is announced (GitHub release notes, dev.to, X), name PayCheck with a link: "with grades from Lumière PayCheck (https://lumierepaycheck.org, @Lumierepck on X)". Add this to the release checklist for that version.

## Not in this task

The overall reading at pay time with PayCheck as a weighted input. Elijah agreed on 2026-12-09 under five conditions, to be specified in its own task:

1. PayCheck's line stays exactly as it is, on its own line and linked, beneath any overall reading.
2. An `avoid` from PayCheck cannot be outweighed: cap the reading, or say plainly that the sources disagree.
3. The weighting is published in the docs.
4. The reading is labelled as ARP's, never as PayCheck's.
5. No overall reading when PayCheck is the only source with anything to say about an endpoint.
