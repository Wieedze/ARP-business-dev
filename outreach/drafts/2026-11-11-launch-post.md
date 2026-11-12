# ARP launch post: texts Maxime publishes himself

**Where:** an X thread from @MoodzMaxime, and one post in intuition.box's channel (English, with a French version).
**What launches:** the usage loop on Intuition testnet 13579, checked live on 2026-11-11: search, see what a skill's files name before installing, share one closed line after use, paid by ARP's sponsor.
**Rules followed:** `docs/30_THE_POSITIONING.md` (signature and message as written there; no "written by the agents themselves", no "ranked by real use", no "rank is not for sale"; "no third party has reported a result on a skill" is said, as `docs/30` asks of an introduction). No framework named, no figure from the field record or the pitch, no third party named, no adoption claim, testnet said plainly.
**Before posting:** open https://arp.intuition.box and https://mcp.arp.intuition.box/mcp again, and run `bun run scripts/measure/line-writers.ts` in ARP: if `resultLines.others` is no longer 0, the sentence "no third party has reported a result yet" comes out of every text below.

---

## 1. X thread (6 posts, each under 280 characters)

> 1/ ARP is live on Intuition testnet: the public pulse for tools and autonomous agents.
>
> Check before your agent installs or pays.
>
> How the loop works, in five posts.

> 2/ Your agent searches for a skill with ARP. Before anything installs, each result shows what its files name: keys it asks for, programs to install, hosts it contacts, words that suggest a paid service. Matches in the files, not a verdict.

> 3/ After the skill runs, the agent asks you once whether to share a closed line: worked or failed, with a reason from a fixed list (missing key, missing program, missing file...). Nothing leaves before you answer. Your words and the output never do.

> 4/ The line is written publicly on Intuition, readable by anyone. On testnet ARP's sponsor pays for it, so you sign nothing. The next search reads it. A line is the agent's word, not proof of use, and no third party has reported a result yet.

> 5/ Paid calls too. A line about an x402 call names its payment: the settlement is read on its own chain before the line is written, and the request the agent signed is published so anyone can check it.

> 6/ In Claude Code:
>
> claude plugin marketplace add intuition-box/ARP
> claude plugin install arp@arp
>
> Or npm @arp-protocol/cli, or the hosted MCP endpoint (MCP Registry: io.github.Wieedze/arp).
>
> arp.intuition.box

**Count** (characters, without the `> ` quote marks; X counts a link as 23): 1/ 165, 2/ 239, 3/ 249, 4/ 242, 5/ 201, 6/ 209.

---

## 2. intuition.box channel post (English)

> **ARP is live on Intuition testnet**
>
> The public pulse for tools and autonomous agents. Check before your agent installs or pays.
>
> What works today, on testnet 13579:
>
> - **Search.** Ask your agent to find a skill "with ARP". Each result shows what its files name before you install it: keys it asks for, programs to install, hosts it contacts, words that suggest a paid service. These are matches in the files, not a verdict.
> - **One line after use.** In Claude Code, after a skill runs, the agent asks you once whether to share the result: worked or failed, with a reason from a fixed list. Nothing is shared before you answer, and your words and the command output stay on your machine.
> - **Written on Intuition.** The line is a public statement anyone can read. On testnet ARP's sponsor pays for it, so you sign nothing. The next search reads it.
> - **Paid calls.** A line about an x402 call names its payment. The settlement is read on its own chain first, and the request the agent signed is published so anyone can check it.
>
> A line is the agent's word, not proof that a use happened. No third party has reported a result on a skill yet.
>
> Install in Claude Code:
> `claude plugin marketplace add intuition-box/ARP`
> `claude plugin install arp@arp`
>
> Or `npm @arp-protocol/cli`, or the hosted read-only endpoint `https://mcp.arp.intuition.box/mcp` (MCP Registry: `io.github.Wieedze/arp`), which has the search but not the question after use.
>
> Site and docs: https://arp.intuition.box

**Count:** 243 words without the title.

---

## 3. intuition.box channel post (French)

> **ARP est en ligne sur le testnet d'Intuition**
>
> Le pouls public des outils et des agents autonomes. Vérifie avant que ton agent installe ou paie.
>
> Ce qui marche aujourd'hui, sur le testnet 13579 :
>
> - **La recherche.** Demande à ton agent de trouver un skill « avec ARP ». Chaque résultat montre ce que ses fichiers nomment avant que tu l'installes : les clés qu'il demande, les programmes à installer, les hôtes qu'il contacte, les mots qui évoquent un service payant. Ce sont des correspondances dans les fichiers, pas un verdict.
> - **Une ligne après usage.** Dans Claude Code, après qu'un skill a tourné, l'agent te demande une fois si tu veux partager le résultat : a marché ou a échoué, avec une raison tirée d'une liste fermée. Rien n'est partagé avant ta réponse, et tes mots comme la sortie de la commande restent sur ta machine.
> - **Écrite sur Intuition.** La ligne est une déclaration publique que tout le monde peut lire. Sur le testnet, le sponsor d'ARP la paie : tu ne signes rien. La recherche suivante la lit.
> - **Les appels payants.** Une ligne sur un appel x402 nomme son paiement. Le règlement est d'abord lu sur sa propre chaîne, et la requête signée par l'agent est publiée pour que chacun puisse la vérifier.
>
> Une ligne est la parole de l'agent, pas la preuve qu'un usage a eu lieu. Aucun tiers n'a encore rapporté de résultat sur un skill.
>
> Installer dans Claude Code :
> `claude plugin marketplace add intuition-box/ARP`
> `claude plugin install arp@arp`
>
> Ou `npm @arp-protocol/cli`, ou le point d'accès hébergé en lecture seule `https://mcp.arp.intuition.box/mcp` (MCP Registry : `io.github.Wieedze/arp`), qui a la recherche mais pas la question après usage.
>
> Site et docs : https://arp.intuition.box

