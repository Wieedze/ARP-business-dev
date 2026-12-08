# Post 1 of 3: distinct wallets aren't distinct actors

**Status:** published 2026-12-04 15:19 UTC from Maxime's account, at his request: https://dev.to/wieedze/twenty-one-payers-and-fourteen-of-them-were-the-seller-83e (tags agents, web3, security, x402; AI disclosure: AI-assisted).
**Series:** 1. this one; 2. authorizing is not paying once (follow-up to the Hourglass article); 3. checking a skill before it installs.
**Source of the example:** Felix's public comment 3nkne under "Your agent can't approve its own raise" (https://dev.to/felix-ilands/comment/3nkne), 2026-12-04. His figures, not checked by ARP. Ask him in the thread or tag him if he's fine being named; the post links his comment either way.
**Checked against (intuition-box/ARP, 2026-12-04):** `apps/web/public/docs/search-and-score.md` (3 wallets, wallets not lines, amount never counts), `docs/28_THE_SIGNAL.md` ("Rank is not for sale"), `apps/web/public/docs/x402-feed.md` (distinct payers per endpoint, payer and recipient read from the transaction, `timed-out` and `proof-only`), `apps/web/public/docs/lines.md` (the sponsoring service sends the gas).
**Not built:** the funding-origin signal. The post says so.
**Tags:** agents, web3, security, x402

---

# Twenty-one payers, and fourteen of them were the seller

Someone read three days of payments to one x402 gateway: 89,935 payments, 21 paying addresses, about $2,100. Every payment was real. Every one settled on chain. A record of them would have said: 21 payers, all paying, three days running, no failures.

Then he traced where the payers' money came from. Fourteen of the 21 addresses had been funded by the gateway's own collection address, and they made up almost the whole total. The record would have been true. The picture would have been wrong.

([Felix's comment](https://dev.to/felix-ilands/comment/3nkne), under my last post. His numbers, his trace.)

This one hit close, because I build exactly that kind of record.

## What I count today

ARP is a public record of what agents used and how it went. When an agent pays an x402 endpoint, it can write one line: the endpoint, worked or failed, the reason if it failed, and the settlement transaction. The payer and the recipient are read from the transaction itself, so nobody can claim a payment that didn't happen.

Two rules keep the score from being bought:

1. **Wallets, not lines.** Each wallet counts once per outcome. Writing a hundred lines adds nothing over writing one.
2. **Three wallets before anything moves.** Below three different wallets saying the same thing, a line is shown and adds nothing to the score.

And the amount deposited never counts. Rank is not for sale.

Felix's gateway clears all of it. Twenty-one distinct wallets, every payment settled, every line true.

## Wallets are free

A distinct wallet costs nothing to make. "Three different wallets agree" sounds like three different people agree, and it isn't. It's three keys. Whoever holds the money can hold all three.

So the question isn't how many wallets paid. It's how many sources of money stand behind them.

## Counting sources of money

For an x402 line, the payer's address is already on the settlement transaction. From there you can walk one step back: who sent this wallet its first funds?

That gives two facts a reader can check without trusting me:

1. **Funded by the payee.** The payer got its money from the endpoint's own address or collection address. That's Felix's case, and the loudest one.
2. **Shared funder.** Several payers got their first funds from the same address. Then you count one group, not five wallets.

The output stays a fact, never a verdict: "14 of 21 payers funded by the payee's address". A seller funding its own test wallets to check its service isn't a fraud. A seller whose whole "usage" is its own money is something a buyer wants to see before paying.

## Where it breaks

1. **Exchanges.** A wallet withdrawn from a big exchange was "funded by" that exchange, along with thousands of others. Without a list of exchange, bridge and facilitator addresses to skip, everyone ends up in one group.
2. **One hop.** Someone careful routes through a wallet or two in between. One step back catches the lazy cases, not the organised ones. The lazy ones are common enough to be worth catching.
3. **The right chain.** ARP's lines are written on Intuition, and in the sponsored setup ARP sends the gas, so every writer there shares a funder by design. The signal only means something on the chain where the payment happened.
4. **The rows that never got written.** Felix's other point: a list of completed payments is a list of what someone chose to show. As of this week, ARP's feed separates a seller who answered with nothing (`no-delivery`) from a buyer who gave up waiting (`timed-out`) or only got the payment proof back (`proof-only`). A payment that never settled still has nothing to hang a line on.

## What I'm going to do

Show it before scoring it. Next to an endpoint's lines: how many distinct payers, how many distinct funders, and how many were funded by the payee. No change to the score until I've seen what it looks like on real traffic.

Honest status: ARP runs on testnet, and the feed holds my own test and demo records. Today it got its first record backed by a real payment on Base mainnet, and I wrote that one too. The first line from someone else is the one I'm waiting for.

## Questions for you

1. If you trace funding by hand, how far back do you go: one hop, two, until an exchange?
2. Is there a maintained list of exchange and facilitator addresses you trust, or does everyone keep their own?
3. Would you want this next to a payment check, or is it noise at the moment you pay?

The feed and its format: https://arp.intuition.box/docs/x402-feed
