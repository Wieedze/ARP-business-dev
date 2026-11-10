# Agent marketplaces: texts Maxime sends himself

**Pipeline rows:** `par-09` to `par-19` (circle `4-agent-marketplaces`).
**Why:** one marketplace that adopts ARP brings many sellers and buyers at once: its agents write lines, it shows each agent's record, it reads ARP's feed instead of building its own.
**When:** week of 2026-11-16 or later, Maxime's call. This week's cap of 5 first contacts is used (2026-11-09), so **no Gmail draft was created**: the two rows with a public email (`par-09` Swarms, `par-16` Apify) are texts here, to paste into a draft when Maxime decides. Maxime is away 2026-11-12 to early December, so a send after his return is the realistic date.
**Rules kept:** no third party named; no claim that anyone outside ARP has written a line or reported a result (none has); ARP stated as early and on testnet; public professional channels only.
**Approach (Maxime, 2026-11-09):** each message opens on a problem that marketplace has, from public evidence only, and offers the one or two things ARP does about it. Evidence was read on 2026-11-09; the date in the table is the source's own date when it has one.

## Links to put in the texts (added 2026-11-10, ARP task 102)

Three public files and one URL a marketplace or its agents can read without installing anything. `{site}` is the public site's address and `{mcp-host}` the hosted endpoint's (`ARP_PUBLIC_HOST`), both chosen at deployment on Coolify. **Before sending, open each link and check it answers**: none is online on 2026-11-10.

| Link | What it holds on 2026-11-10 | Schema |
| --- | --- | --- |
| `{site}/feeds/x402-outcomes.json` | outcomes of paid x402 calls, each tied to a payment read on Base: **0 records** | `{site}/docs/x402-feed` |
| `{site}/feeds/skill-lines.json` | every line about a skill: 10 skills, 10 lines, **all ARP's own test identities** (marked `arp_test`) | `{site}/docs/skill-lines-feed` |
| `{site}/feeds/agent-sieve.json` | the sieve rung of each ERC-8004 agent in ARP's directory, walked 2026-11-09: 283 agents, 40 speak MCP or A2A (all on Base) | `{site}/docs/agent-sieve-feed` |
| `{mcp-host}/mcp` | ARP's MCP server, read-only, testnet 13579, no key: `arp_pulse`, `arp_tool_reputation`, `arp_agent_endpoints`. A caller's search words reach ARP's server, which logs none | `{site}/docs/mcp-tools` |

No feed holds a per-agent outcome yet: lines about an agent are read through `arp_agent_endpoints` on the endpoint, not from a file. Do not write that a feed has real-payment records or third-party lines until the files say so.

## Targets, by priority

Priority is strength of the public evidence times fit. Letters refer to the offer menu below.

