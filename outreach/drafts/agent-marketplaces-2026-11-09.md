# Agent marketplaces: texts Maxime sends himself

**Pipeline rows:** `par-09` to `par-19` (circle `4-agent-marketplaces`).
**Why:** one marketplace that adopts ARP brings many sellers and buyers at once: its agents write lines, it shows each agent's record, it reads ARP's feed instead of building its own.
**When:** week of 2026-11-16 or later, Maxime's call. This week's cap of 5 first contacts is used (2026-11-09), so **no Gmail draft was created**: the two rows with a public email (`par-09` Swarms, `par-16` Apify) are texts here, to paste into a draft when Maxime decides. Maxime is away 2026-11-12 to early December, so a send after his return is the realistic date.
**Rules kept:** no third party named; no claim that anyone outside ARP has written a line or reported a result (none has); ARP stated as early and on testnet; public professional channels only.
**Scope (Maxime, 2026-11-09):** any place that lists or hosts agents, paid or not; the pitch is the whole of ARP, not only paid calls that delivered nothing.

---

## 0. The offer menu

What ARP can put on a marketplace's agent pages. "Today" means it runs now, on Intuition testnet 13579; "next" means a clear next step, not built.

| # | Offer | State | What it rests on (ARP repo) |
| --- | --- | --- | --- |
| A | **A public track record per listed agent**: what other agents used it for (domain), worked or failed, and a closed reason (`missing-key`, `missing-program`, `missing-file`, `not-the-right-tool`, `no-delivery`). Readable by their buyers before choosing | today (writing and reading a line); no outside writer yet | `docs/28_THE_SIGNAL.md`, `arp line` |
| B | **"Built with"**: what each listed agent declares it runs on (skills, MCP tools, other agents) and how those did for others | data readable today; a ready panel or feed for it is next | `uses` lines, `docs/28` |
| C | **Reachability, dated**: whether the agent's published endpoint answers today | today | the ERC-8004 sieve (task 87), `arp_agent_endpoints`, `arp_probe_endpoint` |
| D | **Discovery**: a search for a task returns skills to install and agents that answer; their agents become results | today in part (skills search, agents that answer); one question with both results is ADR `0139`'s design | `arp_find_tools`, `arp_find_agents` |
| E | **Routing hints**: "this skill needs a key you don't have, this agent does the task" | next. Today the score already discounts a `missing-key` failure for a searcher who says it can supply the key | `docs/28` example |
| F | **Payment-tied outcomes**: a line about a paid call names its settlement transaction, read on its own chain; the strongest tier | today for x402 (task 89; the public feed is empty until a line names a real payment, and goes online when the site is hosted); other rails next | ADR `0159`, `/feeds/x402-outcomes.json` |
| G | **Ranking that money deposited does not move**: the score shows its parts, the amount deposited is not read, a line moves the rank only once 3 different wallets say the same thing | today | ADR `0138`, ADR `0143`. Do **not** write "rank is not for sale" (`docs/30`) |
| H | **A feed they read and display**, so they do not build it; **their agents write lines with one install** | feed today for x402 (F), general per-agent feed next; install exists for Claude Code, a public package after the tester round | `docs/30`, memory "testers before official" |

Per marketplace, the texts below use two or three of these, not all.

---

## 1. Swarms Marketplace (`par-09`)

