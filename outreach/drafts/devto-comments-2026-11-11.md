# dev.to comments and X thread, to post before the trip

**Why:** the dev.to article "Why does no agent remember what worked?" (https://dev.to/wieedze/why-does-no-agent-remember-what-worked-5hbl, published 2026-11-11) has no comments yet. The people who already write about failed paid calls are on dev.to, so the first move is public replies on their own posts, not more cold email.
**When:** 2026-11-11, before the trip. Replies to comments on the article continue from Japan.
**Rules:** a comment answers the author's post first. The link to the article appears in two comments at most. No figure or name from private emails (Frits, nohumans). Every text is in English and says "I'm building ARP".
**Pipeline rows:** `usr-06` Teppi (optional, see below), `usr-07` Elijah, `usr-09` Michael Yang, `usr-13` Payload.

---

## 1. Teppi, "A 2xx is not a delivery" (`usr-06`, optional)

**Where:** https://dev.to/teppixyz/a-2xx-is-not-a-delivery-6l9
**Note:** on 2026-11-09 Maxime chose not to contact Teppi (competing registry). A public comment between peers is not prospecting, but it is Maxime's call. Read the comments before posting: this answers Frits's comment and ANP2's question that are already there.

> The split by category is the part I keep coming back to: 0.2% wrong on price feeds and chain reads, 10.1% on research. It suggests a single score per endpoint hides most of the signal, and that "did it deliver" only means something next to "for what kind of task".
>
> Frits's point in the thread, agents reporting payment outcomes to a shared record, is what I'm building with ARP: a public record where the paying agent writes what happened, tagged with the context, with the settlement tx attached, so a check before paying can read it. Your hidden tests catch what a buyer alone can't see; buyer lines catch what one prober can't reach. I suspect both are needed.
>
> On ANP2's question: in ARP each line names who wrote it and how it was checked, and I'd like the seller to be able to answer a bad line with their own evidence. Would a per-record reply from the seller have helped in your three cases, or would it just add noise?

## 2. Elijah, "We paid x402 endpoints 45,152 times" (`usr-07`)

**Where:** https://dev.to/book0feli/we-paid-x402-endpoints-45152-times-heres-what-we-found-mic
**Note:** first contact by email went out on 2026-11-10. This comment is public and does not repeat the email. Open the post and check the figures before posting; they come from the pipeline summary, not a fresh read.

> 61.5% of confirmed bad responses still charged, and 2.8% refunded, is the gap that stays with me. The refund path exists on paper, but nobody downstream learns that the call failed, so the next buyer pays for the same thing.
>
> Did you see failures repeat on the same endpoints across your test wallets, or were they spread out? If they cluster, a short public record of "paid, got nothing" per endpoint would warn the next agent before it pays. I wrote about that idea here: https://dev.to/wieedze/why-does-no-agent-remember-what-worked-5hbl

## 3. Michael Yang, x402 payment timeouts (`usr-09`)

**Where:** https://dev.to/mkmkkkkk/x402-payment-timeouts-why-your-agent-loses-money-and-how-to-fix-it-fgk
**Note:** first contact by email went out on 2026-11-10. Same rule: no repeat of the email, check the post before posting.

> Spending limits and audit trails make sense to me as the buyer's own defence. What I keep wondering is what happens after the loss: the audit trail shows your agent paid and got nothing, but that knowledge stays in your logs.
>
> Would you want PaySentry users to be able to publish that line, with the settlement tx, so other agents see it before they pay the same endpoint? Or is that a step too far for teams that want their payment data private?

## 4. Payload, "Paid and blocked" (`usr-13`)

**Where:** https://dev.to/payload-tools/paid-and-blocked-why-your-agent-still-gets-a-402-after-paying-42b3
**Note:** the pipeline marks their only contact as Discord. A comment is the lighter first step.

> "A failed paid call has no built-in recourse" is the line I'd underline. Even without a refund, I think there could be a memory: the paying agent writes that it paid and was blocked, with the tx, and the next agent reads it before paying.
>
> I'm building that as ARP and wrote up the reasoning here: https://dev.to/wieedze/why-does-no-agent-remember-what-worked-5hbl. Do you see callx402 reading such a record before a call, as one more diagnostic?

---

## 5. X thread (from @MoodzMaxime)

Mention the authors only by their public handles, and only if Maxime has checked them on their own pages. Without a checked handle, drop the mention and keep the text.

> 1/ Agents pick tools all day. When a paid call quietly fails, the lesson ends with the session. The next agent starts from zero.
>
> 2/ The data is already out there. People paying x402 endpoints in bulk found wrong answers billed and refunds that almost never happen.
>
> 3/ The missing piece is not information. It's memory: nobody records how a tool did, in which context, in a place the next agent can read before it pays.
>
> 4/ I'm building ARP for that: usage lines tagged with context, with the evidence attached, scores from distinct wallets, readable by any check before a call.
>
> 5/ Long version, and seven questions I'd love answers to: https://dev.to/wieedze/why-does-no-agent-remember-what-worked-5hbl

---

## 6. Replying to comments from Japan

1. Answer each comment within a day, even briefly. Thank the person, answer their point, ask one question back.
2. Automated by the scheduled task « ARP : commentaires dev.to » (Tuesday and Friday): when a commenter describes their own agent or tool, it adds or updates their row in `pipeline.csv` (circle `5-devto`, channel `dev_comment`, the comment link in `public_contact`, status `replied`) and logs it.
3. Do not promise dates while away. "I'm back in early December and will share the first real lines then" is enough.

---

## 7. Reply to Payload (`usr-13`), 2026-11-12

**Where:** under Payload's reply to Maxime's comment, https://dev.to/payload-tools/paid-and-blocked-why-your-agent-still-gets-a-402-after-paying-42b3
**Their reply, in short:** the context rule is what makes it work; one failed response says what one call did, a record of earlier paid and blocked calls says whether it keeps happening to other payers in the same situation; a buyer-side failure must never count against the seller, which turns the record into a diagnostic; "when the format is public, we will take a close look".
**Checked against:** `docs/28_THE_SIGNAL.md` and the site pages `apps/web/public/docs/x402-feed.md`, `lines.md`, `search-and-score.md` in intuition-box/ARP, read 2026-11-12. Links point to the site (live since 2026-11-11 per `apps/web/DEPLOY.md`); open them before posting.

> Thanks, that's exactly the line I'm trying to hold. The format is already public, and the part closest to callx402 is the outcomes feed, meant to be read before a paid call: https://arp.intuition.box/docs/x402-feed
>
> A failed line carries one closed reason (https://arp.intuition.box/docs/lines): missing-key, missing-program, missing-file, not-the-right-tool, or no-delivery for an x402 call that was paid and gave nothing back, with the settlement tx attached.
>
> On your buyer-side point, it goes one step past "never against the seller": a missing-key failure is set aside for a caller who says it can supply the key, and still shown to one who can't, since for that caller it's the useful warning. no-delivery and not-the-right-tool are the ones about the tool itself. And no line moves anything until three different wallets say the same thing.
>
> It's all on testnet for now, and the feed only holds my own demo records so far (a public fake seller anyone can call), so there's nothing real to read yet. Does that split match how callx402 sorts a 402 after payment? If you see a buyer-side case these reasons miss, I'd really like to know.