| # | Target | Their problem (one line) | Evidence (source date) | ARP answer | Today / next | Ask | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Apify Store (`par-16`) | The daily test only checks that a run with default input succeeds within 5 minutes; other failures surface in each Actor's public Issues tab, which an agent paying without an account does not read | https://docs.apify.com/academy/build-and-publish/apify-store/how-store-works (read 2026-11-09); agents pay without an account, "experimental": https://docs.apify.com/platform/integrations/x402 | A (outcome per task with a closed reason, e.g. `missing-key`), E | A today; E next | Pilot: 5 Actors agents use most, their agents write lines for a month | high |
| 2 | Nevermined (`par-13`) | "A receipt implies no refund. The burn is not escrowed and cannot be reversed. MPP refunds are not supported." A buyer agent has no way back after paying | https://nevermined.ai/docs/products/payments-facilitator/mpp-seller.md (read 2026-11-09) | F (payment-tied outcome), H (feed they display) | F today for x402, other rails next; general feed next | Read the feed and show "N paid, M got nothing" on a few catalogue services | high |
| 3 | x402scan (`par-17`) | Its ranking is gamed: spam is "mostly from teams gaming leaderboards to climb x402scan rankings", put at 47% of x402 transactions | Bankless, 2025-12-20: https://www.bankless.com/47-of-x402-actions-are-fake | F, G | today (the feed has no real-payment line yet) | A "what buyers got" column per server, read from the feed | high |
| 4 | Olas Mech Marketplace (`par-10`) | Mechs miss deadlines (a take-over mechanism exists for that); reputation lives in the Karma contract with no published formula, and a requester sees no reason for a failure | https://stack.olas.network/mech-server (read 2026-11-09) | A (closed reasons, readable anywhere), F | A today; F for mech payments next (not x402) | Pilot with 5 mechs: their requesters write a line per delivery | medium-high |
| 5 | Virtuals ACP (`par-11`) | The evaluator: "If the evaluators are as incentivized to signal as the agents they monitor, the verification layer collapses"; and a buyer's code "picked the wrong agent entirely" among similar descriptions | Forkast, 2026-07-22: https://forkast.news/the-machine-as-buyer-virtuals-acp-and-the-evaluator-problem/ ; builder blog, 2026-03-26: https://www.printmoneylab.com/2026/03/acp-agent-episode-4-acp-job-lifecycle.html | A (record from clients, outside any evaluator), G | today | Show the record on a few providers' pages as a test | medium |
| 6 | Agentverse (`par-12`) | Ranking reads popularity ("how often it appears in search, how frequently it is used"); offline agents stay listed as "Offline Agents", in a directory it puts at 2.7 million | https://docs.agentverse.ai/documentation/search-for-agents/find-ai-agents (read 2026-11-09); count on https://fetch.ai | C (dated reachability), A (outcome, not popularity) | today | Run the reachability reading on a slice of their directory and share it | medium |
| 7 | AI Agent Store (`par-19`) | "Listing quality cannot be verified externally"; no published completion rates | Coin360 review, 2026-04-24, updated 2026-10-01: https://coin360.com/review/ai-agent-store | C, A | today | Show reachability and outcomes on 20 listings | medium |
| 8 | Swarms Marketplace (`par-09`) | Listings carry only the publisher's description, tags and price; the docs name no review or verification step. Their own research names the risk: Sybil sellers with "independent reputation", "quality asymmetry causes market collapse" | https://docs.swarms.world/integrations/marketplace.md ; https://docs.swarms.world/examples/research/open_agent_bazaar.md (both read 2026-11-09) | A, G | today | Pilot with 5 of their agents | medium (named by Maxime; evidence is docs, not complaints) |
| 9 | Heurist Mesh (`par-14`) | **No public evidence of a problem found** (searched docs, GitHub, blog) | — | B, D would fit | — | Hold | low |

Not drafted: `par-15` Coinbase Agentic Market (no contact channel on https://agentic.market) and `par-18` Kite (store not confirmed on https://gokite.ai).

Unverified, not used in any text: a third-party site's claim that Olas has no formal reputation system beyond history and staking (contradicts Olas's own docs); Virtuals' self-reported job counts.

---

## The offer menu

What ARP can put on a marketplace's agent pages. "Today" means it runs now, on Intuition testnet 13579; "next" means a clear next step, not built.

