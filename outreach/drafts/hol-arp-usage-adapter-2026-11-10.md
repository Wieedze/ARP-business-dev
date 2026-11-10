# HOL: an `arp-usage` adapter for skill trust (row `par-02`)

Prepared 2026-11-10. Three parts: the adapter sheet (the thing to send), the GitHub issue Maxime posts on
`hashgraph-online/hol-guard`, and a short direct message. Nothing posted, nothing sent.

**What was read, 2026-11-10.** HOL Guard scores skills with the HCS-28 baseline profile
(`hol-guard/docs/trust/skill-trust-local.md`): twelve adapters on verification, metadata, upvotes, a
Cisco scan and repository health. The reference implementation is `skill-publish/bin/lib/hcs-28.mjs`
(profile `hcs-28/baseline` 0.1). Its MCP draft keeps a "refresh mode reserved for future external MCP
probes" (`hol-guard/docs/trust/mcp-trust-draft.md`). The HCS-28 page on hol.org returned 404 that day,
so the sheet follows the code, not the prose. No adapter in either profile measures use or outcomes.

**Honest state of the data, 2026-11-10.** `skill-lines.json`: 10 skills, 10 lines, 5 writing wallets,
**all 10 lines are ARP's own rehearsals, 0 from outside**. The message says so. It offers the shape
and the pipe, and asks for reach, not for an integration.

---

## Part 1. The adapter sheet

### `arp-usage` (proposed, informative)

| | |
| --- | --- |
| Adapter id | `arp-usage` |
| Profile | an extension of `hcs-28/baseline` |
| Contribution mode | `conditional`: it emits only when enough distinct wallets wrote about the skill |
| Suggested weight | `1`, the same as `upvotes` |
| Output component | `arp-usage.score`, in `[0, 100]` |
| Source | ARP's skill-lines feed, read over HTTPS, no key |
| Refresh | the feed is a dated snapshot (`generated_at`); a daily refresh is enough |

**Purpose.** The baseline answers "is this skill well published and safe to install". `arp-usage`
answers the question it leaves open: "when agents actually used it, did their task finish with it".

### Subject mapping

ARP names a skill by its repository and its name, the same pair HCS-28 reads for provenance:

```
url:      https://github.com/<owner>/<repo>?skill=<skill name>
repo:     <owner>/<repo>
skill:    <skill name>
atom_id:  <Intuition term id, the stable key>
```

A Guard subject with `repoUrl` = `https://github.com/<owner>/<repo>` and a skill named `<name>` maps to
one ARP entry. No UAID is needed.

### Inputs (reference)

From each entry of `skills[]` in the feed:

| Field | Meaning |
| --- | --- |
| `wallets` | distinct wallets that wrote at least one line about the skill |
| `wallets_outside_arp` | the same, without ARP's own rehearsal wallets |
| `by_outcome` | `worked` / `failed` counts |
| `by_reason` | why it failed, in closed words: `missing-key`, `missing-program`, `missing-file`, `not-the-right-tool`, `no-delivery` |
| `by_need` / `by_with` | the program or environment variable name a failure needed or a success added, only when the skill's own SKILL.md names it |
| `lines[]` | each line: writer wallet, agent, `declared_at`, domain, outcome, reasons, `arp_test` |

`worked` means the agent used the skill for what it is for and its task finished with it. It does not
say the result was right.

### Normalisation (a proposal; HOL owns the final rule)

1. Drop lines with `arp_test: true`.
2. Per wallet, keep its latest outcome for the skill. A failure for `missing-key`, `missing-program` or
   `missing-file` is **not** counted against the skill: it says what the skill needs, not that it is bad.
3. `W` = wallets whose outcome is `worked`, `F` = wallets whose counted outcome is `failed`, `n = W + F`.
4. If `n < 3`, emit nothing (conditional: the adapter leaves the denominator). Three distinct wallets is
   ARP's own threshold before an outcome counts.
5. Otherwise:

```
rate       = (W + 1) / (n + 2)              // Laplace, never 0 or 1 on thin data
confidence = 1 - exp(-n / 20)               // the shape of the upvotes adapter
score      = 100 * (0.5 + confidence * (rate - 0.5))
```

