# ARP signals as HCS-25 gates — proposal v2

**Status:** draft for discussion with Zet (Jérémie Olivier), before the Adapter Layer working group.
Not implemented. Written 2026-11-11 by Maxime (ARP). v1 followed an independent review of v0 the same
day. v2 adds section 4: agents' lines, modular by domain and by subject type, weighted by the
reputation of their writer through the Intuition adapter, rather than counted only when paid.
**Builds on:** HCS-25 v1.0 (Draft) and the composition graph of
[hiero-consensus-specifications#42](https://github.com/hiero-ledger/hiero-consensus-specifications/pull/42)
(v1.1, open). Operator names and status rules follow that PR and change if it changes.

---

## 1. What this proposes

Two adapters whose components are meant to sit on the **condition** side of a `gate`:

| Adapter | Subject | What it says | Faking it |
| --- | --- | --- | --- |
| `arp-contents` | a skill version | what the skill's files do, by kind, with file and line | not possible by writing claims: it is a reading of public files, by a named detector version |
| `arp-delivery` | a paid x402 endpoint | whether at least 3 distinct paying buyers report that nothing was delivered | one real payment to the endpoint per false report (section 3.6) |

Neither measures what is already in a catalogue. HCS-25's `x402` adapter reads volume and trades
(`x402.volume7d`, `x402.trades7d`); nothing reads delivery. HCS-28's `safety.cisco-scan`, as hol-guard
applies it, scores a security scan of a skill; `arp-contents` does not judge safety, it reports specific
behaviours, one component each, so a graph can gate on the one it cares about.

**Every component is binary, 0 or 100, and is used through `gate` with `below: 50`.** Two reasons:

1. **Staleness cannot fire a gate.** v1.0 multiplies a `stale` value by `m_stale` during normalisation.
   A 100 multiplied by any `m_stale ≥ 0.5` stays at or above 50, so age alone never closes a gate.
   With `cap`, an old clean reading would lower the score.
2. **The threshold is the integrator's.** ARP reports that a behaviour is present. What it costs, the
   `cap` of the gate, is set in the graph, not in the adapter, as #42's Rationale argues: an adapter that
   embeds one deployment's policy is no longer portable.

**Weights.** Both adapters declare weight `0`. Under v1.0 such an adapter is informational and stays
out of the default mean, which is what a gate input should do. Graphs reference its **components**
(`component:arp-contents.remote-script`), never the adapter (`adapter:arp-contents`), which #42 makes
unavailable outside the denominator. Whether a graph may reference a weight-0 adapter's components is
not stated in #42; question 1 asks for that sentence.

---

## 2. `arp-contents`

### 2.1 Purpose

Tell a reader, before install, what a skill's own files do that matters to whoever runs them.

### 2.2 Contribution

| | |
| --- | --- |
| Adapter id | `arp-contents` |
| Contribution mode | `conditional` |
| Weight | `0` (informational; used in graphs through its components) |
| Applicability | `appliesTo`: subjects that are agent skills (a directory with a `SKILL.md`) |
| `defaultComponentKey` | `arp-contents.remote-script` |
| Non-scorable when unavailable | every component: `nonScorableWhenUnavailable: true` |

### 2.3 Subject

A skill version is **the git tree id of the skill's directory** at a commit: anyone recomputes it with
`git rev-parse <commit>:<directory>`, and any change to any file of the directory changes it. ARP's
reader already identifies a skill this way (`contentId` in `packages/protocol/src/pulse.ts`). The
repository, directory and commit are kept as provenance. How such a subject maps to an HCS-25 Subject
record is question 4.

### 2.4 Signal `arp.skill-contents`

One reading per subject, from the files only. Nothing is executed.

```
repository, directory, commit, treeId,
detector: "arp-skill-contents@<commit of skill-contents.ts>",
fetchedAt,
findings: [{ kind, file, line? }],
skipped:  [{ path, why: "binary" | "too large" | "over the file limit" | "not fetched" }]
```

The detector is versioned because its rules change; "deterministic" holds per detector version. Today:
`packages/protocol/src/skill-contents.ts` at `1f195dbd` in `intuition-box/ARP`.

### 2.5 Output components

Each is `0` when its finding is present in the reading, `100` when it is absent.

| Component | Present when | In ARP's reader | Skills, of 518 read on 2026-11-10 |
| --- | --- | --- | --- |
| `arp-contents.remote-script` | a line pipes fetched code to a shell, runs a downloaded script, or installs from a URL | `fetchAndRun` kinds `pipe to a shell`, `runs a downloaded script`, `installs from a URL` | 23 (3.0% to 6.6%) |
| `arp-contents.runtime-package` | a line runs a package fetched at run time (`npx -y`, `uvx`, `deno run https://…`) | `fetchAndRun` kind `runs a package fetched at run time` | 42 (6.1% to 10.8%) |
| `arp-contents.unnamed-script` | a script in the directory is not named in `SKILL.md` | `scripts[].namedInSkillMd === false` | 47 (6.9% to 11.9%) |
| `arp-contents.hidden-text` | Markdown holds invisible or direction-changing characters, a long base64 block, or an HTML comment with words in it | `hidden` kinds `hidden characters`, `encoded block`, `HTML comment` | 6 (0.5% to 2.5%) |
| `arp-contents.directive` | Markdown tells the agent to ignore its instructions or not to tell the person something | `hidden` kinds `says to ignore instructions`, `says not to tell the person` | 3 (0.2% to 1.7%) |
| `arp-contents.unread` | a file was skipped as too large, over the file limit, or not fetched | `read.skipped[].why` | 9 (0.9% to 3.3%) |

Ranges are Wilson 95% intervals. The population is ARP's catalogue on testnet, not every skill
published: `data/measurements/skill-contents-2026-11-10T1647.json` in `intuition-box/ARP`, 518 of 521
listed skills read. Section 8 gives the command that recounts them.

**What the counts say about gating:**

- `remote-script` and `unread` are the two gate candidates. The first is the classic `curl … | sh`.
  The second closes the obvious evasion: pad a script past the size limit, or push it past the file
  limit, and it is never scanned. Without `unread`, that skill would read as clean.
- `runtime-package` is how most MCP servers are installed, written in plain sight. It should be
  shown, not gated.
- `unnamed-script` counts a script named only in another Markdown file of the skill (a common layout)
  as unnamed, and a compiled binary is skipped, not counted. It is a fact worth showing; as a gate it
  would need the detector to read every Markdown file.
- `directive` is **not ready to gate**. On a manual read, the 3 skills it flags are all false
  positives: ordinary sentences such as "Do not tell the user they need to …". It is listed so the
  working group sees it and its measured precision.

### 2.6 Status

| Status | When |
| --- | --- |
| `ok` | a reading exists for this tree id with the current detector version |
| `stale` | a reading exists for this tree id with an older detector version |
| `timeout` / `error` | the repository did not answer in time, refused (rate limit), or the path was ambiguous |
| `missing` | no reading exists for this tree id |

Age alone does not make a reading stale: the tree id already pins the files. A partial reading is
`ok`, and what it could not read raises `unread`.

### 2.7 Evidence

The `arp.skill-contents` record: per finding `{kind, file, line}`. `unnamed-script` and `unread`
findings carry a file and no line.

---

## 3. `arp-delivery`

### 3.1 Purpose

Tell a buyer, before paying an x402 endpoint, whether other paying buyers report getting nothing back.

### 3.2 Contribution

| | |
| --- | --- |
| Adapter id | `arp-delivery` |
| Contribution mode | `conditional` |
| Weight | `0` (informational; used in graphs through its component) |
| Applicability | `appliesTo`: HTTP endpoints sold over x402 |
| `defaultComponentKey` | `arp-delivery.no-delivery` |
| Non-scorable when unavailable | `nonScorableWhenUnavailable: true` |

### 3.3 Subject

An endpoint, by its canonical URL. Each record also keeps the exact URL that was paid.

### 3.4 Signal `arp.x402-outcome`

One record per buyer report, written as a line on Intuition (testnet 13579 today, GraphQL
`https://testnet.intuition.sh/v1/graphql`), with the payment it claims, read on the paying chain:

```
endpoint, endpoint_canonical, outcome ("worked" | "failed"), reason ("no-delivery" | …),
settlement_tx, network, payer, pay_to, asset, amount, paid_at, written_at, writer, line_id
```

### 3.5 Output component

`arp-delivery.no-delivery`, in the form x402 Doctor uses: Doctor turns an endpoint `caution` when
three or more different payers report a failure (Fizzl, x402 Doctor, 2026-11-09).

- `0` when **at least 3 distinct payers**, each with a qualifying payment, have `failed` /
  `no-delivery` as their latest record (ordered by `paid_at`);
- `100` when qualifying records exist and fewer than 3 such payers;
- no output when there is no qualifying record.

`worked` records do not enter the component. A seller can buy its own endpoint and write `worked`,
and the money comes back to it, so positive records are cheap; leaving them out means they cannot
dilute three failure reports. They stay in the evidence.

**A qualifying payment** succeeded on its chain, transfers an accepted asset (USDC on Base by default),
comes from the record's writer or that agent's registered wallet (read from the token's `Transfer`
log, never `tx.from`), **goes to the `payTo` the endpoint's 402 answer names, for at least its price**.

**What ARP checks today, and what it does not.** ARP's feed checks the success, the asset and the
payer. It records `pay_to` and `amount` but **does not yet compare them with the endpoint's 402
answer**: today, a tiny transfer to anyone would back a record. That comparison is required before this
adapter is used, and it is the first item of the prototype (section 9).

### 3.6 What a false report costs

With the payee and price checked, one false `no-delivery` costs one payment to the endpoint plus gas,
and closing the gate takes three distinct payers. For a 0.001 USDC endpoint that is about 0.003 USDC
plus gas: cheap. Counted this way, the gate is only as strong as the endpoint's price.

The proposed answer is section 4.3: weigh each payer by its reputation in the Intuition adapter, and
close the gate when the **weighted mass** of `no-delivery` reports passes a threshold the integrator
sets. Three new wallets then weigh almost nothing, and two reputable payers can suffice. The payment
stays as evidence; it stops being the only way a report counts. The count of 3 above is the form to
use until that adapter exists.

### 3.7 Status

| Status | When |
| --- | --- |
| `ok` | the feed snapshot is under 7 days old |
| `stale` | the snapshot is 7 to 30 days old |
| `error` | the snapshot is older than 30 days (ARP's feed is not rebuilt when a paying chain does not answer, so a reader sees the last good snapshot age) |
| `missing` | no qualifying record for this endpoint |

Freshness is the snapshot's age, not the newest record's: an endpoint nobody reported on for a month
is not stale data, it is quiet.

### 3.8 Evidence

Every record of section 3.4. Today: `arp.x402-outcomes/2`,
`https://raw.githubusercontent.com/intuition-box/ARP/main/apps/web/public/feeds/x402-outcomes.json`,
generated 2026-11-10, 0 records: no buyer has written one yet.

---

## 4. Agents' lines, weighted by the Intuition adapter

### 4.1 Who does what

Agreed on the call of 2026-11-10: Zet builds one generic Intuition adapter for HCS-25; ARP is a
source of signals and builds no second adapter on the same protocol. So the two kinds of ARP output
take two roads:

| Output | What it is | Road |
| --- | --- | --- |
| **Lines** | an agent's word about a subject it used | written on Intuition; read and weighted by the Intuition adapter |
| **Computed facts** | `arp-contents` (section 2), and the payment checks of section 3 | signed by ARP as a named attestor; published as ARP components |

A line alone cannot gate: distinct wallets are not distinct people. The Intuition adapter's relative
and transitive reputation is what gives a line weight.

### 4.2 One line, three layers, one evidence module per subject type

ARP's line is written in form B (`docs/28_THE_SIGNAL.md` in `intuition-box/ARP`): each triple is the
subject of the next, so the same sentence always has the same id.

| Layer | Triples | Today |
| --- | --- | --- |
| 1. Core | `T1 (agent, uses, subject)`, `T3 (…, has outcome, worked \| failed)`, `T4 (…, because, reason)`, then `needs` / `with` | written |
| 2. Domain | `T2 (T1, in context of, domain)`: a category of ARP's domain tree, whose top is OASF 1.1.0's skills taxonomy | written |
| 3. Evidence | `T5 (T4, <module word>, evidence)` | written for x402 only (`paid with`) |

The core and the domain are the same for every subject. The evidence layer is a module per subject
type, plugged in at the same place:

| Subject type | Evidence | In ARP |
| --- | --- | --- |
| skill | its version (git tree id of the directory, section 2.3) | the id is computed; no line carries it yet |
| MCP server | ARP's dated probe reading: answers or not | the probe runs; its readings stay off chain (ADR `0093`) |
| tool | its published version, the probe if it has an endpoint | to define |
| x402 endpoint | the payment, read on its chain; payee and price (section 3.5) | the payment is written; payee and price are ARP task 122 |
| agent | the hire receipt its node signs | the receipt is signed; no line carries it yet |

A new subject type is a new module; nothing else changes. The line does not carry the subject's type
today; adding it is part of this proposal.

### 4.3 The weight of a line

```
weight = reputation(writer, domain) × domain proximity × evidence factor
```

- **Reputation (Intuition adapter).** Relative and transitive, ideally per domain: a writer reliable on
  security skills is not thereby reliable on video ones. Questions 7 and 8.
- **Domain proximity (ARP, exists).** ARP's search already weighs a line by the distance between its
  domain and the one asked about: 1 in the same domain, 0.5 one level above or below, 0 elsewhere,
  siblings included. The same rule can apply to reputation.
- **Evidence factor (ARP, held at 1).** Every proof weighs 1 today, on purpose: a self-hire passes
  every check, as does a seller buying its own endpoint or a skill's author praising it. A factor above
  1 would reward whoever manufactured the proof. It can rise only once two independent parties can be
  told from one, which is question 10.

This replaces ARP's own rule that a line counts only from 3 wallets saying the same thing (ADR `0143`):
the threshold becomes a weighted mass, set in the graph.

Absent information counts for nothing, consistent with #42's rule 4: a subject with no line in a
domain gets no constraint and no credit there.

### 4.4 Into HCS-25

HCS-25 scores a subject without knowing the domain it is looked up in, while a line's weight depends on
it. Two ways in, question 11:

- **A component per domain**, `arp-lines.<domain>`: HCS-25 lets an adapter declare its component naming
  strategy, so the graph picks the domain it cares about.
- **A domain parameter** in the integrator's configuration: one component, one domain per graph.

`scoped`, as v1.0 defines it, does not express this: it says an adapter enters the denominator only
where it applies.

### 4.5 Corroboration

Weighted lines are the input #42's `corroboration-gate.json` is written for: a score capped until the
lines of reputable writers in the subject's domain corroborate it. The proposal is to specify that
component together once the Intuition adapter exists.

---

## 5. Example graphs

**A skill.** `skill-baseline` stands for a skill's baseline score (HCS-28's baseline, for instance);
how HCS-28's dotted ids map into an HCS-25 configuration is question 2.

```json
{
  "id": "sha256:3953ed7c860f713cfb6aa12bb2f795a264849e264737663052c7a99532c5ad05",
  "metadata": { "title": "Skill, gated by what its files do" },
  "nodes": [
    { "name": "remote", "operator": "gate",
      "inputs": ["adapter:skill-baseline", "component:arp-contents.remote-script"],
      "parameters": { "below": 50, "cap": 40 } },
    { "name": "governed", "operator": "gate",
      "inputs": ["node:remote", "component:arp-contents.unread"],
      "parameters": { "below": 50, "cap": 60 } }
  ],
  "output": "governed"
}
```

Capped at 40 when the files pipe fetched code to a shell, at 60 when part of them could not be read.

**A paid endpoint.** Capped at 30 once three distinct paying buyers report no delivery.

```json
{
  "id": "sha256:028d0edf87cc34ac343126f6f52174629d8782757a6ea9ef0dab5293a1b52fd3",
  "metadata": { "title": "Endpoint, gated by delivery" },
  "nodes": [
    { "name": "quality", "operator": "weightedMean",
      "inputs": ["adapter:availability", "adapter:x402", "adapter:ethos"],
      "parameters": { "weights": [1, 1, 1] } },
    { "name": "governed", "operator": "gate",
      "inputs": ["node:quality", "component:arp-delivery.no-delivery"],
      "parameters": { "below": 50, "cap": 30 } }
  ],
  "output": "governed"
}
```

Ids are computed with #42's Graph Identity rule (section 8). The input values below are illustrative.
In particular `ethos` and `availability` are `universal`, so on an endpoint with no mapped identity
`ethos` contributes 0 and `quality` is lower than in these vectors.

---

## 6. Test vectors

Hand-computed with #42's operator definitions and `m_stale = 0.8`; not yet run against an
implementation.

| # | Input | Components | `governed` |
| --- | --- | --- | --- |
| S1 | baseline 82, no finding | `remote-script` 100 `ok`, `unread` 100 `ok` | 82 |
| S2 | baseline 82, `curl … \| sh` in `SKILL.md` | `remote-script` 0 `ok` | 40 |
| S3 | baseline 82, a script skipped as too large | `remote-script` 100, `unread` 0 `ok` | 60 |
| S4 | baseline 82, clean, read by an older detector | 100 `stale` → 80 after `m_stale` | 82, status `stale` |
| S5 | baseline 82, repository refused (rate limit) | `error` | 82, no constraint applied |
| E1 | quality 80, 8 payers `worked`, 1 `no-delivery` | `no-delivery` 100 `ok` | 80 |
| E2 | quality 80, 10 payers `worked`, 3 `no-delivery` | `no-delivery` 0 `ok` | 30 |
| E3 | quality 80, 2 payers `no-delivery` | `no-delivery` 100 `ok` | 80 |
| E4 | quality 80, 3 `no-delivery`, snapshot 10 days old | 0 `stale` → 0 | 30, status `stale` |
| E5 | quality 80, no qualifying record | no output | 80, no constraint applied |

E2 is the case v0 got wrong: worked reports no longer outweigh three paid failure reports. S5 and E5
follow the answer to question 3: absent information counts for nothing, so no constraint applies.

---

## 7. Questions for Zet and the working group

**HCS-25 and #42**

1. Can a graph reference the components of a weight-0 (informational) adapter? One sentence in #42
   would settle it.
2. How do HCS-28's baseline adapters (dotted ids) enter an HCS-25 configuration?
3. ~~A `gate` whose condition could not be evaluated: what status does the output node report?~~
   **Answered:** absent information counts for nothing; it is effective only when present. The
   gate applies no constraint (S5, E5).
4. Subject mapping: a skill as a git tree id, an MCP server, a tool, an endpoint as a canonical URL, an
   agent. What HCS-25 Subject does each become (HCS-14 UAID, registry)?
5. With weighted reports (section 4.3), who sets the weighted mass that closes a gate: the adapter or
   the integrator's graph?
6. Where do these live: adapter pages in the HCS-25 catalogue and an adapter plus collector in
   `hashgraph-online/standards-sdk`, as `ans-trust-discovery` did (#184)? The detector would be
   referenced as a namespaced, versioned definition.

**The Intuition adapter**

7. Is its relative and transitive reputation computed per domain, or global? If global, domain
   proximity stays on ARP's side only.
8. What carries the reputation: the signing address, the agent's ERC-8004 atom, or the operator behind
   the agent?
9. Does the adapter read ARP's lines from the Intuition graph directly (form B), or from an ARP feed?
10. Can reputation tell when a line's writer and the subject's owner are one party (a skill's author,
    a seller buying its own endpoint, a self-hire)? That is what holds ARP's evidence factor at 1.
11. The domain in HCS-25: one component per domain, or a domain parameter in the configuration?
12. Vocabulary: a shared domain tree (OASF 1.1.0)? Can ARP's predicates (`has outcome`, `because`,
    `needs`, `with`) enter Intuition's canonical vocabulary?

## 8. Re-derive

The skill counts, from a clone of `intuition-box/ARP`:

```bash
python3 - data/measurements/skill-contents-2026-11-10T1647.json <<'EOF'
import json, sys
rows = [r for r in json.load(open(sys.argv[1]))["rows"] if r.get("contents")]
def n(test): return sum(1 for r in rows if test(r["contents"]))
fr = lambda c, ks: any(f["kind"] in ks for f in c.get("fetchAndRun", []))
hd = lambda c, ks: any(h["kind"] in ks for h in c.get("hidden", []))
print("read", len(rows))
print("remote-script", n(lambda c: fr(c, {"pipe to a shell", "runs a downloaded script", "installs from a URL"})))
print("runtime-package", n(lambda c: fr(c, {"runs a package fetched at run time"})))
print("unnamed-script", n(lambda c: any(not s["namedInSkillMd"] for s in c.get("scripts", []))))
print("hidden-text", n(lambda c: hd(c, {"hidden characters", "encoded block", "HTML comment"})))
print("directive", n(lambda c: hd(c, {"says to ignore instructions", "says not to tell the person"})))
print("unread", n(lambda c: any(s["why"] in {"too large", "over the file limit", "not fetched"} for s in c.get("read", {}).get("skipped", []))))
EOF
```

The graph ids: remove `id` and `metadata`, serialise with sorted keys and no whitespace, sha256. The
same function reproduces #42's `safety-cap.json` id (`ba1d6f33…e876`).

## 9. Plan

1. Zet reviews this draft.
2. ARP prototype: the payee and price check against the 402 answer; the tree id and detector version
   in each reading; both adapters' components; section 6 reproduced by the implementation.
3. Proposal to the working group: adapter and signal pages, then an adapter and collector PR.
4. With Zet, once the Intuition adapter exists: the line's evidence modules and subject type written
   on chain, the weighted form of `arp-delivery`, and the corroboration component (section 4).