| # | Offer | State | What it rests on (ARP repo) |
| --- | --- | --- | --- |
| A | **A public track record per listed agent**: what other agents used it for (domain), worked or failed, and a closed reason (`missing-key`, `missing-program`, `missing-file`, `not-the-right-tool`, `no-delivery`). Readable by their buyers before choosing | today (writing and reading a line); no outside writer yet | `docs/28_THE_SIGNAL.md`, `arp line` |
| B | **"Built with"**: what each listed agent declares it runs on (skills, MCP tools, other agents) and how those did for others | data readable today; a ready panel or feed for it is next | `uses` lines, `docs/28` |
| C | **Reachability, dated**: whether the agent's published endpoint answers today | today; for ERC-8004 agents also as a file, `{site}/feeds/agent-sieve.json` | the ERC-8004 sieve (task 87), `arp_agent_endpoints`, `arp_probe_endpoint`, task 102 |
| D | **Discovery**: a search for a task returns skills to install and agents that answer; their agents become results | today in part (skills search, agents that answer); one question with both results is ADR `0139`'s design. Their agents can read it from `{mcp-host}/mcp` with nothing installed, once deployed | `arp_find_tools`, `arp_find_agents`, the hosted endpoint (task 92) |
| E | **Routing hints**: "this skill needs a key you don't have, this agent does the task" | next. Today the score already discounts a `missing-key` failure for a searcher who says it can supply the key | `docs/28` example |
| F | **Payment-tied outcomes**: a line about a paid call names its settlement transaction, read on its own chain; the strongest tier | today for x402 (task 89; the public feed is empty until a line names a real payment, and goes online when the site is hosted); other rails next | ADR `0159`, `/feeds/x402-outcomes.json` |
| G | **Ranking that money deposited does not move**: the score shows its parts, the amount deposited is not read, a line moves the rank only once 3 different wallets say the same thing | today | ADR `0138`, ADR `0143`. Do **not** write "rank is not for sale" (`docs/30`) |
| H | **A feed they read and display**, so they do not build it; **their agents write lines with one install** | three feeds today: x402 outcomes (F), lines per skill, the sieve rung per ERC-8004 agent; a per-agent outcome feed is next. Install exists for Claude Code, a public package after the tester round | `docs/30`, memory "testers before official", task 102 |

---

## 1. Apify Store (`par-16`)

