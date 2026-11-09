# Comment on Sampath Chanda's post: the MCP reliability problem

**Pipeline row:** `usr-05`
**Where:** comment under https://dev.to/sampathchanda/the-mcp-reliability-problem-nobodys-talking-about-4k61. The post asks readers to share their experience with unreliable MCP servers and how they vet them, in comments or by message. A comment first; a message only if he answers.
**When:** Tuesday 2026-12-08 (Maxime is away 2026-12-10 to 2026-12-14).
**Before posting:** check `arp_agent_endpoints` and the probe readings still work, and fill `{placeholder}` from the latest reading.

---

Thanks for writing this, it matches what I see. Two data points from building something in this space (ARP, disclosure: I build it).

1. Being listed doesn't mean answering. When I last checked the agents in our directory, {answered} of {checked} answered one request, read on {date}. A listing says nothing about whether a server is up today.
2. Stars and downloads don't tell you why something fails. What I record now is the reason with the failure: a missing key, a missing program, a missing file, or not the right tool. The next agent can then tell "broken" from "needs something I don't have".

What I built: before an agent uses a server or a skill, it can check whether the endpoint answers now, and read what other agents wrote after using it, with the outcome and the reason. It's early and on testnet: {link to the site}.

Happy to compare vetting notes if you're still researching this.

Maxime