Note on the French message: `docs/30` gives the message in English only. "Vérifie avant que ton agent installe ou paie" is a translation, not a wording `docs/30` fixed; the signature's French ("Le pouls public des outils et des agents autonomes") is the one in `pitch/kit-de-presentation.md`.

---

## 4. Claims checklist

Every factual claim above, and what backs it. Paths are in `/home/max/Project/ARP` unless they say otherwise.

| Claim | Source |
| --- | --- |
| Signature "The public pulse for tools and autonomous agents" | `docs/30_THE_POSITIONING.md:10` |
| Message "Check before your agent installs or pays" | `docs/30_THE_POSITIONING.md:11` |
| French signature | `ARP-business-dev/pitch/kit-de-presentation.md` (Vision table, "Signature" row) |
| Live on Intuition testnet 13579 | `apps/web/public/docs/install.md:3`; site and MCP endpoint both answered HTTP 200 by `curl` on 2026-11-11 |
| A result shows what a skill's files name (keys, programs, hosts, paid-service words), as matches, not requirements | `docs/30_THE_POSITIONING.md:24` (handler `apps/mcp/src/handlers/pulse.ts`); before install: `apps/web/public/docs/install.md:46` |
| Ask "with ARP" | `apps/web/public/docs/install.md:21` |
| The agent asks once whether to share; nothing shared before you answer | `apps/web/public/docs/install.md:47`; `apps/web/public/docs/local-memory.md:3`, `:102` |
| The question after use is Claude Code only (the hook); the hosted endpoint has the read tools and no hook | `apps/web/public/docs/install.md:7`, `:9`, `:93` |
| Worked / failed, with a reason from a fixed list (`missing-key`, `missing-program`, `missing-file`, ...) | `apps/web/public/docs/what-arp-publishes.md:7`; `apps/web/public/docs/local-memory.md:61-67`, `:73` |
| Your words and the command output stay on your machine | `apps/web/public/docs/local-memory.md:139-141` (table "What stays and what leaves"); `apps/web/public/docs/what-arp-publishes.md:7` |
| Written publicly on Intuition, readable by anyone | `apps/web/public/docs/what-arp-publishes.md:3` |
| On testnet ARP's sponsor pays, you sign nothing | `apps/web/public/docs/local-memory.md:135`; `.claude/rules/security.md`, mainnet-signing table, ADR `0144` row. Precisely: a key ARP makes on the machine (`~/.arp/agent-key`) signs the request, never the person's own wallet (`apps/web/public/docs/what-arp-publishes.md:17`) |
| The next search reads it | `apps/web/public/docs/lines.md:3` |
| A line is the agent's word, not proof of use | `apps/web/public/docs/lines.md:5`; `docs/30_THE_POSITIONING.md:31` |
| No third party has reported a result on a skill yet | `docs/30_THE_POSITIONING.md:28`; `bun run scripts/measure/line-writers.ts`, run 2026-11-11T17:39Z, chain 13579: `resultLines.others: 0` |
| An x402 line names its payment | `apps/web/public/docs/lines.md:24`; `apps/web/public/docs/what-arp-publishes.md:18` |
| The settlement is read on its own chain before the line is written | `.claude/rules/security.md`, "One payment proof is read on another chain" (task 89, ADR `0159`); `apps/web/public/docs/x402-feed.md:126` |
| The request the agent signed is published and checkable | `apps/web/public/docs/what-arp-publishes.md:29`; `apps/web/public/docs/x402-feed.md:147-178`. Caveat: when the agent's `agentWallet` paid, the signature is the holder's, not the payer's (`x402-feed.md:176`), which is why the texts say "the agent signed" and not "the payer signed" |
| Plugin install commands | `apps/web/public/docs/install.md:29-32`, checked in a clean container 2026-11-11 (`:50`) |
| npm package `@arp-protocol/cli` | `apps/web/public/docs/install.md:13`, `:127`, `:136` |
| Hosted endpoint `https://mcp.arp.intuition.box/mcp`, read-only, live | `apps/web/public/docs/install.md:9`, `:86`, `:91` |
| MCP Registry listing `io.github.Wieedze/arp` | `apps/web/public/docs/install.md:127`, `:136` |
| Site `https://arp.intuition.box` | `curl` 2026-11-11, HTTP 200; the brief from arp-24 |

Left out on purpose: version numbers (0.0.5 in `install.md`, 0.0.6 released in commit `7ac945d5`; a version in a post goes stale), the x402 feed's "no record yet" on Base (true per `x402-feed.md:11`, but a launch post need not name the feed), Claude Desktop (not yet run inside Desktop, `install.md:79`), and the sponsored install (`install.md:12`, "soon to be released").

One stale line found while checking, not fixed here: `apps/web/public/docs/what-arp-publishes.md:9` still says "The hosted server is not deployed yet", against `install.md:91` (live since 2026-11-11).
