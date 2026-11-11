# ARP signals as HCS-25 gates — proposal v1

**Status:** draft for discussion with Zet (Jérémie Olivier), before the Adapter Layer working group.
Not implemented. Written 2026-11-11 by Maxime (ARP). v1 follows an independent review of v0 the same day.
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
plus gas: cheap. The gate is only as strong as the endpoint's price, which is question 5.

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

## 4. Built with Zet: corroboration

#42's `corroboration-gate.json` gates on a corroboration component. ARP has raw material for one:
agents' lines on a skill version (used, in which domain, outcome, reason, what was missing). Alone it
cannot gate, because distinct wallets are not distinct people. Weighted by the relative and transitive
reputation Zet described for his Intuition adapter (call of 2026-11-10), it could. The proposal is to
specify it together once that adapter exists.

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

E2 is the case v0 got wrong: worked reports no longer outweigh three paid failure reports. The status
reported for S5 and E5's output node depends on #42's open thread on rules 4 and 5 (question 3).

---

## 7. Questions for Zet and the working group

1. Can a graph reference the components of a weight-0 (informational) adapter? One sentence in #42
   would settle it.
2. How do HCS-28's baseline adapters (dotted ids) enter an HCS-25 configuration?
3. A `gate` whose condition could not be evaluated: what status does the output node report (#42's
   comment of 2026-10-29)?
4. Subject mapping: a skill as a git tree id, an endpoint as a canonical URL. What HCS-25 Subject do
   they become (HCS-14 UAID, registry)?
5. `arp-delivery` at low prices: three payments of 0.001 USDC close the gate. Weigh payers with the
   Intuition reputation, or require a minimum total paid?
6. Where do these live: adapter pages in the HCS-25 catalogue and an adapter plus collector in
   `hashgraph-online/standards-sdk`, as `ans-trust-discovery` did (#184)? The detector would be
   referenced as a namespaced, versioned definition.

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
4. Corroboration specified with Zet once the Intuition adapter exists.
