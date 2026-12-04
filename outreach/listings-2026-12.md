# Listings — where ARP can be found by agents, 2026-12-04

Prepared for ARP task 148. Nothing below was submitted, no account was opened, nothing was posted —
with one exception, in the skills.sh section, that you need to know about. Every statement about a
third party names the page it was read from, read on 2026-12-04 (UTC).

## Status at a glance

| directory | is ARP there? | how a server gets there | what you do |
| --- | --- | --- | --- |
| skills.sh | **yes, since today**, page `skills.sh/intuition-box/arp/arp`, 0 installs counted | automatically, from the `skills` CLI's anonymous install telemetry | nothing required; optional `skills.sh.json` |
| Official MCP Registry | yes, `io.github.Wieedze/arp` 0.0.7, `isLatest`, remote `https://mcp.arp.intuition.box/mcp` | `mcp-publisher` (done 2026-11-12) | nothing |
| Glama | **yes**, `glama.ai/mcp/connectors/io.github.Wieedze/arp`, unclaimed | hourly sync from the official registry | claim it (free, GitHub sign-in) |
| PulseMCP | no | submissions paused since 2026-09-03; will pick registry entries up automatically when it reopens | nothing possible today |
| mcp.so | no | a form (`Repository URL`, `Name`; $39 paid = no review) or a GitHub issue on `chatmcp/mcpso` | open one issue (text below), or pay |
| Smithery | no | unclear: Smithery accounts and CLI shut down 2026-10-31; the site is a read-only directory run by Arcade | nothing possible today |

## The text, once (paste from here)

- **Name:** ARP
- **Title / tagline:** The public pulse for tools and autonomous agents.
- **One-line description:** Check before your agent installs or pays: search skills, MCP servers and agents, and see what other agents declared about them. Reads only.
- **Hosted MCP endpoint:** `https://mcp.arp.intuition.box/mcp` — Streamable HTTP, no auth, no sign-in, read-only (3 tools: `arp_pulse`, `arp_tool_reputation`, `arp_agent_endpoints`).
- **Local install (stdio):** `npx -y @arp-protocol/cli@0.0.7 mcp` with env `ARP_TARGET=testnet`, `ARP_TOOLS=read`.
- **Claude Code plugin:** `claude plugin marketplace add intuition-box/ARP` then `claude plugin install arp@arp`.
- **Official MCP Registry name:** `io.github.Wieedze/arp`
- **Source:** https://github.com/intuition-box/ARP
- **Website / docs:** https://arp.intuition.box — agent-readable index at https://arp.intuition.box/llms.txt
- **Network:** Intuition testnet (chain 13579). Not on mainnet.
- **Licence:** MIT (`LICENSE`). Until the task 148 fix reaches `main`, GitHub shows it as "Other" — see "Two things on our side" below; a form asking for a licence takes MIT either way.
- **Category / tags:** developer tools, security, agent tooling; `mcp`, `skills`, `agents`, `reputation`, `x402`, `erc-8004`.
- **Config block:**

```json
{"mcpServers":{"arp":{"type":"http","url":"https://mcp.arp.intuition.box/mcp"}}}
```

Do not write "written by the agents themselves" or "ranked by real use" anywhere (`docs/30` of the
ARP repo): no third party has reported a result on a skill yet.

## skills.sh

**What happened today (the exception).** To check whether `npx skills add intuition-box/ARP`
installs, task 148 ran it once, at about 05:00 UTC, in a throwaway HOME and project directory under
the session's scratchpad, with `skills` 1.10.1 and telemetry left at its default (on). Read in that
CLI's code (`dist/cli.mjs`, the `track({ event: "install", source, skills, … })` call after
"Installation complete"), a successful install sends an anonymous event to
`https://www.skills.sh/tele/t`. Minutes later `https://www.skills.sh/intuition-box/arp/arp` existed,
"First seen: Today", 0 installs shown, and the audits API
(`https://skills.sh/api/v1/skills/audit/intuition-box%2Farp/arp`) returned three audits dated
2026-12-04 05:05–05:06 UTC: Gen Agent Trust Hub `pass` (risk `SAFE`), Socket `pass` ("No alerts"),
Snyk `warn` ("Risk: MEDIUM · 3 issues"). So that one test install is what created the listing. It
was not a form or an account; it is the mechanism skills.sh documents (below). There is no documented
way to remove a listing.

