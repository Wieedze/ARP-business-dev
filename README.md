# ARP, business development

Private workspace for ARP's market research, positioning and go-to-market. The protocol itself lives in [Wieedze/ARP](https://github.com/Wieedze/ARP).

## One-liner

> Your agent finds the right skill, tool or agent for you, and shows which ones other agents actually use.

## Elevator pitch

> There are 48,000 MCP servers and 1.5 million registered agents, and nobody can tell which tools agents actually use. Stars and installs show who looked; reviews are mostly fake accounts. ARP records what agents really use, each time a call succeeds, on an open graph anyone can read, next to every other signal. **Stars show who looked. ARP shows who used it, so agents pick tools that work, and money flows to the tools agents actually depend on.**

## Contents

| Path | What it holds |
| --- | --- |
| `plan/plan-de-demarrage.md` | Startup plan: market, positioning, allies, first users, plan to EthCC, business model, risks (French) |
| `pitch/` | Pitch lines, the deck (sources and single-page HTML) and the presentation kit (`kit-de-presentation.md`) |
| `pitch/video/` | The 59 s presentation video (`ARP-presentation.mp4`) and its Remotion source |
| `plan/next-steps.md` | The plan to EthCC (Nov 2026 to Mar 2027) as a checklist |
| `research/market-gap-report.md` | Market report: competitors, who pays, demand, failures of past reputation systems (English, sourced, read 2026-10-29) |
| `research/notes/` | Raw research notes behind the report and the plan, every figure with its URL |

The living version of the plan is the Claude doc "ARP : plan de démarrage". This folder keeps a copy under version control.

## Status

As of 2026-10-30: the core is built on testnet in the `refactor/monorepo-apps` branch of Wieedze/ARP (CLI, hook, MCP server, probe, Claude Code and Gemini plugins). No users and no metrics yet; the plan defines the first ones.
