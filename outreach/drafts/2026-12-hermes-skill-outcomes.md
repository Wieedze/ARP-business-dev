# Comment on Hermes Agent RFC #110704: what counts as a successful outcome

**Pipeline row:** `par-06`
**Where:** comment on https://github.com/NousResearch/hermes-agent/issues/110704. The RFC proposes opt-in skill telemetry with outcome, cost and latency, then a public skill hub with success statistics. KeyArgo's reply asks that the RFC first define what counts as a successful outcome, and that any telemetry reuse their consent-gated pipeline.
**Goal:** answer that question with the four fields, then open a door to someone trying them end to end.
**Checked 2026-12-08:** issue open, one comment (KeyArgo, 2026-09-14), outcome still undefined.
**When:** before Maxime leaves on 2026-12-10. Re-read the thread first; if the outcome has been defined since, adapt or drop.
Rules for every text here (Maxime, 2026-12-08): no mention of testnet, no count of lines, no emoji. Maxime posts it himself.
Rewritten 2026-12-08 from the 2026-11-11 draft: link filled, closing invitation added.

---

On the open question of what counts as a successful outcome: I've been working on the same problem for a public record of skill use (ARP, disclosure: I build it), and here is the shape I ended up with, in case it saves a step. It doesn't depend on ARP; it's just the fields.

One record per use, four levels, each qualifying the one above:

1. the agent used the skill
2. in a domain (the kind of task: "presentation", "transcription"), because an outcome only means something for a kind of task
3. with an outcome: worked or failed
4. and, when it failed, a reason from a closed list; for skills: a missing key, a missing program, a missing file, or not the right tool for the job

Two things that helped:

1. The reason is what makes a failure useful to the next agent. "Failed because it needs an API key you don't have" tells it what to check; "failed" alone does not.
2. I chose not to count a failure against a skill, for a user who can supply what was missing, like a key. That one is a design choice, not a measured result yet.

On the pipeline point from KeyArgo: this fits in the consent-gated pipeline you already have, as an event with those four fields. If a public hub comes later, the same fields make records from different agents comparable.

The format is here: https://arp.intuition.box/docs/lines. If anyone here wants to see the fields end to end, ARP runs as a Claude Code plugin (https://arp.intuition.box/docs/install), and I'm happy to help map them onto your event schema.
