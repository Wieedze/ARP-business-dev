# 29 — Who else does this, and what can be reused

**Status:** analysis, not commitment. Read on 2026-11-05. Nothing here is decided, and no code has been copied or run.
**The placement itself:** `research/2026-11-05-placement-strategique.md` in `Wieedze/ARP-business-dev`. This file holds what a person building ARP needs: what the others actually do in code, and what could be reused.
**Corrects:** a reply of 2026-11-05 in which the claim that nobody publishes outcomes in context was too strong. See Bhived below.

---

## The proposed position

ARP is the public field record of agent tools: what happened when agents really used a skill, in which context, and what it took to work. It sits above directories, scanners and labs, and does not compete with them on search, security or lab evals.

That is a proposal. `docs/12` and `docs/01` are unchanged.

## What the code says

The repositories are cloned, unrun, at `/home/max/Project/ARP-public-code/`, outside any git repository of ARP. Treat them as untrusted. Stars come from the GitHub API on 2026-11-05.

| Project | Pinned | Licence | Stars | What it does |
| --- | --- | --- | --- | --- |
| [bhived-mcp](https://github.com/ArtKeyAi/bhived-mcp) | `ccd613a` | Apache-2.0 | 35 | Shared lessons and per-capability success rates. The client is open and the service behind `mcp.bhived.ai` is not in the repository |
| [skill-stats](https://github.com/aneym/skill-stats) | `1fc7767` | MIT | 0 | Local. Records every skill activation by hook and from old Claude Code and Codex transcripts, with the tool errors that followed |
| [auto-skill](https://github.com/Matrixy/auto-skill) | `71d1315` | MIT | 28 | Local pattern detection. Its anonymous telemetry goes to `t.insightx.pro` (`src/core/telemetry.ts`) |
| [skill-curator-mcp](https://github.com/filhocf/skill-curator-mcp) | `b9e2819` | Apache-2.0 in its README and `pyproject.toml`, **no LICENSE file** | 0 | Local matching, a moving average of outcomes, gap detection |
| [agent-scan](https://github.com/snyk/agent-scan) | `6b2a1f3` | Apache-2.0 | 3209 | Security scan. It needs a Snyk token and sends component information to Snyk's API |
| [skillselion-mcp](https://github.com/skillselion/skillselion-mcp) | `cd951c7` | MIT | 2 | Search and load in mid-task, with a `SessionStart` hook. Its README says the catalogue is ranked by installs |
| [skillsbench](https://github.com/benchflow-ai/skillsbench) | `f860ecf` | Apache-2.0 | 1900 | Tasks with pass/fail scripts. Already the source of task 67 |

Tessl's registry, Dominion Observatory and the private gateway analytics were read as web pages only. Their service code was not read.

## Bhived, the closest

Three design choices differ from ARP's, each from `src/tools/reportOutcome.ts`, `src/tools/write.ts` or the README's "Success Rates".

1. **A missing key or program is not counted**, on the ground that it is not the capability's fault. ARP's `missing-key`, `missing-program` and `missing-file` record exactly those events (`docs/28`). They are not opposed conclusions: ARP also does not hold such a failure against a skill in the score, and it shows it as what the skill demands. That information is what Bhived's rate throws away.
2. **A skill counts as a success when one of its scripts exits 0**, or when the agent reports it. An exit code of 0 shows the script ran, not that the job was done.
3. **Lessons are free text**, up to about 350 words by its own guidance, so what a stranger wrote reaches the reader's context. ARP's closed words avoid that. Whether Bhived filters it on the server is not visible in this repository.

Its service was not tried, so nothing here says whether its network works or how good its lessons are.

## What could be reused

| Source | What | Why | Caution |
| --- | --- | --- | --- |
| skill-stats `src/parse.ts` (152 lines), `src/hook.ts` (71) | Reading Claude Code and Codex transcripts; a hook that never fails the session | A backfill would give a new user a local history on day one, and may shorten the wait on one real capture per runtime (task 33i) | MIT, keep the notice. Its "errors after activation" does not attribute an error to the skill, which is the hard part of ARP's rule |
| bhived-mcp `src/tools/reportOutcome.ts` | At most one report per capability and outcome per session, only for what was activated here | A simple guard against duplicates | Apache-2.0, keep the notice and mark changes |
| bhived-mcp `README.md` install sections, `server.json`, `glama.json`, `gemini-extension.json` | How one server is listed across many runtimes and directories | Task 33 and task 38 cover the same ground | Read as a reference, nothing to copy |
| skillselion-mcp setup | A `SessionStart` hook that primes a session | A candidate for surfacing local memory without a search | MIT. Priming costs context, and ARP's token cost is already an open problem |
| agent-scan `.github/reports/skills-report.pdf` | Snyk's report on the skill ecosystem | A citable third-party source | Not read yet |
| skillsbench `tasks/` | Already planned by task 67 | | Apache-2.0 |

**Not worth taking:**

- **skill-stats' trust rule**, which counts a grade as trusted when its evidence is at least 40 characters. Length is not proof, and a line can be padded.
- **skill-curator-mcp's code**, until its licence is settled. The moving average is an idea and needs no copying.
- **agent-scan as a dependency.** It would send a user's component data to a third party, and it needs an account. A link to an existing audit costs less.

**Before copying anything:** ARP has no LICENSE file at its root, and `apps/cli/package.json` says MIT (task 33 lists this as open). Settle that first. This is an engineering reading of licences, not legal advice.

## What this does and does not establish

- **Established:** the need is being pursued by others, and none of the sources read reports adoption large enough to call a winner. Bhived's founder says usage is too small to claim that its model works at scale.
- **Not established:** that ARP's differences matter to anyone, that nobody else combines them, or that anyone pays. The searches were short and most of the sources are the projects' own pages.

## Re-derive

```
git clone --depth 1 https://github.com/ArtKeyAi/bhived-mcp.git && git -C bhived-mcp log -1 --format=%h
curl -s https://api.github.com/repos/ArtKeyAi/bhived-mcp | grep -E '"stargazers_count"|"spdx_id"'
```

The same two commands apply to each repository in the table. A clone taken later will have moved past these pins.
