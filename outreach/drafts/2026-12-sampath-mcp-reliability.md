# Comment on Sampath Chanda's post: the MCP reliability problem

**Pipeline row:** `usr-05`
**Where:** comment under https://dev.to/sampathchanda/the-mcp-reliability-problem-nobodys-talking-about-4k61 (posted 2026-03-09). He is researching a quality signal for MCP servers and asks for experiences and vetting processes, in comments or by message. One visible comment (klement Gunndu, a `/.well-known/mcp-health` idea). A comment first; a message only if he answers.
**Goal:** give him a working answer to his question and an install he can try, nothing to sign up for.
**When:** before Maxime leaves on 2026-12-10. Read the comments first.
Rules for every text here (Maxime, 2026-12-08): no mention of testnet, no count of lines, no emoji. Maxime posts it himself.
Rewritten 2026-12-08 from the 2026-11-11 draft: testnet and the reachability figure removed, the two routes added.

---

Thanks for writing this, it matches what I see. Two points from building something in this space (ARP, disclosure: I build it).

1. Being listed doesn't mean answering. A listing says nothing about whether a server is up today, so the check has to happen at the moment an agent is about to rely on it.
2. Stars and downloads don't tell you why something fails. What I record is the reason with the failure: a missing key, a missing program, a missing file, or not the right tool. The next agent can then tell "broken" from "needs something I don't have".

What I built: before an agent uses a server or a skill, it can check whether the endpoint answers now, and read what other agents wrote after using it, with the outcome and the reason. Two ways to try it: as a remote MCP server in any client, nothing installed, at https://mcp.arp.intuition.box/mcp, or in Claude Code, where it also asks once whether to share what happened:

```bash
claude plugin marketplace add intuition-box/ARP
claude plugin install arp@arp
```

Happy to compare vetting notes if you're still researching this.

Maxime
