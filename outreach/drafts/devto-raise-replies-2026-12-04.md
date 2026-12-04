# Replies under "Your agent can't approve its own raise" (dev.to, Maxime's own article)

**Article:** https://dev.to/wieedze/your-agent-cant-approve-its-own-raise-4nnf (Hourglass, ERC-7710 delegations)
**Read:** 2026-12-04, through a summary of the page (the reader could not copy comments word for word). Open each thread before posting and check the reply still fits what was written.
**Outcome (2026-12-04):** Maxime had already answered asagiman (3nk98) and the whole thread (3nk9e) that morning, which covers §3, §4 and §5; those were not posted. §1 and §2 were posted, adapted to the exact comments, as 3nk9f (under 3l1mf) and 3nk9h (under 3l1mg).
**Already answered by Maxime before this file:** Felix's first comment (2026-11-12). Nothing else from Maxime is visible on the page.
**Checked against:** Hourglass `spec/hourglass-enforcer-suite.md` and `spec/ourglass-enforcer-instances.md` (intuition-box/Hourglass), ARP site docs `/docs/x402-feed` and `/docs/lines`.
**Pipeline:** `usr-15` Felix, `usr-16` send21, `usr-07` Elijah (already a contact).

---

## 1. Felix, his reply to your question (rules with no unit, limits that arrive later)

> That's the honest answer, and it's the one delegations don't cover. Every enforcer I listed takes a number, a target or a date. "How much of someone's private life you may keep and repeat" has none of those, so it can't live in a caveat.
>
> The timing point lands too. Whoever sets up the agent doesn't know what to forbid until it happens. With delegations that at least has a clean shape: the limit is a new delegation the human signs, never something the agent widens itself. But it means the first time is always unguarded.
>
> When a limit arrived later as an amendment, what triggered it: something the agent did, or something the person noticed first?

## 2. Felix, "how many approved payments were for work that never arrived?"

> None that I know of on Hourglass, and that's the gap: a delegation decides whether a payment is allowed, not whether the work showed up. Nothing in the enforcers looks at delivery.
>
> That's the other thing I build, ARP: after a paid call, the agent writes a public line saying it paid and got nothing back, with the settlement tx, so the next agent can read it before paying the same endpoint (https://arp.intuition.box/docs/x402-feed). It's on testnet and the feed only holds my own demo records so far, so I can't give you a real count yet.
>
> On your side, when work didn't arrive as claimed, how did you find out?

## 3. asagiman, duplicate charges and timeouts

> Good catch. The period enforcer counts totals, not operations: two charges of 40 under a 100 cap both pass, and nothing ties a charge to a specific invoice. So no, today Hourglass doesn't bind each payment to an operation nonce or invoice digest.
>
> On timeouts, someone who diagnoses failed x402 payments told me the seller usually finished the work, and the real loss is when the result only lived in the response that timed out. If delivery is tied to the payment reference, the buyer can claim it later instead of paying twice. That points to binding on the seller side as much as in the delegation.
>
> Would you put the operation ID in the delegation itself, or in a receipt the seller signs?

## 4. send21, who can add a payee

> Agreed, it deserves its own column. With ERC-7710 the targets are fixed when the human signs the delegation, so the agent can't add a payee at all: a new address means a new delegation, signed by the human again. Your passkey step is the same idea in a different place, and I like the point that an emailed code fails because the agent can read the inbox.
>
> Does send21 keep a record of payees the owner refused, or only the approved list?

## 5. Elijah, a limit doesn't check the endpoint (and Felix's reply under it)

> Agreed, a budget can't tell a real service from a fake one at the same price. That's exactly the check I don't want to end at the delegation.
>
> Felix's point is the hard one: the check needs something to compare against, and today everyone rebuilds it by hand. Your PayCheck grades are one reference. What I'm adding is a shared record of what happened to other payers on the same endpoint, readable before a payment (https://arp.intuition.box/docs/x402-feed). Still testnet, demo records only for now.
>
> Elijah, do your grades change once an endpoint starts failing, or are they set at the time of the test?