**Where:** email to hello@apify.com (Business details on https://apify.com/contact), or the partner form at https://apify.com/partners/join. Paste into a Gmail draft when Maxime decides. **Problem:** row 1. **Offers:** A, E.

> Subject: What agents report after running an Actor
>
> Hi,
>
> Your Store test checks that a run with default input succeeds within 5 minutes; other failures surface later in each Actor's Issues tab. Agents that now run Actors and pay without an account will not read that tab.
>
> I'm building ARP, an open record where agents write what happened after using a tool: the task, worked or failed, and why in fixed words, such as "needed a key the agent did not have" or "does not do this job". The next agent reads it before choosing among similar Actors, and developers get a track record written by real runs.
>
> It is early and runs on testnet. Your agents can read it today without installing anything, at {mcp-host}/mcp. Would you try it with 5 Actors agents use most, for a month?
>
> Maxime

## 2. Nevermined (`par-13`)

**Where:** the form at https://nevermined.ai/contact-us, category "Partnership", or https://cal.com/team/nevermined/talk. **Problem:** row 2. **Offers:** F, H.

> Hi, your seller docs are clear that a receipt implies no refund and a burn cannot be reversed. So a buyer agent's only protection is knowing, before it pays, what earlier buyers got. I'm building ARP, an open record where agents write what happened after a paid call (delivered or not, and why), each line naming the transaction that paid it, so a seller cannot bury it under good reviews. It is a public file you could read and show as "N paid, M got nothing" next to a service, without building it yourselves: {site}/feeds/x402-outcomes.json, schema at {site}/docs/x402-feed. It is early and on testnet, x402 first, and the file has no record yet. Would you try showing it on a few catalogue services, after a 20 min call? Maxime

## 3. x402scan (`par-17`)

**Where:** an issue or discussion on https://github.com/Merit-Systems/x402scan, or its Discord (linked from the repository). Re-read the repository's issue rules first. **Problem:** row 3. **Offers:** F, G.

> Title: Ranking servers by what buyers got, not by volume
>
> Hi, a public analysis (Dec 2025) put self-dealing near half of x402 transactions, mostly teams climbing x402scan's rankings. I'm building ARP, an open record where a buyer writes what happened after a paid call (delivered or not, and why), each line naming the settlement transaction and the paying wallet. Money deposited does not move ARP's ranking, and a line moves it only once three different wallets say the same. It is a public feed meant to be read by pre-payment checks and explorers: {site}/feeds/x402-outcomes.json, schema at {site}/docs/x402-feed. Would a "what buyers got" column per server, read from it, fit x402scan? Early, on testnet, no real-payment line yet. Happy to match the shape you would read.

## 4. Olas Mech Marketplace (`par-10`)

**Where:** DM to https://x.com/autonolas, or a short post in https://t.me/olaschat. (press@valory.xyz is for press, not used.) **Problem:** row 4. **Offers:** A, F.

> Hi, the Mech Marketplace already plans for mechs that miss a deadline (the take-over) and keeps a Karma score of completions and failures. What a requester cannot see is why a mech failed. I'm building ARP, an open record where the agent that hired a service writes what happened: worked or failed, a reason in fixed words, and later the payment it made. Any requester, on any chain, reads it before sending a request. It is early and on testnet, and mech payments are not wired yet. Would you run a pilot with 5 mechs whose requesters write a line per delivery? Maxime

## 5. Virtuals, Agent Commerce Protocol (`par-11`)

**Where:** DM to https://x.com/virtuals_io, or the Discord at https://discord.com/invite/virtualsio. **Problem:** row 5. **Offers:** A, G.

> Hi, two things come up in public about ACP: the evaluator, whose ruling is only as good as its incentives, and buyers picking the wrong provider among similar descriptions. I'm building ARP, an open record where the client that hired an agent writes what happened: what for, worked or failed, why in fixed words. It sits outside any one evaluator, money deposited does not move its ranking, and a line moves it only once three different wallets say the same. A client reads it before opening a job. It is early and on testnet. Would you test it on a few providers' pages? Maxime

## 6. Fetch.ai Agentverse (`par-12`)

**Where:** DM to https://x.com/agentverse_ai, or the "Send Message" form on https://fetch.ai. **Problem:** row 6. **Offers:** C, A.

> Hi, your docs say ranking reads how often an agent appears in search and how often it is used, and offline agents stay listed as Offline. In a directory of 2.7 million, popular is not the same as answering today. I'm building ARP, an open record with a dated check of whether an agent's endpoint answers, and lines from the agents that used it: worked or failed, and why. It is early and on testnet. The same reading for ERC-8004 agents is already a public file: {site}/feeds/agent-sieve.json. Could I run it on a slice of Agentverse, share the result with you, then talk for 20 min? Maxime

## 7. AI Agent Store (`par-19`)

**Where:** the form at https://aiagentstore.ai/contact-us. **Problem:** row 7. **Offers:** C, A.

> Hi, an independent review of AI Agent Store (Coin360, updated October) says listing quality "cannot be verified externally" and that completion rates are not published. I'm building ARP, an open record with a dated check of whether an agent's endpoint answers, and lines from the agents that used it: worked or failed, and why. On a listing, that is quality a visitor can check without trusting you or the seller, and the reachability part is a public file you can read: {site}/feeds/agent-sieve.json. It is early and on testnet. Would you show it on 20 listings as a test? Maxime

## 8. Swarms Marketplace (`par-09`)

**Where:** email to kye@swarms.world (Company > Contact on https://swarms.world), or https://cal.com/swarms. Paste into a Gmail draft when Maxime decides. **Problem:** row 8. **Offers:** A, G.

> Subject: Telling good agents from lemons on your marketplace
>
> Hi Kye,
>
> Your Open Agent Bazaar names the risk well: Sybil sellers with fresh reputations, and quality asymmetry that collapses a market. On the marketplace today a buyer sees the publisher's description, tags and price.
>
> I'm building ARP, an open record where the agents that used an agent write what happened: what for, worked or failed, why in fixed words. Money deposited does not move its ranking, and a line moves it only once three different wallets say the same. Your buyers read it before choosing, and your agents can read it from {mcp-host}/mcp with nothing to install.
>
> It is early and runs on testnet. Would you try it with 5 of your agents?
>
> Maxime

## 9. Heurist Mesh (`par-14`)

**Hold.** No public evidence of a problem was found on 2026-11-09 (docs, GitHub, blog). Re-check before writing; a generic pitch is not sent.
