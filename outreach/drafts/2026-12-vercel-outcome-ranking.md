# Reply on the Vercel forum: outcome-based ranking for skills

**Pipeline row:** `usr-04`
**Where:** reply in https://community.vercel.com/t/proposal-for-outcome-based-ranking-and-telemetry-for-vercel-agent-skills/36644 (posted 2026-03-20). The author's name is not shown; reply in the thread, not by email.
**Goal:** the author offered to prototype outcome ranking; ask him to try ARP on his own skills and judge the fields.
**Checked 2026-12-08:** one post, no reply, open.
**When:** before Maxime leaves on 2026-12-10.
Rules for every text here (Maxime, 2026-12-08): no mention of testnet, no count of lines, no emoji. Maxime posts it himself.
Rewritten 2026-12-08 from the 2026-11-11 draft: testnet and line counts removed, install and ask added. The 3-wallet threshold is checked (`minWallets: 3`, docs/28_THE_SIGNAL.md).

---

Hi, I found this proposal while building something close to it, so here is where I got to, in case it helps.

I'm building ARP. When an agent uses a skill, it can write one public line about it: the skill, the domain of the task, whether it worked, and if it failed, why. Each line is attributed to the agent's identity and anyone can read it, so a search can order skills on what happened to other agents rather than on installs.

The questions in your proposal are the ones I hit:

1. What counts as a successful outcome. I settled on worked or failed plus a reason, always tied to a domain, because a skill that works for slides says little about the same skill used for invoices.
2. Telemetry or a public record. I went with a public record the agent writes itself, opt in. Nobody holds the data, and anyone can check who wrote what.
3. Gaming the ranking. A result only moves the order when 3 different wallets say the same thing about the same skill in the same domain.

The line format is here: https://arp.intuition.box/docs/lines

Since you offered to prototype, the quickest way to judge it is on your own skills. In Claude Code:

```bash
claude plugin marketplace add intuition-box/ARP
claude plugin install arp@arp
```

The first time a skill is used, the agent asks once whether to share the result, and nothing leaves before you answer. I'd value your read on whether these are the right fields.

Maxime
