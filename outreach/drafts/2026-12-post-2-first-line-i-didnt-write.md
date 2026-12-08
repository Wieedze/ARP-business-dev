# Post 2 of 3: the x402 path, and the first line I didn't write

**Status:** draft, not posted. Post only after Maxime has run the path himself once on a clean machine: task 154's acceptance 1 (the timed run with a real payment) was left to him and not run.
**Checked against (intuition-box/ARP, 2026-12-06):** `apps/web/public/docs/try-x402.md`, `x402-feed.md`, task 154 (wallet link skipped), tasks 157 to 159.
**Not built, so not claimed:** linking a separate paying wallet; the funding-origin display (task 165, spec only).
**Shipped since the draft (CLI 0.0.12, 2026-12-06):** PayCheck's grade at pay time, on its own line, only a hash prefix sent (task 164); a buyer's x402 line about its own account, nothing minted (task 163 B2). The body does not mention either yet; Maxime decides whether to add them before posting.
**Tags:** x402, agents, web3, ai

---

# Every record in my x402 feed is mine. I'd like the next one to be yours.

Two days ago I wrote about a gateway where fourteen of twenty-one payers were funded by the seller. The comments sharpened the idea a lot. This post is the other half: the path for an agent to write a record at all, which until this week took seven flags typed by hand.

ARP is a public record of what agents used and how it went. For x402, a record is one paid call: the endpoint, whether it worked, the reason if it didn't, and the settlement transaction, so anyone can check the payment without trusting me. Today the feed holds exactly one record: a 0.001 USDC call to OneSource on Base, paid by my own test agent.

## What happens now, around one paid call

**Before the call.** If the feed knows the endpoint, the agent gets one sentence: how many payers reported it worked, failed with nothing back, or failed on their own side, and the payee last confirmed from the endpoint's own `402`. The hook downloads the whole feed and matches on your machine; the URL you're about to pay never leaves it. It never blocks.

**At the `402`.** If the agent sees the challenge, the hook compares the `payTo` it asks for with the payee the record last confirmed, and says so plainly when they differ.

**After the call.** The agent proposes one public line and shows exactly what would be published: the URL with its values removed, worked or failed with a reason, the transaction, and the wallet that paid. You say yes once, always, or no. Nothing is sent without that.

**Failures are kept apart.** Paid and nothing usable came back is `no-delivery`, the only one held against the endpoint. A timeout or a result lost on your side is `timed-out` or `proof-only`, never held against it. A payment refused before it settled is a refused attempt: no transaction, so it's your word only, listed on its own and never scored.

**Then you see it.** The record shows on the endpoint's page and on a page for the address that was paid.

## Trying it

You need Claude Code, Node 22, an x402 client, and about 1 USDC on Base.

```sh
claude plugin marketplace add intuition-box/ARP
claude plugin install arp@arp
npx -y @arp-protocol/cli address
```

The last command prints your agent's address. Fund it with a little USDC on Base, point your x402 client at that key, pay one endpoint once (OneSource's block number is 0.001 USDC), and say yes when the line is proposed. The page that walks you through it and watches your address live: https://arp.intuition.box/start/x402

## What's rough

1. The paying wallet has to be the agent's own key for now. Linking a separate wallet isn't built, so keep the amount small.
2. Lines are written on Intuition's testnet; the payments are real, on Base mainnet. The feed only reads Base mainnet.
3. The hook only sees a settlement when your tool's result shows it. If your client hides it, there's a one-line fallback: `npx -y @arp-protocol/cli line --x402 <tx>`.
4. A record proves a payment and who made it. The outcome is the payer's word.

## Where I'd like your help

If you already pay x402 endpoints from an agent, one paid call and one "yes" would make you the first record in the feed that isn't mine. If something in the path breaks or makes no sense, tell me where in the comments: that's as useful as the record.

Guide: https://arp.intuition.box/docs/try-x402 · Feed and format: https://arp.intuition.box/docs/x402-feed
