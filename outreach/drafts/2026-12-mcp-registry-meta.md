# Two comments on the official MCP Registry

Linked to the plan's « Brancher » step: open a sub-registry with ARP's usage fields in `_meta` (`plan/next-steps.md`). These two comments come first, to learn what the maintainers accept before building it.

## A. Issue #1273, the scan receipt in `_meta`

**Pipeline row:** `par-07`
**Where:** comment on https://github.com/modelcontextprotocol/registry/issues/1273. The issue proposes an optional field for external security scan results. Its refinement, draft #1404 by eeee2345 (Agent Threat Rules), puts a scanner-neutral receipt under `_meta` (`io.modelcontextprotocol.registry/security-scan`) with a `verdict` that can be `inconclusive`, plus a sibling `capability_posture`. When read on 2026-11-09, maintainers had not given direction yet.
**When:** Tuesday 2026-12-15 (Maxime is away until the morning of 2026-12-14), after re-reading #1273 and #1404. If maintainers have decided against third-party receipts, drop this.

---

Following #1404: a question on scope rather than a new proposal.

A scan receipt says what an artifact contains. A second kind of fact keeps coming up next to it: whether the endpoint answers, at a date. I record that for MCP endpoints and agents (ARP, disclosure: I build it), as a dated reading, never a verdict: answered or not, when, and by what probe.

Would a reading like that fit the same receipt shape as a sibling, the way `capability_posture` does, or is it out of scope for registry metadata? If it fits, I'm happy to draft it in the same structure (`observed_at`, `endpoint`, `answered`, `probe`, plus `inconclusive` with a reason), so the two can be read side by side.

Maxime

## B. Discussion #635, operational trust metadata

**Pipeline row:** `par-08`
**Where:** reply to Starlight143's comment in https://github.com/modelcontextprotocol/registry/discussions/635 (discussion opened 2025-10-08 by BobDickinson, on validating `server.json`). Starlight143 asked for operational trust metadata: read-only or mutating, auth type, destructive tools.
**When:** same week as A, and only if A gets a reply; otherwise skip, the discussion is old.

---

@Starlight143 on operational trust metadata: agreed that declared fields help. One addition from running checks in practice: declared metadata says what a server claims, and a dated runtime reading says whether it answers today. They complement each other. I've started on the second for MCP endpoints and agents; details in #1273 if useful.

Maxime
