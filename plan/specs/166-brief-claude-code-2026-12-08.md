# Brief for Claude Code, 2026-12-08

Written in a claude.ai session with Maxime on 2026-12-08, for his Claude Code in WSL. Two repositories: `intuition-box/ARP` (part A) and `Wieedze/ARP-business-dev` (part B). Do part A first: part B's scans depend on it.

Nothing in this brief sends a message, posts, publishes or pays. Ask Maxime before any of that.

## Part A. ARP: `arp_pulse` cannot search when Claude Desktop runs the server

### What was seen

On 2026-12-08, `arp_pulse` was called through the Claude desktop app on Maxime's Windows PC (local MCP server "ARP", state announced), with `queries: ["ai video generation", "generate video ai"]`. Every phrase failed with:

```
"search": "unavailable",
"detail": "the search package exited with code ERR_MCP_NODE_HOST_NOT_NODE"
```

The string `ERR_MCP_NODE_HOST_NOT_NODE` is nowhere in ARP's code: it is the host's error, passed through by `describeSearchFailure` in `apps/mcp/src/search-run.ts`.

### Probable cause (read from the code, not reproduced)

`apps/mcp/src/handlers/pulse.ts`, `searchInvocation`, runs the bundled `skills` CLI as a child process:

```ts
if (vendored !== null) return { file: process.execPath, cwd: home, args: [vendored, 'find', query], env };
```

This assumes `process.execPath` is `node`. Under Claude Code or a terminal it is. When the desktop app starts the MCP server in its own built-in runtime, `process.execPath` is the app's executable, and spawning it with a script is refused by the host. The environment is also reduced to four variables (`PATH`, `HOME`, `DISABLE_TELEMETRY`, `NO_COLOR`), so a variable such as `ELECTRON_RUN_AS_NODE` would be dropped even if the host set it.

The bundled copy exists for exactly this case: task 141 (`5314a4e4`, 2026-11-12, "bundle the skills CLI so arp_pulse searches in Claude Desktop", ADR 0201). Its check removed `npx` but seems to have run under a real Node. Either Desktop never worked, or the app changed how it runs local MCP servers since. Find out which.

### What to do

1. Reproduce: run the server the way the `.mcpb` extension does in Claude Desktop on Windows, call `arp_pulse`, get the same error. Record what `process.execPath`, `process.versions.electron` and `process.release.name` are in that runtime.
2. Fix so that `arp_pulse` searches in every route the README lists (plugin, npm package, hosted endpoint, `.mcpb`). Options, cheapest first, decide from what step 1 shows:
   a. When the runtime is not Node, resolve a real `node` on `PATH` (the `which` in `apps/cli/src/install/env.ts`) and spawn that instead.
   b. Run the bundled CLI in process instead of spawning, if `skills` allows it without handing it the server's environment (keep ADR 0201's reason for isolating it).
   c. When neither works, return a sentence an agent can act on ("search needs Node 22 on this machine") instead of the raw host code.
3. Check `apps/hook/src/share-ask.ts`, which also spawns `process.execPath`. The hook normally runs under Claude Code, so it is probably fine; say so in the task with the reason.
4. Add a test that simulates a non-Node host, so this cannot come back.
5. Release as 0.0.13 with the usual task, ADR amendment of 0201, post-mortem and changelog.

### Done when

`arp_pulse` returns results through the `.mcpb` extension in Claude Desktop on Windows, checked by a run whose output is committed, and the test from step 4 fails on the old code.

## Part B. ARP-business-dev: acquisition targets and scans

### 1. Apply the targets file

Apply `cibles-acquisition-2026-12-08.patch` (Maxime has it in his Windows Downloads, so under `/mnt/c/Users/<name>/Downloads/` from WSL) with `git am`. It adds `outreach/cibles-acquisition-2026-12-08.md`. Commit this brief beside it if it is not already there.

### 2. Scan the target skills with ARP

Once part A is fixed (or from a route where `arp_pulse` already works, such as the plugin in Claude Code), call `arp_pulse` for each of these and copy its `contains` lines and its list of other repositories holding the same content, with their install figures, into `outreach/cibles-acquisition-2026-12-08.md` under each target:

| Target | What to search |
| --- | --- |
| obra/superpowers | `brainstorming`, and one of its development skills |
| juliusbrussee/caveman | `caveman` |
| leonxlnx/taste-skill | `design-taste-frontend` |
| 101-skills/superpowers | `ai-video-generation` |
| beltsh/superpowers | `ai-video-generation` |

Facts only, as `arp_pulse` returns them, with the date. Do not write any line or declaration while scanning.

### 3. Check the superpowers signal before anyone writes about it

On skills.sh on 2026-12-08: `101-skills/superpowers` `ai-video-generation` showed 1.1M installs, 39 GitHub stars, first seen 2026-08-31; `beltsh/superpowers` the same skill, 592.8K installs, 7 stars, first seen 2026-11-13. The same skill name also appears under qu-skills, skills-shell, magentosh, bankai-skills and its-a-skill-issue, each called `superpowers`, none of them `obra/superpowers`. All use the `belt` CLI of inference.sh with a login.

Confirm from the repositories themselves: whether the files are identical (ARP's "same content" list answers this), who publishes each, and when each repository was created. Write what is visible in a dated note, `notes/2026-12-xx-superpowers-copies.md`. Describe what is visible; do not claim fraud or intent.

### 4. Pipeline

Add one row per new target of `outreach/cibles-acquisition-2026-12-08.md` that is not yet in `outreach/pipeline.csv` (Jesse Vincent already is, as `usr-03`), status `to_contact`, no date. Log the run in `outreach/log.md`, newest first.

Push both repositories when done, and tell Maxime what changed.
