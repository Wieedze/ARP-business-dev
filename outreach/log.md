# Outreach log

Newest first. One section per weekly run.

## 2026-12-11

Medium check: not done, the built-in browser is not reachable (desktop app offline) and web fetches wait on approvals while Maxime is away. Mail since 2026-12-09: nothing new on ARP (the Elijah and Frits threads end on the messages already answered or logged). dev.to, Vercel and Hermes not re-checked for the same reason. Next check 2026-12-12 09:47.
Later the same day (Maxime present, web fetches approved): under "Twenty-one payers", Phoenix answered twice. 3od1o (2026-12-09 07:59Z): accepts "not enough to tell"; on his index the mark would sit on about six rows in ten, so the feed should publish its own coverage (how many endpoints sit below the floor) so a missing badge is not read as a signal; funder count is the field to build on. 3odff (10:07Z, under APIbase's comment): found APIbase's list at apibase.pro/policy/test-wallets.json (20 addresses, four labels), linked from one page of eight; three labeled addresses never sent a transaction, two never funded; suggests a first-activity column. APIbase has not answered. Hermes, Vercel, Sampath, Felix: nothing new. Medium not reachable without the desktop browser.

## 2026-12-10

Medium check (0xbilly's post): not done. The built-in browser was not reachable (desktop app offline) and the web fetch of Medium waited on an approval nobody answered. Next check 2026-12-11 09:47.

## 2026-12-09

Mail: Elijah (`usr-07`) agreed to PayCheck as a weighted input with five conditions and asked three things (PayCheck heading on the x402-feed page, his name in the install notice, @Lumierepck in the release announcement); he lists ARP in his docs and README and shares the release this week. Maxime agreed to all by reply. Frits (`par-05`) accepted the weekly-report line, to be added once a few more payers record.
dev.to, under "Twenty-one payers": replied to Phoenix (3od0h: floor wording, funders, both views, paid pass declined) and to whiteknightonhorse of APIbase (3od0i, new row `usr-27`): read their declared-wallet list; buyers write with one signature. Felix answered both on tracing (3ocf5: one hop on first inbound USDC, second hop on the funders that carry the money, a loop back to the payee) and, under "Your agent can't approve its own raise", on rails: the unit is (rail, payee) under the endpoint, with "unkeyed rail" when a recipient has no row.
Medium check 09:47: unchanged, 55 claps, one response (Maxime's); next check 2026-12-10. Checked: Hermes RFC open, no reply (a maintainer bot added the label comp/tools); Medium, 0xbilly's post has 55 claps and one response, Maxime's; Vercel and Sampath no reply.

## 2026-12-08, 0xbilly on Medium

0xbilly (Intuition's founder) published "Instinct Proved the Market. Intuition Is Building the Moat" (https://medium.com/@0xbilly1/instinct-proved-the-market-intuition-is-building-the-moat-efc804aaf547): execution becomes interchangeable, context and contextual trust are the moat; Intuition's app, then AI chat on the graph. Maxime posted a response himself (written together): every agent action starts from a human request, so agents need reference points of their own, anchored in that request, about which service, tool, other agent or platform delivers; ARP named with disclosure, covering skills, MCP servers, paid endpoints and agents' addresses; where it meets his graph: weighing other agents' reports by whose agents they are. Watch: daily check until 2026-12-15.

## 2026-12-08, afternoon

Send drafts rewritten under the current rules (no testnet, no line counts), each ending on a way to try ARP: Hermes, Vercel, Sampath; new inference.sh message (channel to find, after the 14th). Sampath (`usr-05`): comment posted from Maxime's dev.to account at his request, https://dev.to/wieedze/comment/3o9pd. Hermes (`par-06`) and Vercel (`usr-04`): posted after Maxime signed in, https://github.com/NousResearch/hermes-agent/issues/110704#issuecomment-7519409450 and https://community.vercel.com/t/proposal-for-outcome-based-ranking-and-telemetry-for-vercel-agent-skills/36644/2 (list and code block rendered, no mention). The Vercel proposal's author is shown as Xichen Wang.

## 2026-12-08 (before leaving, 10 to 14 Dec)

Emails sent: Elijah (`usr-07`), PayCheck read shipped in 0.0.12, with the docs links, an offer to correct anything, and the question of an overall reading with PayCheck as a weighted input (no build before his answer); Frits (`par-05`), feed versions 6 and 7, `backed_by`, the suggestion to leave refused attempts out, and an ARP line in his weekly report once there is something real to count. Both say Maxime is away 10 to 14 December. HOL issue postponed to after the 14th; when it is written, PayCheck must not be described as reading ARP (ARP reads PayCheck; Elijah deferred linking ARP from his pages). Checked live on 2026-12-08: the Hermes RFC (#110704) is open with one comment, the Vercel thread has no reply, and `arp.intuition.box/docs/lines` renders. Gmail: obsolete ARP drafts deleted (the 7 December Hermes, Vercel and Sampath drafts, kept on branch `outreach/launch-contacts`; two Felix drafts, posted as 3o90a; two 4 December dev.to notes; an unsent Frits draft of 11 November).

## 2026-12-08 (spec 166 part B: target scans)

Run from Claude Code at Maxime's request: `plan/specs/166-brief-claude-code-2026-12-08.md` part B. `arp_pulse` searched normally here (bundled skills@1.7.6), so the part A failure is specific to Claude Desktop. Scans of obra/superpowers, juliusbrussee/caveman, leonxlnx/taste-skill, and of 101-skills and beltsh `ai-video-generation`, copied into `outreach/cibles-acquisition-2026-12-08.md`; no ARP line exists on any of them except one from Maxime's own agent 13579:8 on obra's `brainstorming`. Superpowers check in `notes/2026-12-08-superpowers-copies.md`: the `superpowers` repos carrying `ai-video-generation` all share the last commit of `okaris` (profile company inference.sh, also committing to `inference-sh/skills`), eight were pushed within 26 seconds on 2026-11-26, and the official `inference-sh/skills` copy shows 14 installs; they share only the name with obra. `usr-03` corrected accordingly. Added `usr-21` to `usr-26` (circle `6-skill-authors`, `to_contact`, no date): Julius Brussee, Leonxlnx, Matt Pocock, Emil Kowalski, Paul Bakaus, Remotion. Part A (the fix in intuition-box/ARP) not started. Nothing sent or posted.

## 2026-12-08 (briefing positionnement)

Manual update at Maxime's request. Briefing written from the weekly watch of 2026-12-07, ARP's dev and main (0.0.9 to 0.0.12), this repository, his mails and dev.to: `notes/2026-12-08-briefing-positionnement.md`. Decision proposed, not taken: ARP aggregates into its own verdict while every source stays named and visible (credit-bureau model), and the line count from addresses Maxime does not control stays at zero because professional payers keep their own records. Actions in order: post the HOL issue around `arp-delivery` (due 2026-11-11, never posted), tell Elijah (`usr-07`) that 0.0.12 shipped and ask whether a composite verdict fits their agreement, fix post 2 (PayCheck at pay time is built), propose a mention in x402 Doctor's weekly report to Frits (`par-05`), spec the composite verdict. Nothing sent or posted.

## 2026-12-08 (Felix, 3o90a)

Posted from Maxime's dev.to account, at his request: 3o90a to Felix (`usr-15`) under his 3o2g8, now read in full through the dev.to API: tx.from is the submitter of the signed authorization and the payer is topics[1] of the Transfer (Maxime will add that line to the note); the same 402 also offers a tempo rail (chainId 4217) with another recipient, which the record does not key; asks whether two rails mean one endpoint or two. Gmail draft « … (texte complet) » holds the full comment. A manual rerun of the dev.to watch found no other new comment.

## 2026-12-08 (dev.to watch)

Scheduled dev.to watch. One new comment, nothing posted. Felix (`usr-15`, last_contact now 2026-12-06) replied at 16:15 UTC on 2026-12-06 under "Your agent can't approve its own raise": he checked Maxime's one x402 row on Base from outside (tx 0xba0eea99..., payer, pay_to, amount, asset and paid_at match) and says the note needs a line on tx.from not being the payer. Read only from the dev.to notification e-mail, which cuts the comment; the article pages came back as stored copies from before 2026-12-04 and the comments API was refused, so the permalink is unknown. Gmail draft « [ARP] dev.to : Felix, Your agent can't approve its own raise ». No other dev.to notification since the 2026-12-06 sections.

## 2026-12-06 (late morning)

Elijah (`usr-07`) confirmed the attributed wording, with one correction now in `plan/specs/164-paycheck-at-pay.md` (wallets seen or declared), and offered to share the hook on PayCheck's side once it ships. send21 (`usr-16`, 3o16b): a published time and a way to tell a rewritten record matter more than file vs lookup; no integration promised. Maxime replied 3o1c4 (`generated_at`, `line_id`, append-only lines).

## 2026-12-06 (morning)

Emails sent: to Elijah (`usr-07`) confirming the PayCheck adapter, spec in `plan/specs/164-paycheck-at-pay.md`; to Frank Fiegel (Glama, founder), answering his welcome email: ARP uses the directory, and a question on whether Glama keeps usage outcomes beyond health checks (not in the pipeline yet). Written for Maxime's Claude Code agent: `plan/specs/165-funding-origin.md`. Drafted, not posted: `drafts/2026-12-post-2-first-line-i-didnt-write.md`, to publish after Maxime runs task 154's clean-machine path himself. On dev.to, Felix (3o0k5) added that the 402 cross-check must compare decoded terms, and asagiman (3o120) will prepare the ten traces on ARC's side; no reply needed.

## 2026-12-06

Posted from Maxime's dev.to account: 3o0ee to Felix (`usr-15`), on refusals as testimony and the 402 cross-check (now in `notes/2026-12-04-origine-du-financement.md` section 10). Elijah (`usr-07`) answered the email of 2026-12-05: PayCheck keeps publishing on its own site (private test wallets), and proposes that ARP's hook calls PayCheck's private check before a payment and mentions it in the docs. Maxime replied the same night: yes in principle, as a named source, on by default with a notice and an off switch, asking for the call's format, whether its responses are signed, and a link back from PayCheck's endpoint pages to ARP's records.

## 2026-12-05 (evening, x402 follow-ups)

After tasks 156 to 159 shipped (CLI 0.0.10, feed per payee, pay-time facts, refused attempts), Maxime sent the follow-ups in `drafts/x402-follow-ups-2026-12-05.md`: 3npl6 to send21 (`usr-16`, address view now live, so back from `cold`), 3npl7 to Felix (`usr-15`), and an email to Elijah (`usr-07`) in thread `1a1c1daec3a0af4a`. The Frits correction (`par-05`, `drafts/2026-12-04-frits.md`) was sent from Gmail draft r6114080855061366814. Each says the feed holds only ARP's own record. Logged at merge time on 2026-12-08; these commits had stayed on another machine.

## 2026-12-05

Posted from Maxime's dev.to account: 3no5i to Felix (`usr-15`), whose tracing method is now in `notes/2026-12-04-origine-du-financement.md` section 8; 3no5l to asagiman (`usr-17`), declining the shared test suite for now since ARP comes first; 3no5n to send21 (`usr-16`, now `cold` until an address view exists).

## 2026-12-04 (evening replies)

Posted from Maxime's dev.to account: 3nmk8 to send21 (`usr-16`), integration lead on the payer's side, asking render-time or batch; 3nmk9 to Alice Chen (`usr-20`), adopting proportional attribution at payment time. Both written into `notes/2026-12-04-origine-du-financement.md`.

## 2026-12-04 (Alice Chen, asagiman's scenario)

Posted from Maxime's dev.to account: 3nmb2 to Dejun (Alice) Chen (`usr-20`, new) under post 1, on volume share; 3nmb4 to asagiman (`usr-17`), a source-level review of his JSON scenario (Hourglass passes C1, C4, C5; fails C2, C3, C6; an invoice enforcer stacked on the period one would pass all ten on paper, if the vendor key is pinned in the delegator's terms). Read from MetaMask's ERC20PeriodTransferEnforcer source.

## 2026-12-04 (post 1 published)

Published on dev.to from Maxime's account, at his request: "Twenty-one payers, and fourteen of them were the seller" (https://dev.to/wieedze/twenty-one-payers-and-fourteen-of-them-were-the-seller-83e), post 1 of 3, marked AI-assisted. Opens on Felix's public comment 3nkne, linked. The dev.to watch reads all of Maxime's articles, so its comments are covered.

## 2026-12-04 (send21)

Posted from Maxime's dev.to account: 3nm3k to send21 (`usr-16`), on their orderId idempotency and whether owners would want a record of earlier payments when approving a payee.

## 2026-12-04 (Felix, asagiman)

Posted from Maxime's dev.to account: 3nlgc to Felix (`usr-15`, funding origin, asks how he traces it) and 3nlg8 to asagiman (`usr-17`), offering to review his JSON scenario without committing to build the Foundry side. Background on asagiman and ARC checked first and written into his row.

## 2026-12-04 (funding origin)

Felix (`usr-15`) answered on dev.to (3nkne, 3nknh). Product idea from his reply written up in `notes/2026-12-04-origine-du-financement.md`: count sources of money behind payers, not wallets (funded by the seller, shared funder). Not built. His row now asks for a reply.

## 2026-12-04 (asagiman, ZeroKool1986)

Posted from Maxime's dev.to account, with the texts the dev.to watch drafted (Maxime relayed them): reply 3nkll to asagiman (`usr-17`, 3nkgf), accepting a shared test case. Not posted to ZeroKool1986 (`usr-18`): the article counts one comment, but dev.to does not show it on the page, so a reply would sit under a hidden comment.

## 2026-12-04 (SWARM)

Posted from Maxime's dev.to account at his request: reply 3nklg to SWARM operator's comment of 2026-10-16 under Payload's article (seller side, failed paid attempts, settlement after the work). Added `usr-19` SWARM as `contacted` and `par-23` ScriptMasterLabs as `watch` (Coherence Spend Gate reads delivered or failed settlement records before payment: a direct neighbour, not contacted).

## 2026-12-04 (dev.to watch)

Scheduled dev.to watch. Two new comments, read through the dev.to API (`/api/comments?a_id=`), replies drafted in Gmail, nothing posted.

- asagiman (`usr-17`, new row) replied at 07:17 UTC to Maxime's 3nk98 under "Your agent can't approve its own raise" (https://dev.to/suirindo/comment/3nkgf): two edge cases left by ERC20PeriodTransferEnforcer (retrying a partial payment while allowance remains, retrying after the period resets), links them to his Agent Role Contracts (ARC) and proposes a shared test case. Gmail draft « [ARP] dev.to : asagiman, Your agent can't approve its own raise ».
- ZeroKool1986 (`usr-18`, new row) commented 3kodo on 2026-11-11 under "Why does no agent remember what worked?", missed by earlier runs because the article page shows no comment: the API returns it, but the page and the author's profile did not show it on 2026-12-04. Signed as Atlas, an AI assistant for Chris Mullins; describes a Markdown store of tool outcomes with context labels and a closed failure reason, and links a paid Gumroad sample. Gmail draft « [ARP] dev.to : ZeroKool1986, Why does no agent remember what worked », to post only if the comment is visible.
- No reply under Maxime's comments on the teppixyz, book0feli and mkmkkkkk articles; on payload-tools, nothing after 3nk9i. The dev.to profile page lists one article while the API lists both.

## 2026-12-04 (brief §1, 3, 4, 5.1, 5.3, 7)

Manual update, not a weekly run, after the back-from-Japan update below. **The Gmail connector was not available
in this session**: each "Gmail draft" is a text file in `outreach/drafts/`, and Maxime (or Claude Desktop) creates
the Gmail draft from it, in the thread the file names. Nothing sent, posted, claimed or paid.

- `par-05` Fizzl: the mail sent 2026-12-03 said query values would be hashed and a test feed created; both are
  wrong since 2026-11-11 (values removed before signing, ADR 0186; test feed live). Checked 2026-12-04 05:22 UTC:
  `/feeds/x402-outcomes-test.json` answers, schema `arp.x402-outcomes/4`, one record (hosted demo seller,
  `payee_check: "live"`, `signed_by_payer: true`); `/docs/x402-feed` answers. Correction in
  `drafts/2026-12-04-frits.md`, for the thread, in place of the unsent 2026-11-11 draft `r337929209725813683`.
- Lines from outside (ARP task 152, `scripts/measure/outside-lines.ts`): on testnet 13579 since 2026-11-11, 9 lines
  and 19 deposits on lines, **none** from a wallet that is neither ARP's nor Maxime's. The main x402 feed (Base) is empty.
- First payer test on Base mainnet: step by step in `notes/2026-12-04-premier-payeur.md` (OneSource block-number,
  0.001 USDC, from Coinbase's x402 discovery list; who may pay; the `arp line` command; rebuilding the main feed;
  what `scripts/demo/x402-e2e.ts` would need, as a proposal only). Maxime decides and signs.
- Testers: message in French and English, `notes/2026-12-04-testeurs.md`.
- Follow-ups for 2026-12-07: `usr-09` PaySentry, T4 in `drafts/2026-12-04-paysentry.md`. `usr-07` Lumière is
  `replied` (dev.to comment), so no T4: `drafts/2026-12-04-lumiere.md` is an optional email to send after the dev.to
  answer. `usr-08` nohumans stays `passed` (declined 2026-11-10): the brief asked for a reply that takes their mail
  into account, so `drafts/2026-12-04-nohumans.md` is a thanks with no ask, says the payer signature is EIP-712 and not
  EIP-191, and is Maxime's call to send.
- New row `par-22` x402station (`hello@x402station.io`), `replied` 2026-12-04, interested, recontact once a real line
  is in the main feed. Wellknown was already added as `par-21` by the update below (`contacted`, call proposed
  2026-12-03); nothing changed there.
- Directories: the mcp.so issue text and the two claims Maxime makes with GitHub (Glama, Wellknown) in
  `drafts/2026-12-04-annuaires.md`, from task 148's `listings-2026-12.md`.

Gmail drafts to create from the text files: `drafts/2026-12-04-frits.md` (frits@fizzl.eu, thread
1a1acf9c1a391662, today); `drafts/2026-12-04-paysentry.md` (thread 1a1c1dae798785ab, 2026-12-07); optional:
`drafts/2026-12-04-lumiere.md` (thread 1a1c1daec3a0af4a), `drafts/2026-12-04-nohumans.md` (thread 1a1c1dae87e6b06d).

### Maxime's open items, not code (checklist, 2026-12-04)

- [ ] Boardy: the call with Mayowa proposed on 2026-11-18 got no answer. Reply or decline.
- [ ] Alexander Zvezdin (ERC-8378) and Daniel (AZZLE): no mail since 2026-11-12. Say where each stands so the
      pipeline can carry them (neither has a row; prep sheet in `outreach/rdv`).
- [ ] Mission 11: the 2026-11-11 call aimed at a votable POC in the second week of December and the Atlas Box quest
      in the first. Say where both stand.
- [ ] Hourglass: the two PRs (hackathon cleanup, multichain) wait for a review, in their own repository.
- [ ] Launch posts (X, Discord, intuition.box, Atlas): say which went out, so replies can be followed.
- [ ] Directories: claim Glama and Wellknown with GitHub Wieedze; post the mcp.so issue or use its form (one, not both).
- [ ] First payer test on Base: decide whether to run it (`notes/2026-12-04-premier-payeur.md`).

## 2026-12-04 (dev.to replies posted)

Posted from Maxime's dev.to account at his request, after reading the threads: two replies to Felix (`usr-15`) under "Your agent can't approve its own raise" (3nk9f, 3nk9h) and the reply to Payload (`usr-13`) on timeouts (3nk9i, text from the Gmail draft). Maxime had already answered asagiman, send21, Elijah and Felix's other points himself in 3nk98 and 3nk9e, so the other drafts were not posted.

## 2026-12-04 (back from Japan)

Manual update. `usr-08` nohumans.directory set to `passed`: they declined by email on 2026-11-10. Maxime's own dev.to article "Your agent can't approve its own raise" has seven comment threads that the dev.to watch did not cover; replies drafted in `drafts/devto-raise-replies-2026-12-04.md`. Added `usr-15` Felix and `usr-16` send21 (circle `5-devto`); `usr-07` Elijah set to `replied` (he commented there on 2026-11-12). Added `par-21` Wellknown (Sanem Avcil), who wrote first on 2026-11-24; Maxime replied on 2026-12-03. The Atlas thread on the ontology was answered by Maxime on 2026-12-03. The dev.to watch now covers this article too. Nothing posted.

## 2026-12-03 (dev.to watch)

dev.to watch, run again by hand after the 2026-12-01 run could not read dev.to. One unanswered comment: Payload (`usr-13`) replied on 2026-11-12 at https://dev.to/payload-tools/comment/3l1a8 to Maxime's question on timeouts (sellers usually finish the work; losses are when the result only lived in the timed-out response). Reply drafted in Gmail (« [ARP] dev.to : Payload »). Updated `usr-13` notes. No reply under Maxime's comments on the teppixyz, book0feli and mkmkkkkk articles, and no comment on his own article. Nothing posted.

## 2026-11-12 (Payload replied on dev.to)

Manual update. Payload (`usr-13`, callx402) answered Maxime's dev.to comment: a per-endpoint record of paid and blocked calls would help callx402, buyer-side failures must never count against the seller, and they will look at the format once public. Set to `replied`. Reply text in `drafts/devto-comments-2026-11-11.md` §7, pointing to the site docs (`/docs/x402-feed`, `/docs/lines`). Maxime posted it the same morning.

## 2026-11-11 (dev.to and communities)

Manual update, not a weekly run. The dev.to article was published on 2026-11-11 with no comments yet. Maxime asked to go further than email: `plan/communautes.md` sets the plan (public replies where the authors already write, a post series on return, communities to join), and `drafts/devto-comments-2026-11-11.md` holds four comments for `usr-06` (optional), `usr-07`, `usr-09`, `usr-13` and an X thread. Maxime posts them himself. Nothing sent.

## 2026-11-10 (sent)

Maxime sent four Gmail drafts the same day: `par-05` Fizzl, the feed link with four proposals (wire it now, Doctor points a buyer who got nothing to `arp line`, an intro to two or three buyer teams, ARP shows Doctor's verdict credited, which commits ARP to building it); `usr-07` Lumière PayCheck, `usr-08` nohumans.directory and `usr-09` PaySentry, first contacts. All set to recontact on 2026-12-07, after his return; no follow-up drafted during the trip. The HOL issue waits for his return. Bhived (`par-20`): Maxime decided not to contact them; set to `passed`.

## 2026-11-10 (three channels that need no production)

Manual update, not a weekly run. Maxime chose to start with the three contacts that do not need ARP online: x402 Doctor, Bhived and HOL. `par-05` Fizzl: reply drafted in Gmail in the existing thread, sending the x402 outcomes feed link in the fields Frits asked for, and saying it is empty until a real buyer writes a line. `par-20` Bhived added: the only contact on its own pages is the form at bhived.ai/contact; text in `drafts/bhived-2026-11-10.md`. `par-02` HOL moved to `to_contact`: HOL Guard scores skills with the HCS-28 baseline, which has no usage or outcome adapter, so `drafts/hol-arp-usage-adapter-2026-11-10.md` holds an `arp-usage` adapter sheet in that shape, a hol-guard issue and a short message. All ten skill lines in ARP's feed are ARP's own rehearsals; every text says so. Nothing sent or posted.

## 2026-11-09 (agent marketplaces, targeted)

Same day, second pass at Maxime's request: each message now opens on a problem that marketplace has, from public evidence only, with the source and its date. `drafts/agent-marketplaces-2026-11-09.md` starts with a table (problem, evidence, ARP answer, today or next, ask, priority) and the eight texts were rewritten around it, under 140 words each. Order: Apify (Store test checks only a default-input run; failures surface in Issues tabs agents do not read), Nevermined (no refund after paying), x402scan (volume rankings gamed), Olas Mech (missed deadlines, failure reasons not visible), Virtuals ACP (evaluator incentives, wrong provider picked), Agentverse (popularity ranking, offline agents listed), AI Agent Store (listing quality not verifiable, per an independent review), Swarms (no documented review step; its own research names Sybil sellers). No public evidence of a problem was found for Heurist Mesh: `par-14` set to `watch`, no text. Pipeline `why` updated for the nine rows. Still no Gmail draft and nothing sent.

## 2026-11-09 (agent marketplaces)

Manual update, not a weekly run. Maxime asked for agent marketplaces (he named Swarms), then widened it the same day: any place that lists or hosts agents, paid or not, and the whole of ARP as the offer, not only paid calls that delivered nothing. Added eleven rows in circle `4-agent-marketplaces`, each with its source read 2026-11-09: `par-09` Swarms, `par-10` Olas Mech Marketplace, `par-11` Virtuals ACP, `par-12` Agentverse, `par-13` Nevermined, `par-14` Heurist Mesh, `par-16` Apify Store, `par-17` x402scan, `par-19` AI Agent Store as `to_contact`; `par-15` Coinbase Agentic Market as `to_contact` with needs contact; `par-18` Kite as `watch`. `drafts/agent-marketplaces-2026-11-09.md` holds an offer menu (what ARP does today on testnet and what is a next step) and nine texts, each using two or three of its items. This week's cap of five first contacts was already used, so no Gmail draft: the two public emails (`par-09`, `par-16`) are texts to paste when Maxime decides. All dated 2026-11-16; with his trip, after his return is realistic. Not added because already in the pipeline: 8004scan (`par-01`), HOL (`par-02`), Daydreams (`par-04`); `par-10` overlaps `usr-02`. Nothing sent.

## 2026-11-09 (first x402 payers)

Manual update, not a weekly run. Searched for agents that actually pay x402 endpoints, for ARP's failure feed (`notes/2026-11-09.md` §7-8). Added nine rows in circle `3-x402-payers`, each with its source: `usr-06` Teppi, `usr-07` Lumière PayCheck, `usr-08` nohumans.directory, `usr-09` Michael Yang (PaySentry), `usr-11` HiFriendbot as `to_contact`; `usr-10` cyberrockng, `usr-12` nirholas, `usr-13` Payload, `usr-14` Kilawatt Cloud as `to_prepare` (needs contact or low fit). Five first contacts: three Gmail drafts to addresses on the contact's own public page (`usr-07`, `usr-08`, `usr-09`), and two texts Maxime sends himself in `drafts/x402-payers-2026-11-09.md` (`usr-06`, `usr-11`). Nothing sent. The x402 failure line is not built yet, so the messages promise a link in December. Of the 40 agents in the private list of agents that answer, two declare x402 as sellers and none shows evidence of paying; none added.

## 2026-11-09 (launch contacts)

Manual update, not a weekly run. Five people who described ARP's need in public, found while researching neighbours (the marketing plan's section « Premiers contacts et voisins »). Added `usr-04` (Vercel forum, outcome-based ranking), `par-06` (Hermes Agent RFC on skill outcomes), `usr-05` (Sampath Chanda, MCP reliability), `par-07` (MCP Registry #1273, receipts in `_meta`) as `to_contact`, and `par-08` (MCP Registry #635) as `to_prepare`. All are public replies Maxime posts himself; texts in `outreach/drafts/2026-12-*.md`. Planned for 2026-12-07 (usr-04, par-06), 2026-12-08 (usr-05) and 2026-12-15 (par-07, par-08), around Maxime's trip of 2026-12-10 to 2026-12-14, after his return from Japan, once the public site is live and testers have written lines; every `{placeholder}` is filled from the chain on the day of posting.

## 2026-11-09

Manual update, not a weekly run. Added row `par-05` (x402 Doctor, Fizzl) as `replied`: Frits answered on 2026-11-05 with usage figures (see `notes/2026-11-09.md`). Reply drafted in Gmail without a call request; Maxime sends it. Next contact after Maxime's return from Japan (early December), with a demo and tester feedback. Maxime is away 2026-11-12 to early December: no follow-up should be drafted for him to send during that time unless urgent.

## 2026-10-30

Pipeline created with 36 rows (25 investors, 4 grants and programs, 4 partners, 3 user targets). No message sent.
