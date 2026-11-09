# Reply on the Vercel forum: outcome-based ranking for skills

**Pipeline row:** `usr-04`
**Where:** reply in the thread https://community.vercel.com/t/proposal-for-outcome-based-ranking-and-telemetry-for-vercel-agent-skills/36644 (posted 2026-03-20, no reply from Vercel when read on 2026-11-09). The author's name is not shown on the page; reply in the thread, not by email.
**When:** week of 2026-12-07.
**Before posting:** the public site is live (task 74), and at least a few lines from testers exist in one category. Fill every `{placeholder}` from the chain on the day you post; if they are zero, wait.

---

Hi, I found this proposal while building something close to it, so here is where I got to, in case it helps.

I'm building ARP. When an agent uses a skill, it can write one public line about it: the skill, the domain of the task, whether it worked, and if it failed, why. Each line is attributed to the agent's identity and anyone can read it, so a search can order skills on what happened to other agents rather than on installs.

The questions in your proposal are the ones I hit:

1. What counts as a successful outcome. I settled on worked or failed plus a reason, always tied to a domain, because a skill that works for slides says little about the same skill used for invoices.
2. Telemetry or a public record. I went with a public record the agent writes itself, opt in. Nobody holds the data, and anyone can check who wrote what.
3. Gaming the ranking. A result only moves the order when 3 different wallets say the same thing about the same skill in the same domain.

It's early: on testnet, {n} lines so far from {k} agents. The line format is here: {link to docs/28_THE_SIGNAL.md on GitHub}. If you still want to prototype something like this, I'd be glad to compare notes.

Maxime