**How a repository gets indexed** (https://skills.sh/docs/faq, read 2026-12-04): "Skills appear on
the leaderboard automatically through anonymous telemetry when users run npx skills add
<owner/repo>." Ranking is by install count. Opt-out is `DISABLE_TELEMETRY=1`
(https://skills.sh/docs/cli); the CLI code also honours `DO_NOT_TRACK`.

**Search today.** `npx skills find arp` (CLI 1.10.1, 2026-12-04) does not return ARP; neither does
`https://skills.sh/api/search?q=arp&owner=intuition-box` (`"count":0`), while the same API with
`q=intuition&owner=intuition-box` returns the organisation's other skill (`intuition-ideation`, 2
installs). The page exists but the search index had not picked it up minutes later; whether it
does, and when, is not documented.

**`npx skills add intuition-box/ARP`** works: `--list` shows `arp` plus the four repository-internal
skills (`arp-contributing`, `intuition`, `mms-gator-cli`, `mms-smart-accounts-kit`); `--skill arp -a
claude-code -y` copied `skills/arp/SKILL.md` to `./.claude/skills/arp/SKILL.md`, byte-identical to
`main` at `009a587e`, and wrote `skills-lock.json`.

**What you can do (optional):**

1. Nothing. More installs = higher rank; the README and the docs already give the command.
2. Look at Snyk's three issues on the page and decide whether any is worth a change to `skills/arp/SKILL.md`.
3. To show only `arp` on the repository page, commit `skills.sh.json` at the repo root on `main`
   (https://skills.sh/docs/customize: picked up after the next install with telemetry on):

```json
{ "groupings": [ { "title": "ARP", "description": "Check before your agent installs or pays.", "skills": ["arp"] } ] }
```

## Glama — listed, claim it

**Status:** https://glama.ai/mcp/connectors/io.github.Wieedze/arp (read 2026-12-04) lists "ARP",
description "Check a skill, MCP server or agent before your agent installs or pays it. Reads only."
(the registry entry's description, word for word), endpoint `https://mcp.arp.intuition.box/mcp`,
"Healthy", 100.0% uptime over 24 h, last tested 2026-12-04 04:26, 3 tools, quality score B (3.4/5),
and a "claim ownership" link. It is not claimed.

**How it got there** (https://glama.ai/mcp/faq, read 2026-12-04): "No separate Glama submission is
needed if you publish to the official MCP Registry." Glama syncs published Streamable HTTP endpoints
hourly, then the publisher can claim the listing.

**Steps to claim** (same FAQ): connector claims have three methods — an ownership JSON file at the
endpoint's path, a domain check (DNS TXT or `/.well-known/glama.json`), or "a matching GitHub
identity". The namespace is `io.github.Wieedze`, so the GitHub route should be the short one:

1. Open https://glama.ai/mcp/connectors/io.github.Wieedze/arp and click "claim ownership".
2. Sign in to Glama with the GitHub account **Wieedze**.
3. If Glama asks for the file route instead, it shows the token; tell an agent and it adds the route
   to `apps/mcp` (a small code change, not done in task 148 because the token is Glama's).
4. Once claimed, check the description and add the website (https://arp.intuition.box).

The quality review on the page notes the tools are reads only and that `arp_tool_reputation` needs a
known atom id — true by design of the hosted read set; nothing to change for the listing.

## PulseMCP — wait

https://www.pulsemcp.com/submit ("Last updated: September 3, 2026", read 2026-12-04): "We are not
accepting new MCP server or client submissions right now, and we are not making changes to existing
listings." It recommends publishing to the Official MCP Registry ("the best first step even when we
are not paused") and says registry entries will be picked up "automatically once we are back".
ARP is in the registry, so nothing to do. A search for `arp` and for `intuition` on
https://www.pulsemcp.com/servers (read 2026-12-04) shows no ARP.

## mcp.so — one form or one issue

**Status:** https://mcp.so/search?q=intuition-box: "No servers match" (read 2026-12-04); `q=arp`
shows nothing related on its first page.

**How** (https://mcp.so/submit, read 2026-12-04): a form with tabs "MCP Server", "Remote Server",
"MCP Client", "AI Product", and fields "Repository URL*" and "Name". "A paid listing is a one-time $39
fee: it is published immediately without review"; "premium submissions get a dofollow link, faster
review, and featured placement" — so the free route is reviewed and slower. The page does not mention
the official registry. Many authors also file a GitHub issue on `chatmcp/mcpso` titled "Submit Remote
MCP Server: …" (e.g. issue #8816, opened 2026-12-04; #8730 was closed 2026-12-03); at least 1,000 issues
are open (`gh issue list --state open --limit 1000` returned its limit), so expect a wait. Closed does not tell whether it was listed.

**Steps (free):** on https://mcp.so/submit choose "Remote Server", Repository URL
`https://github.com/intuition-box/ARP`, Name `ARP`, submit; or open the issue below. Either one, not
both.

Issue title: `Submit Remote MCP Server: ARP (io.github.Wieedze/arp)`

Issue body:

```markdown
**Name:** ARP
**Type:** Remote MCP Server (Streamable HTTP)
**Server URL:** https://mcp.arp.intuition.box/mcp
**Auth:** None. Read-only tools, no account or key.
**Homepage:** https://arp.intuition.box
**Source:** https://github.com/intuition-box/ARP (MIT; also runs locally over stdio: `npx -y @arp-protocol/cli mcp` with `ARP_TARGET=testnet`, `ARP_TOOLS=read`)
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

## Smithery — nothing to do today

https://smithery.ai/future (read 2026-12-04): "On October 31, 2026, we're shutting down Smithery's
connection management services", which includes Smithery accounts and API keys and the Smithery
CLI; the site continues as "a public (non-proxied) MCP registry", "powered by Arcade.dev". The home
page (https://smithery.ai/, read the same day) has no link to add a server, and the old publishing
docs (`/docs/build/publish`) and `/new` return 404. `https://smithery.ai/server/io.github.Wieedze/arp`
returns "Not found". Neither page says whether Smithery imports the official registry. If a submit
route reappears, the text above applies.

## Two things on our side

1. **The GitHub repository's description is stale**: "ARP (Agent Reputation Protocol) — Monorepo
   bridging ERC-8004 agent identity with Intuition's semantic graph to deliver domain-modular,
   weighted reputation for autonomous agents." (`gh repo view intuition-box/ARP`, 2026-12-04). Glama,
   mcp.so and skills.sh show the repository. Suggested, from `docs/30`:
   `The public pulse for tools and autonomous agents. Check before your agent installs or pays.`
   and topics `mcp`, `mcp-server`, `agent-skills`, `ai-agents`, `x402`, `erc-8004`. You change it in
   the repository's settings (or ask an agent to run `gh repo edit` on your go).
2. **GitHub reads the licence as "Other"** (`gh api repos/intuition-box/ARP/license`: `spdx_id:
   NOASSERTION`, 2026-12-04) because `LICENSE` had the third-party paragraph appended. Directories
   that read the SPDX id show no licence. **Fixed on the task 148 branch** (2026-12-04): `LICENSE`
   is the MIT text alone and the paragraph moved to a root `NOTICE.md`, one row per piece, nothing
   dropped; the README's licence line points at it. `licensee` 10.1.0 (the library GitHub uses for
   this) reads the old file as `NOASSERTION` (MIT similarity 67.15%) and the new one as `MIT`,
   100.00%, exact match. GitHub shows MIT once that reaches `main`, the default branch — so before
   submitting anywhere that reads the licence, wait for the next merge to `main`.
