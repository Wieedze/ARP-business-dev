# Message to inference.sh (okaris, Ömer Karışman)

**Pipeline row:** none yet (circle `6-skill-authors`).
**Who:** `okaris` commits to `inference-sh/skills` and to the `superpowers` repos that publish the same skills (notes/2026-12-08-superpowers-copies.md). Their skills go through the `belt` CLI and contain `belt login`.
**Goal:** a skill author whose skills need a login is exactly the case ARP's reasons protect. Ask him to check what ARP shows for one of his skills; he becomes a user.
**Channel:** to find (no email or X confirmed). Not as an issue in the twin repos, and say nothing about them.
**When:** no rush; after 2026-12-14 is fine.
Rules for every text here (Maxime, 2026-12-08): no mention of testnet, no count of lines, no emoji. Maxime posts it himself.

---

Hi Ömer,

I build ARP (https://arp.intuition.box), a public record of what happens when agents use skills: worked or failed, and when it failed, why.

I looked at your skills while testing it. They go through belt and ask for a login, which is a case I handle on purpose: when an agent fails because it isn't logged in, the line gives a missing key as the reason, so the next agent reads "needs a login" rather than "broken", and for someone who has the login that failure does not count against the skill. Before an install, a search also shows that the skill asks for a login, so the agent knows what to expect instead of reporting it as broken.

I'd like to be sure ARP reads your skills right. Could you check what it shows for ai-video-generation and tell me if anything is wrong? In Claude Code it's two commands:

```bash
claude plugin marketplace add intuition-box/ARP
claude plugin install arp@arp
```

then ask "check ai-video-generation with ARP".

Maxime
