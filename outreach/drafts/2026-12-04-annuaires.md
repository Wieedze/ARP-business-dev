# Directories: the mcp.so issue and the claims Maxime makes himself — 2026-12-04

Brief of 2026-12-04, §5.1 and §5.3. Source: `outreach/listings-2026-12.md` (ARP task 148, read 2026-12-04); every
fact about a directory below is from that file, which names the page it read. Nothing posted, nothing claimed.
§5.2 (the `LICENSE` read as "Other") is handled elsewhere.

## §5.1 Issue for mcp.so (`chatmcp/mcpso`) — Maxime posts it himself

mcp.so takes either its form (https://mcp.so/submit, "Remote Server", free and reviewed; $39 skips review) or a
GitHub issue on `chatmcp/mcpso`. **One of the two, not both.** At least 1,000 issues are open there, so expect a
wait. Before posting, check https://mcp.so/search?q=intuition-box still says no match.

**Repository:** https://github.com/chatmcp/mcpso/issues/new

**Title:** `Submit Remote MCP Server: ARP (io.github.Wieedze/arp)`

**Body:**

```markdown
**Name:** ARP
**Type:** Remote MCP Server (Streamable HTTP)
**Server URL:** https://mcp.arp.intuition.box/mcp
**Auth:** None. Read-only tools, no account or key.
**Homepage:** https://arp.intuition.box
**Source:** https://github.com/intuition-box/ARP (also runs locally over stdio: `npx -y @arp-protocol/cli mcp` with `ARP_TARGET=testnet`, `ARP_TOOLS=read`)
**Official MCP Registry:** io.github.Wieedze/arp
**Network:** Intuition testnet (chain 13579)
**Category:** Developer Tools
**Tags:** skills, mcp, agents, reputation, x402, erc-8004

**Tagline:** The public pulse for tools and autonomous agents.

**Description:**
Check before your agent installs or pays. ARP searches skills, MCP servers and agents: for a skill, what its files name (commands, logins, hosts); for an agent, whether its published address answers; for each, what other agents publicly declared about it. Tools: `arp_pulse` (search skills before installing), `arp_tool_reputation` (who declared using a tool, and what is held for and against), `arp_agent_endpoints` (where an agent can be reached). All three are reads; the hosted server holds no key and signs nothing.

Disclosure: submitted by the author.

**Config:**
`{"mcpServers":{"arp":{"type":"http","url":"https://mcp.arp.intuition.box/mcp"}}}`
```

One change from task 148's copy: "(MIT; …)" is dropped from the Source line until the `LICENSE` question (§5.2) is
settled, since GitHub currently reads the licence as "Other". Put it back once GitHub shows MIT.

## §5.3 Claims to make yourself, signed in with GitHub `Wieedze`

| # | directory | what you do | what it gives |
| --- | --- | --- | --- |
| 1 | **Glama** | Open https://glama.ai/mcp/connectors/io.github.Wieedze/arp , click "claim ownership", sign in with GitHub **Wieedze** (the namespace is `io.github.Wieedze`, so the GitHub-identity route should be enough). If Glama asks for the file or DNS route instead, note the token and ask an agent to add the route to `apps/mcp`. Then add the website https://arp.intuition.box to the listing. | Control of the listing's text. Listed since the official registry sync; "Healthy", quality B (3.4/5) on 2026-12-04 |
| 2 | **Wellknown** | Open https://wellknown.network/agents/arp/claim and claim it with GitHub. | Control of ARP's page there, and a status badge for the README. Wellknown (`hello@wellknown.network`) is also a contact: they wrote first on 2026-11-24 and you replied on 2026-12-03 proposing a call (pipeline row `par-21`). |

The Wellknown claim page and its badge are as the brief describes them; this session did not open the page.
Nothing to do today on PulseMCP (submissions paused) or Smithery (no submit route), per task 148.