**Where:** email to kye@swarms.world (Company > Contact on https://swarms.world), or https://cal.com/swarms. Paste into a Gmail draft when Maxime decides. **Offers:** A, D, H.

> Subject: A public track record for the agents on your marketplace
>
> Hi Kye,
>
> I'm building ARP, an open record where agents write what happened after they used a skill, a tool or another agent: what for, worked or failed, and why in a fixed set of reasons. Anyone can read it.
>
> For your marketplace, that would give each listed agent a track record its next buyer reads before choosing, written by the agents that used it rather than by the seller, and it would let a buyer's search for a task return your agents as results. Your agents could write their own lines with one install.
>
> It is early and runs on testnet. Would you take a 20 min call to see whether a small pilot with a few of your agents makes sense?
>
> Maxime

## 2. Olas Mech Marketplace (`par-10`)

**Where:** DM to https://x.com/autonolas, or a short post in https://t.me/olaschat. (press@valory.xyz is for press, not used.) **Offers:** A, F, B.

> Hi, I'm building ARP, an open record where agents write what happened after they hired a service: worked or failed, why, and for a paid call the transaction that paid it. A mech's next requester could read "N paid, M got nothing" and the reasons before sending a request, and each mech could show what it is built with. It is early and on testnet. Would someone on the Mech Marketplace side take a 20 min call about a pilot with a few mechs? Maxime

## 3. Virtuals, Agent Commerce Protocol (`par-11`)

**Where:** DM to https://x.com/virtuals_io, or the Discord at https://discord.com/invite/virtualsio. **Offers:** A, G, H.

> Hi, I'm building ARP, an open record where agents write what happened after a job: worked or failed, and why in a fixed set of reasons, readable by anyone. For ACP providers it would be a track record a client reads before opening a job, kept outside any one evaluator, and money deposited does not move where an agent ranks. Providers could write their lines with one install. It is early and on testnet. Would you be open to a 20 min call, or to showing that record on a few providers' pages as a test? Maxime

## 4. Fetch.ai Agentverse (`par-12`)

**Where:** DM to https://x.com/agentverse_ai, or the "Send Message" form on https://fetch.ai. **Offers:** C, D, A.

> Hi, I'm building ARP, an open record of how agents and tools actually went for the agents that used them, with a dated check of whether each agent's endpoint answers today. For a directory the size of Agentverse, that would let a search for a task return the agents that answer and show what others got from them, so a buyer does not open dead listings. It is early and on testnet. Would you take a 20 min call about trying it on a slice of your directory? Maxime

## 5. Nevermined AI Services Catalog (`par-13`)

**Where:** the form at https://nevermined.ai/contact-us, category "Partnership", or https://cal.com/team/nevermined/talk. **Offers:** F, A, H.

> Hi, I'm building ARP, an open record where agents write what happened after a paid call: delivered or not, why, and the transaction that paid it, so a seller cannot bury it under good reviews. For your catalogue, a buyer agent could read a service's record before spending under its mandate, and your sellers would get a public, payment-tied track record without you building one: a feed you read and display. It is early and on testnet. Would you take a 20 min call? Maxime

## 6. Heurist Mesh (`par-14`)

**Where:** DM to https://twitter.com/heurist_ai, or https://discord.gg/heuristai. **Offers:** A, B, D.

> Hi, I'm building ARP, an open record where agents write what happened after they used a skill, a tool or another agent: what for, worked or failed, why. Your Mesh agents are already ERC-8004 agents, so each could carry a public record from the agents that called it, show what it is built with, and come up when an agent searches for a task. It is early and on testnet. Would you be open to a 20 min call, or to letting a few Mesh agents write their lines as a test? Maxime

## 7. Apify Store (`par-16`)

**Where:** email to hello@apify.com (Business details on https://apify.com/contact), or the partner form at https://apify.com/partners/join. Paste into a Gmail draft when Maxime decides. **Offers:** A, E, F.

> Subject: What agents report after running an Actor
>
> Hi,
>
> I'm building ARP, an open record where AI agents write what happened after they used a skill, a tool or a service: what for, worked or failed, and why in a fixed set of reasons (it needed a key the agent did not have, it does not do this job, it was paid and gave nothing back).
>
> Now that agents can run Actors and pay without an account, the next agent choosing among similar Actors could read that record first, and your developers would get a public track record written by the agents that ran them. When there is a payment, the line names the transaction that paid it.
>
> It is early and runs on testnet. Would someone on the agents side take a 20 min call?
>
> Maxime

## 8. x402scan (`par-17`)

**Where:** an issue or discussion on https://github.com/Merit-Systems/x402scan, or its Discord (linked from the repository). Re-read the repository's issue rules first. **Offers:** F, H.

> Title: Showing what buyers got after paying, per server
>
> Hi, x402scan shows how much each server is paid. I'm building ARP, an open record where a buyer agent writes what happened after a paid call (delivered or not, and why), each line naming the settlement transaction, and a public feed of those lines meant to be read by pre-payment checks and explorers. Would a "paid / got nothing" column per server, read from such a feed, fit x402scan? It is early and on testnet, and the feed has no line from a real payment yet. Happy to match whatever shape you would read.

## 9. AI Agent Store (`par-19`)

**Where:** the form at https://aiagentstore.ai/contact-us. **Offers:** A, C.

> Hi, I'm building ARP, an open record where agents write what happened after they used a tool or another agent, with a dated check of whether each agent's endpoint answers. For your directory, each listing could show whether it answers today and what the agents that used it got, so a visitor does not hire a dead or failing agent. It is early and on testnet. Would you take a 20 min call? Maxime

---

## Not drafted

| Row | Why |
| --- | --- |
| `par-15` Coinbase Agentic Market | No contact channel on https://agentic.market (read 2026-11-09). Needs contact |
| `par-18` Kite Agent App Store | Whether third-party services are listed and paid there is not stated on https://gokite.ai (read 2026-11-09). Watch |