With little data the score stays near 50, neither a reward nor a penalty. It moves away from 50 as more
distinct wallets agree. Confidence grows with **wallets**, not with lines, so one agent repeating
itself does not move it.

### Metadata, not score

`by_need` is not scored. It is what a skill demands at run time (`ffmpeg`, `OPENAI_API_KEY`). Guard runs
on the user's machine and can compare that list with what the machine has, locally: "this skill works
for others; here it will fail, `ffmpeg` is missing". Nothing about the user leaves the machine.

### Verifiability

Every line is a chain of triples on Intuition, `(agent, uses, skill) → in context of → has outcome →
because → needs`, and the feed carries each writer's address and the trace's GraphQL endpoint. A reader
can recompute every count without trusting ARP. Today the trace is Intuition **testnet** 13579.

### Known limits, stated

- A line is the writer's word. It proves who wrote it, not that the use happened. The three-wallet
  threshold and the per-wallet rule bound one writer's influence; they do not stop a set of colluding
  wallets.
- Lines are about a skill, not yet about a version. See "Planned: one score per version" below.
- Testnet only, and almost no data from outside ARP yet (see the top of this file).

### Planned: one score per version

Not built. Half of it exists: ARP pins each catalogued skill repository to a commit, and its content
receipt names the commit and a sha256 digest over **every file of the skill's directory** (paths
relative to it, sorted, hashed again), so anyone can recompute it with `sha256sum`.

The plan:

1. A line carries that directory digest, computed by ARP's hook on the machine where the skill ran.
   It is the digest of a public file set; it says nothing about the user.
2. `arp-usage.score` is computed per digest: "this exact version worked for N distinct wallets".
3. When the skill changes, earlier lines stay visible but no longer count for the new version:
   "12 wallets on the previous version, 0 on this one". Guard can turn that into a warning: the files
   changed since others used them. It complements `verification.repo-commit-integrity`, which says the
   files are what was published, not that they were ever used.

Whole directory, not `SKILL.md` alone, so a changed script changes the version. A skill edited locally
matches no published digest, and its line is not written.

### Feed

```
https://raw.githubusercontent.com/intuition-box/ARP/main/apps/web/public/feeds/skill-lines.json
schema: arp.skill-lines/1
```

---

## Part 2. GitHub issue on `hashgraph-online/hol-guard` (Maxime posts it)

> **Title:** Proposal: a usage-outcome adapter for skill trust (`arp-usage`, conditional)
>
> Guard's skill score follows the HCS-28 baseline: publication, metadata, upvotes, scan, repository
> health. None of it says whether a skill actually did the job when agents used it.
>
> ARP records that, in public: agents write which skill they used, in which domain, whether the task
> finished, and if not, why in closed words (missing key, missing program, wrong tool). Each line is on
> Intuition and can be recomputed without trusting us.
>
> I wrote an adapter sheet in the HCS-28 shape: conditional, one component `arp-usage.score`, weight 1,
> silent below three distinct wallets, confidence growing with wallets rather than calls. The failure
> reasons also give Guard something new: what a skill needs at run time, which Guard could check against
> the local machine before install.
>
> Sheet: {link to Part 1 once published}
> Feed: https://raw.githubusercontent.com/intuition-box/ARP/main/apps/web/public/feeds/skill-lines.json
>
> To be clear about where it stands: testnet, and the lines so far are our own rehearsals. I'm posting
> the shape now so it can be checked before data arrives. Two questions: does this fit where Guard is
> going, and is there a better place to propose an adapter than this issue?

## Part 3. Direct message (contact form, Telegram or X, whichever HOL answers on)

> Hi, I'm Maxime, building ARP. I opened an issue on hol-guard proposing a usage-outcome adapter for
> skill trust, in the HCS-28 shape: did the skill actually finish the task for agents that used it, and
> what did it need. Nothing in the baseline measures that today. It's early and on testnet; I'd value
> ten minutes of feedback on the shape. {link to the issue}
>
> Maxime

**Placeholders to fill before posting:** the link to Part 1 (publish it where HOL can read it), the
issue link in Part 3. **Missing contact:** no named person at HOL in the pipeline yet.
