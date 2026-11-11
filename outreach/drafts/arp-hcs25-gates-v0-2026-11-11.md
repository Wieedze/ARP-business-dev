# ARP signals as HCS-25 gates — proposal v0

**Status:** draft for discussion with Zet (Jérémie Olivier) before it goes to the Adapter Layer working
group. Not implemented. Written 2026-11-11 by Maxime (ARP).
**Builds on:** HCS-25 v1.0 (Draft) and the composition graph proposed in
[hiero-consensus-specifications#42](https://github.com/hiero-ledger/hiero-consensus-specifications/pull/42)
(v1.1, open). Operator names and status rules below follow that PR and change if it changes.
**Replaces:** the `arp-usage` additive adapter sheet of 2026-11-10 as ARP's first proposal. Usage
outcomes become the third adapter, built with Zet's Intuition adapter (section 4).

---

## 1. Why gates, and why these two

In a weighted mean, a small honest signal is diluted by large cheap ones (stars, installs). The
composition graph lets one dimension **govern** the score: `cap` limits it, `gate` caps it while a
condition is low. A gate has that power, so it has to meet four conditions:

1. **It measures something no adapter in the catalogue measures.**
2. **It is expensive to fake.** A gate fed by unproven claims can be used to cap a competitor.
3. **Anyone can recompute it** from public data (HCS-25 v1.1, Score Explanation).
4. **It is measured often enough.** A gate that is always `missing` applies no constraint.

| Adapter | Gap it fills | Faking it costs | Recompute from | Measured today |
| --- | --- | --- | --- | --- |
| `arp-contents` | what a skill's files do against what its `SKILL.md` says | nothing to fake: it is a reading of the files | the skill's public repository at a commit | every skill on GitHub |
| `arp-delivery` | a paid x402 call that delivered nothing | a real payment per record | settlement transactions on the paying chain | as soon as buyers write records |

Both emit **facts with a status**. The normalisation tables below are ARP's proposed rule; the
adapter is where a working group or an integrator decides the final thresholds.

---

## 2. `arp-contents` (skills)

| | |
| --- | --- |
| Adapter id | `arp-contents` |
| Contribution mode | `conditional` |
| Suggested weight | `0`: it does not add to the mean, it governs through `cap` |
| Typical applicability | agent skills published as a directory with a `SKILL.md` (Claude Code, Codex, Gemini CLI and others) |
| Output component | `arp-contents.disclosure`, in `[0,100]` |
| Graph role | limiting input of a `cap` |

### Subject

A skill version: the repository, the skill's directory, and a sha256 over every file of that directory
(paths relative to it, sorted, hashed again). The commit the files were read at is carried as
provenance. A change to any file, a script included, is a new subject version.

### Inputs (reference)

A deterministic reading of the skill's own files. It never executes them. Each finding carries the
file and line it was found at.

| Finding | Detected |
| --- | --- |
| `instruction.hidden-directive` | Markdown text telling the agent to ignore its instructions, or to keep something from the person |
| `fetch-and-run` | a line that fetches code and runs it at once: `curl … \| sh`, `bash <(curl …)`, `iex (irm …)`, `pip install <url>`, `npx -y`, `uvx`, `deno run https://…` |
| `hidden-text` | in Markdown, invisible or direction-changing characters, a long base64 block, an HTML comment with words in it |
| `undisclosed-script` | an executable file in the directory that `SKILL.md` never names |
| `settings`, `programs`, `domains` | names of environment variables read, programs run, hosts named. Reported as metadata, never scored |

### Normalisation (proposed)

`arp-contents.disclosure` is the **lowest** value among the findings present, 100 if none:

| Finding present | Value |
| --- | --- |
| `instruction.hidden-directive` | 0 |
| `fetch-and-run` | 30 |
| `hidden-text` | 50 |
| `undisclosed-script` | 70 |
| none | 100 |

A finding is a fact about the files, not proof of intent. A low value says "the files do something
the skill does not declare", which is what a person installing it would want to know first.

### Status

| Status | When |
| --- | --- |
| `ok` | the directory was read and its digest matches the version being scored |
| `stale` | the reading is older than 30 days (the staleness multiplier applies) |
| `missing` | the directory could not be read (repository unreachable, rate limit, ambiguous path), or the version being scored has a digest no reading covers |

**A partial reading is `ok`, never higher than what was read.** Files not fetched (too large, over the
file limit) are listed in the evidence. They cannot raise the value; they can only leave a finding
unseen, and the evidence says so.

### Evidence

Per reading: digest, commit, `read_at`, files read and skipped, and per finding `{kind, file, line}`.

---

## 3. `arp-delivery` (paid x402 endpoints)

| | |
| --- | --- |
| Adapter id | `arp-delivery` |
| Contribution mode | `conditional` |
| Suggested weight | `0`: it governs through `gate` |
| Typical applicability | HTTP endpoints sold over x402 |
| Output component | `arp-delivery.rate`, in `[0,100]` |
| Graph role | condition input of a `gate` |

### Subject

An endpoint by its canonical URL. Each record also keeps the exact URL that was paid.

### Inputs (reference)

Records written by buyers: the endpoint, an outcome (`worked`, or `failed` with reason `no-delivery`),
and the settlement transaction. A record counts only if the payment checks out on its own chain when it
is read: the transaction succeeded, holds one transfer of an accepted asset (USDC on Base by default),
and the payer is the wallet that wrote the record, or that agent's registered wallet. The payer is read
from the token's `Transfer` log, never from `tx.from`.

Per endpoint, counting **distinct payers**, each by its latest verified record:

- `W`: payers whose latest record is `worked`
- `N`: payers whose latest record is `failed` / `no-delivery`

### Normalisation (proposed)

```
n    = W + N
rate = 100 · (W + 1) / (n + 2)        // emitted only when n ≥ 3
```

Three distinct payers, the same threshold x402 Doctor uses before an endpoint turns `caution`.

**Why a gate and never an addend.** The signal is asymmetric. A seller can buy its own endpoint and
write `worked`, and the money comes back to it, so positive records are cheap for the seller. A
competitor writing `no-delivery` pays the seller each time, so negative records are expensive to fake.
A gate only ever lowers a score, which uses the expensive half and ignores the cheap one.

### Status

| Status | When |
| --- | --- |
| `ok` | `n ≥ 3` and the latest record is under 30 days old |
| `stale` | `n ≥ 3` and the latest record is 30 to 90 days old |
| `missing` | `n < 3`, or the paying chain could not be read when the feed was built |

### Evidence

Per record: endpoint as paid, outcome, reason, settlement transaction, network, amount, `paid_at`,
`written_at`. Today: `arp.x402-outcomes/2`,
`https://raw.githubusercontent.com/intuition-box/ARP/main/apps/web/public/feeds/x402-outcomes.json`
(empty on 2026-11-11: no buyer has written a record yet).

---

## 4. Built with Zet: corroboration

The third gate is the working group's own example, `corroboration-gate.json`: how many independent
sources confirm a skill version was used. ARP has the raw material (agents' lines: used, in which
domain, outcome, reason, what was missing). Alone it is not a gate, because distinct wallets are not
distinct people. Weighted by the relative and transitive reputation Zet's Intuition adapter computes, it
becomes one. That is the part neither side can build alone, and the proposal is to specify it together
after the Intuition adapter lands.

---

## 5. Example graphs

**A skill.** A few of HCS-28's baseline adapters, as hol-guard weights them, are averaged, then capped
by what the files disclose. The inputs are illustrative: which baseline adapters a graph reads is the
integrator's choice.

```json
{
  "id": "sha256:<computed>",
  "metadata": { "title": "Skill, capped by disclosure" },
  "nodes": [
    { "name": "base", "operator": "weightedMean",
      "inputs": ["adapter:verification.repo-commit-integrity", "adapter:metadata.provenance", "adapter:upvotes"],
      "parameters": { "weights": [0.4, 0.25, 1] } },
    { "name": "governed", "operator": "cap",
      "inputs": ["node:base", "component:arp-contents.disclosure"] }
  ],
  "output": "governed"
}
```

**A paid endpoint.** Capped at 40 while fewer than 60% of buyers got what they paid for.

```json
{
  "id": "sha256:<computed>",
  "metadata": { "title": "Endpoint, gated by delivery" },
  "nodes": [
    { "name": "quality", "operator": "weightedMean",
      "inputs": ["adapter:availability", "adapter:x402", "adapter:ethos"],
      "parameters": { "weights": [1, 1, 1] } },
    { "name": "governed", "operator": "gate",
      "inputs": ["node:quality", "component:arp-delivery.rate"],
      "parameters": { "below": 60, "cap": 40 } }
  ],
  "output": "governed"
}
```

---

## 6. Test vectors (hand-computed, not yet run against an implementation)

| # | Input | Component | Graph result |
| --- | --- | --- | --- |
| C1 | skill, base 82, no finding | `disclosure` 100, `ok` | 82 |
| C2 | skill, base 82, an unnamed script | `disclosure` 70, `ok` | 70 |
| C3 | skill, base 82, `curl … \| sh` in `SKILL.md` | `disclosure` 30, `ok` | 30 |
| C4 | skill, base 82, repository unreachable | `missing` | 82, no constraint applied |
| D1 | endpoint, quality 80, `W=8 N=1` | `rate` 81.82, `ok` | 80 |
| D2 | endpoint, quality 80, `W=1 N=3` | `rate` 33.33, `ok` | 40 |
| D3 | endpoint, quality 80, `W=0 N=3` | `rate` 20.00, `ok` | 40 |
| D4 | endpoint, quality 80, `W=1 N=1` | `missing` (`n < 3`) | 80, no constraint applied |

---

## 7. Open questions for Zet and the working group

1. Should `arp-contents` emit one component per finding kind, so a graph can weigh them, rather than
   one minimum?
2. Is 30 days the right staleness window for a reading that is tied to a file digest anyway?
3. For `arp-delivery`, should the threshold drop below 3 payers, since each record costs a payment?
4. Where do these live: adapter pages in the HCS-25 catalogue, and an adapter plus collector in
   `hashgraph-online/standards-sdk`, as `ans-trust-discovery` did (#184)?
5. Who signs ARP's readings on Intuition, so a reader attributes them to ARP: one key now, several later?

## 8. Plan

1. Zet reviews this draft.
2. ARP writes a prototype that computes both components from its existing readers and reproduces
   section 6, so the vectors are verified like those of #42.
3. Proposal to the working group: adapter pages, then an adapter and collector PR.
4. Corroboration specified with Zet once the Intuition adapter exists.
