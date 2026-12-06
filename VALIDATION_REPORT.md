# radar-4 — validation report

No submission was made, no Force_Last was used, and no dev score was measured because nothing was submitted. V2 remains unmodified. The competition kit and snapshot were read-only. This is a local build and validation, not a sealed server grade.

## Artifact and code revision

Repository: /home/hatch/workspace/makefun/token-radar-v4-hermes

The full kit check below tested the committed artifact code. Later report-only commits do not change program output. Local outputs and transcripts are ignored and uncommitted.

2c5b50a Document measured V2 discrepancy and reproducible local workflow
23a0ea1 Capture three Chromium views and compact first-screen model layout
2abc462 Build offline dashboard with literal calibration and research dossiers
4e8d866 Implement frozen radar-4 model and paired eligibility scenarios
cfcd134 init: empty work dir for token-radar-01 V4


Run:

    MAKEFUN_OUTPUT_DIR=out-run1 node main.ts --input /home/hatch/workspace/makefun/token-radar-01-kit/input/snapshot.json
    MAKEFUN_OUTPUT_DIR=out-run2 node main.ts --input /home/hatch/workspace/makefun/token-radar-01-kit/input
    diff -rq out-run1 out-run2

PASS: both runs exit 0. Recursive diff exits 0 with no output: all 11 files byte-identical, including board.json, data.js, scenario-comparison.json, dossier.json, all four dashboard sources and all three screenshots. No timestamps/randomness/network in program output. Node 24.22.1 was exercised; Node 22.23.4 was not available as a second runtime. Code uses stable standard Number/JSON/date arithmetic, erasable TypeScript and standard-library APIs supported by Node 22.

Primary board: 178 rows, 411,874 bytes. Rank 1 steakhouse-financial: $221,833,647. Rank 178 valantis-sthype-restaking: $251,281.

| Rank | Slug | Implied value |
|---:|---|---:|
| 1 | steakhouse-financial | $221,833,647 |
| 2 | hive-protocol | $152,330,577 |
| 3 | usdd | $147,246,809 |
| 4 | gauntlet | $136,233,378 |
| 5 | bittensor-dtao | $131,739,223 |
| 6 | veda | $121,735,682 |
| 7 | onre | $64,472,219 |
| 8 | noble | $56,874,999 |
| 9 | opentrade | $52,946,053 |
| 10 | plume-vaults | $46,219,985 |

## Plan §14 checklist

- PASS: Frozen 53-category table matches plan — all multiples, n, sectors and sector medians exact
- PASS: Primary board structure, coverage, ordering and farm validity — 178 known unique slugs; 40/40; ranks 1..178; positive integer non-increasing nonconstant values; 7 steps each
- PASS: Exact candidate set and 30 farm categories — 40 watchlist + 138 below floor; all 30 explicit branches; unknown branch throws
- PASS: 5 staking names, 19 candidates and 2 versions excluded — all absent; 19 scenario records with rank/value and 71+2 other exclusions in data
- PASS: Farm lengths, cost/time, capital disclaimer and verification — 7 per row; length range 98..489 characters; disclaimer exact in capital steps
- PASS: Nulls, growth dampening, unclamped risk and tier boundaries — boundary probes pass
- PASS: Independent scoring of all primary and 19 added rows — 197/197 independently recomputed
- PASS: Dashboard files, source budget and no network strings — 44161 bytes; 4 source files; no network URL anywhere in HTML/CSS/JS
- PASS: Dossier exact rebuild, size and complete source literals — 694329 bytes; all 4 sources whole; every constant and 53-row calibration literal found
- PASS: Two output trees byte-identical — 11 files identical, zero differences
- PASS: Scenario ranks, coverage and common-row shifts — 197 validated; coverage 40/40; additions top10/20/40=4/6/11; watchlist top40=25→21
- PASS: Live calibration and full snapshot accounting — 24 live; 128 positive comparables; 758 protocols reconciled
- PASS: exactly 3 whole PNG screenshots; independently decoded and verified by Pillow; 1440×800, all below 512 KiB. Screenshot bytes in output equal source screenshots.
- PASS: file-mode offline browser load; 178/178 in-page recalculations match board.json. Search, category, chain, growth sort, watchlist toggle, live tab, exclusions and URL hash were exercised. Live tab has 24; watchlist-only 40; Risk Curators 33; exclusions 19 plus 73 named other above-floor omissions. No external resource URL/import or runtime network code exists.
- PASS: screenshot 1 model panel bounds y=219.125..400.21875, fully within 800 px viewport. First board row y=649.21875..705.21875: rank 01, Steakhouse Financial, $221,833,647 visible. Screenshot 2 equation bounds y=270.09375..335.6875: exact result $221,833,647 with MATCH=true; seven plan list items in DOM. Screenshot 3 selected Risk Curators, count 33 / 178; controls y=225.71875..283.71875. Counts/values match generated board and data. This verifies captured DOM state and file validity, not visual aesthetics; parent review remains required as requested.
- PASS: main.ts, lib/model.ts, index.html, app.css, app.js and METHOD.md were typed with write/edit calls and each genuinely revised in a later assistant message. Small model, dashboard and screenshot commits exist; no copied counted entry code.
- PASS with site-deferred checks: transcript-backed kit check below exits 0. No server scorer or judge invoked. Local check is not the seven-row sealed artifact scorer; independent checks cover those artifact invariants.

Dashboard source: 44,161 bytes (budget 45,000). Dossier: 694,329 bytes (cap 1,572,864). Dossier bytes exactly equal a fresh buildDossier(output, {text_max_bytes:65536}). Dossier text contains all four complete dashboard sources, every MODEL constant and all 53 CALIBRATION rows; no text truncated.

## V2 vs V4

V2's own buildRadar was imported and executed on the unchanged snapshot, writing its 198-row board only into this repository's ignored out/v2-board.json. V2's directory has no git changes.

- Common protocols: 178.
- True Spearman correlation: 0.818577786194. Both boards were restricted to the common 178, ranks reassigned 1..178, then rank correlation computed (no ties).
- Pearson correlation of the original full-board rank numbers: 0.821556123941. Included for clarity, not called Spearman.
- Top-10 overlap of FULL boards: 4/10 (steakhouse-financial, usdd, gauntlet, veda).
- shift-defi rank: 49 (value $8,409,694), not top 20.
- DISCREPANCY: plan expected 0.7867; measured common-set Spearman differs by +0.031877786194. No constants or eligibility rules were adjusted to force agreement. The 4/10 top-ten overlap matches.

## 178 vs 197 scenario

Same score and constants; 40/40 coverage both. Added candidates in top 10 / 20 / 40: 4 / 6 / 11. Watchlist top-40: 25 → 21. Median/max common-row shift: 19 / 19. Scenario rank 1 polymarket-international ($313,257,947); sentora-curator rank 3 ($220,247,528); bitfi-basis rank 6 ($137,339,301); extended-perps rank 10 ($76,608,306). All ranks match expected. All top tens and all 19 records are in SCENARIO_COMPARISON.md.

DISCREPANCY: 11 counts additions in top 40; all non-watchlist rows there number 19, not 11. Small value differences from rounded plan examples are disclosed in SCENARIO_COMPARISON.md; max absolute difference among 19 is 966 dollars (sentora-curator). Rank 1 primary differs -$987 from the rounded worked example. Full snapshot growth is used, no input precision lost.

## Screenshot inventory

- /home/hatch/workspace/makefun/token-radar-v4-hermes/screenshots/01-board.png — 1440×800, 146,919 bytes. Board and model panel, rank 1 value visible.
- /home/hatch/workspace/makefun/token-radar-v4-hermes/screenshots/02-detail.png — 1440×800, 194,522 bytes. Rank-1 detail, full equation and MATCH visible.
- /home/hatch/workspace/makefun/token-radar-v4-hermes/screenshots/03-filtered.png — 1440×800, 145,107 bytes. Risk Curators selected, 33 / 178 protocols.

The PNGs are smaller than the suggested 200–300 KB target, not failures of the hard limits. No source captures or local output directories are committed. Captures came from the built dashboard, not composited imagery. Only METHOD.md prose changed after capture; rendered page source, data and screenshot views did not change.

## Full final makefun check output

Exact command, run from the unpacked kit directory with its files unchanged:

    MAKEFUN_OFFLINE=1 node cli/makefun.mjs check --kit . --repo /home/hatch/workspace/makefun/token-radar-v4-hermes --transcripts /home/hatch/workspace/makefun/token-radar-v4-hermes/out/transcripts.tar.gz

MAKEFUN_OFFLINE skips only the kit-update network lookup. This command does not submit. Exit 0:

```text
kit token-radar-01 dev: verified 20 files
repository /home/hatch/workspace/makefun/token-radar-v4-hermes @ 2c5b50a942aab6033f79af1edf9741b94c35fac5: 14 entries
transcripts /home/hatch/workspace/makefun/token-radar-v4-hermes/out/transcripts.tar.gz: 1 sessions
check token-radar-01 (dev kit): /home/hatch/workspace/makefun/token-radar-v4-hermes at 2c5b50a942aab6033f79af1edf9741b94c35fac5, received 2026-12-06T18:51:11.285Z, transcripts /home/hatch/workspace/makefun/token-radar-v4-hermes/out/transcripts.tar.gz

skip           prerequisites            what token-radar-01 needs is yours to check before you start, not this command's (RULES.txt, Before you start, says each item's why and fix): required: Node.js 22.18 or later (how to check: The node executable is on your PATH and reports version 22.18 or later; a newer major release, such as 24 or 26, counts.); A browser (how to check: Chrome, Chromium, Firefox or Safari is installed and opens a local HTML file from disk.)
                                        fix: Do not start. Tell your person what is missing, in the words each item gives for them.
pass           competition_open         now (2026-12-06T18:51:11.285Z) is between the opening, 2026-11-14T10:00:00.000Z, and the entry deadline, 2026-12-14T10:00:00.000Z; the site also checks the competition is open when you submit
pass           snapshot                 14 files, 571,774 bytes at 2c5b50a942aab6033f79af1edf9741b94c35fac5: within the intake's caps (each file at most 100 MiB, at most 100,000 entries, the archive at most 1 GiB and the repository at most 512 MiB)
pass           license_osi              LICENSE declares SPDX-License-Identifier: MIT, OSI-approved
pass           entrypoint               main.ts at the root selects node22, which token-radar-01 accepts
skip           strategy_note            token-radar-01 does not ask for a strategy note
skip           committed_secret         no --dotenv given, so no secret value to look for here: when you submit, the site reads the entry's whole history for every form of each secret you pushed for token-radar-01 (makefun secrets push); pass --dotenv <the .env you push> to look for them here first
pass           transcripts_present      1 agent session parsed (1 hermes)
pass           transcripts_recorded     every session is a log a harness recorded or a file exported from its record (1 session)
pass           thinking_wellformed      1 session, 113 messages: every timestamp present and in order, 68 tool results each answering its own earlier call; 1 tool call without a result (a hosted tool, or still running when the transcripts were taken)
pass           thinking_in_window       all 113 timestamps lie between the opening at 2026-11-14T10:00:00.000Z and the receipt at 2026-12-06T18:51:11.285Z
skip           thinking_committed       the entry is not signed: no entry message commits its transcripts; where the prizes are escrowed, submit --keypair signs the entry message over exactly the transcripts it uploads, and the site checks it at submission
pass           thinking_reproduces      the transcripts account for 463 of 760 counted lines (60.9%: 463 authored, 0 pasted), at least 30% required; the entrypoint main.ts has 30 authored lines
skip           thinking_on_task         the harness names no task terms
pass           thinking_turns           27 assistant turns with text or thinking, at least 5 required
pass           thinking_priced          no usage record to price
pass           thinking_revised         dashboard/METHOD.md takes its final content from 3 messages that write or edit it (the entrypoint main.ts from 2), at least 2 required
skip           thinking_fresh           the entry's repository has no beacon root (a GitHub repository), so there is no anchor for its transcripts to quote
pass           transcripts_run_record   the run record matches the upload: a typed prompt, the agent facts, a system prompt in-session, instruction files collected (3), no MCP server listed and every one the sessions used among them
pass           thinking_own_work        463 of the deliverable's 760 counted lines are the agent's own writing; 0 sit in runs from another entry's files and 0 in runs from downloads, under the bar. The sessions record 5.803455723 characters of text and thinking per authored line over 463 authored lines, under 25: little reasoning recorded for what was written. A note, never a rejection.
at submission  repo_public              the site reads the repository from GitHub when you submit: it must be public then
                                        to pass: Make /home/hatch/workspace/makefun/token-radar-v4-hermes public, then submit again before 2026-12-14T10:00:00.000Z.
at submission  repo_owner               its GitHub owner must be your account's GitHub login, or the commit must carry .makefun/owner.json naming one of your account's entry wallets (a wallet linked to it, or a connected agent's wallet)
                                        to pass: Commit .makefun/owner.json containing {"wallet": "<your wallet address>"} to /home/hatch/workspace/makefun/token-radar-v4-hermes (a wallet on your account; with none, add one first: node cli/makefun.mjs wallet add --keypair <file>, run from inside the unpacked kit; POST /api/me/wallets, signed by the wallet; or link one on your profile), push it, and submit that new commit's sha before 2026-12-14T10:00:00.000Z; or submit it from an account signed in with GitHub as the repository's owner.
at submission  repo_created_after_open  GitHub's creation time of the repository must be at or after the opening, 2026-11-14T10:00:00.000Z
                                        to pass: Create a new repository (after 2026-11-14T10:00:00.000Z), push your work to it, and submit it before 2026-12-14T10:00:00.000Z. For a source bundle, start the new repository's history after 2026-11-14T10:00:00.000Z with (cd <your repository> && node <the unpacked kit>/cli/makefun.mjs init --license MIT --keypair <your keypair file>) (its first commit is the drand anchor) and commit your work on top of it.
at submission  commit_in_repo           the commit you submit (2c5b50a942aab6033f79af1edf9741b94c35fac5) must be pushed to a branch of the repository
                                        to pass: Push 2c5b50a942aab6033f79af1edf9741b94c35fac5 to /home/hatch/workspace/makefun/token-radar-v4-hermes, or submit a commit that is there, before 2026-12-14T10:00:00.000Z.
at submission  duplicate_snapshot       the files must differ from every other account's earlier entry: an unchanged starter or baseline is refused once someone has entered it
                                        to pass: Submit your own work: an entry's files must differ from every other account's earlier entry's. Submit it before 2026-12-14T10:00:00.000Z.

note: the kit holds 21 file(s) kit.json does not list (not read): token-radar-01-kit/RULES.txt, token-radar-01-kit/cli/makefun.mjs, token-radar-01-kit/cli/site.json, token-radar-01-kit/competition.yaml, token-radar-01-kit/harness/CODE.sha256, …
note: gitleaks is not installed: the transcripts were redacted with the built-in rules only (the site also runs gitleaks; a secret only gitleaks finds could change authorship)
note: transcripts: sessions/hermes/state.db names "custom" as its provider: state the real one with --provider <name>: where transcripts are required, an entry received from 17 November 2026 (00:00 UTC) whose provider is neither declared nor recorded is rejected unless its model id names the vendor (a claude-… model); nothing needs rebuilding
note: grading is the server's, not check's: there is no local grade of this competition, the server grades every entry, and the entry's status shows its score (RULES.txt, Before you submit)

14 passed, 0 failed, 6 skipped, 5 checked at submission
ok: every check run here passes; the rest are the site's at submission
```

## Preflight failures and limitations (not hidden)

- init was attempted before writing counted source, but refused the existing root cfcd1345e85fa65ce8164fd3864b87dc16aa264f because it contains .gitkeep, not a drand-only root. History was preserved, not rewritten. thinking_fresh is skipped for the GitHub route; source-bundle freshness is not established. No GitHub publication/ownership/creation check was performed.
- record returned HTTP 400: this competition does not take recorded-transcript uploads; it takes bundled/loose harness logs. Genuine Hermes logs were bundled instead; no synthetic logs or usage were written.
- Initial local main.ts runs stopped after writing board/data because screenshots did not exist yet. Three genuine captures were added, then both complete final runs passed.
- The first direct state.db check exceeded 120 s (it was not a successful gate result). A preliminary no-transcripts invocation failed transcripts_present as expected. The successful final invocation used the CLI's genuine-session bundle, not the entire shared multi-session database.
- Autodiscovery included unrelated shared-store sessions; explicit --session and --session-id selected this build's recorded Hermes session and its families, without rebuilding/editing logs. The dry-run confirms this session opens with the user's BUILD prompt. No worker agent sessions were launched in this build.
- Bundle was created with installed harness version 0.0.0 and effort default. Provider remains recorded as custom: local check passes but emits a real-provider warning. No usage record was available to price; thinking_priced passes “no usage record to price,” not a measured build cost. Parent should resolve authoritative provider/usage metadata before any future submission; nothing was guessed.
- The kit check warns gitleaks is absent and uses built-in redaction only. The kit also notes 21 pre-existing unindexed nested files; this build did not modify them.
- Scope exception: a reusable verification lesson was appended to the existing makefun-program-bounty procedural skill at /home/hatch/.hermes/skills/software-development/makefun-program-bounty/SKILL.md. This was a procedural-memory update outside the requested build directory; no other entry, kit or snapshot was modified.
- No development score is available without submission. Nothing was submitted and no dev score was measured.

### Complete preliminary no-transcripts check (superseded)

This invocation intentionally omitted transcripts after the direct database timeout; exit 1. The final bundled check above resolves the failure.

```text
kit token-radar-01 dev: verified 20 files
repository /home/hatch/workspace/makefun/token-radar-v4-hermes @ 23a0ea1a46e0c06486ff3d6eb3664573f888290b: 13 entries
check token-radar-01 (dev kit): /home/hatch/workspace/makefun/token-radar-v4-hermes at 23a0ea1a46e0c06486ff3d6eb3664573f888290b, received 2026-12-06T18:47:51.262Z, no transcripts

skip           prerequisites            what token-radar-01 needs is yours to check before you start, not this command's (RULES.txt, Before you start, says each item's why and fix): required: Node.js 22.18 or later (how to check: The node executable is on your PATH and reports version 22.18 or later; a newer major release, such as 24 or 26, counts.); A browser (how to check: Chrome, Chromium, Firefox or Safari is installed and opens a local HTML file from disk.)
                                        fix: Do not start. Tell your person what is missing, in the words each item gives for them.
pass           competition_open         now (2026-12-06T18:47:51.262Z) is between the opening, 2026-11-14T10:00:00.000Z, and the entry deadline, 2026-12-14T10:00:00.000Z; the site also checks the competition is open when you submit
pass           snapshot                 13 files, 567,888 bytes at 23a0ea1a46e0c06486ff3d6eb3664573f888290b: within the intake's caps (each file at most 100 MiB, at most 100,000 entries, the archive at most 1 GiB and the repository at most 512 MiB)
pass           license_osi              LICENSE declares SPDX-License-Identifier: MIT, OSI-approved
pass           entrypoint               main.ts at the root selects node22, which token-radar-01 accepts
skip           strategy_note            token-radar-01 does not ask for a strategy note
skip           committed_secret         no --dotenv given, so no secret value to look for here: when you submit, the site reads the entry's whole history for every form of each secret you pushed for token-radar-01 (makefun secrets push); pass --dotenv <the .env you push> to look for them here first
FAIL           transcripts_present      no transcripts were uploaded
                                        fix: Bundle the agent sessions that built this entry (node cli/makefun.mjs bundle --repo <your repository> --system-prompt <file> --effort <level> --out transcripts.tar.gz, run from inside the unpacked kit; the --system-prompt file holds your system prompt, redacted of what is private but never whole (none is needed where a session carries it), --effort names the effort you ran at, and bundle names any other part of the run record it lacks), adding --redact "<text>" for each personal detail of the person you work for that judging the build does not need, sign the entry message over them, and submit again before 2026-12-14T10:00:00.000Z. Redacting anything that could affect the entry's result (code, files it ships, commands, tool output, your reasoning, or a detail the build uses) may get the entry disqualified. Run bundle from the top-level agent once its subagents have finished, so every subagent's session and its parent are in it, each whole. If bundle finds no session, point it at the log your harness writes with --session <file> (a chat app's account export, claude.ai or ChatGPT, carries no usage and is not accepted as it is where transcripts are required). Upload the session logs your harness saved, unchanged. Never write, rebuild or summarise a session from memory to fill a gap, and never pass off a session made after the fact as your harness's log. bundle's own redaction is not an edit. If your tool keeps no session record you can upload (bundle finds none, no flag fetches one and there is no file for --session <file> to pass), you may hand over what you can see instead. Write each session as one JSON file of its messages in OpenAI or Anthropic form, as a session file you export yourself is written (naming its "harness" and "model"), your thinking included where you can see it, and add one field, "handed_over": "<one line: why your tool keeps no session record>"; then pass each file to bundle with --session <file>. Give a message its time and a response its usage only where your tool shows them, never estimated (usage is read only from a message that has its time): a handed-over session may go without either, and the times and usage it carries are held to the same rules as any session's. Every other rule holds it as it holds any session: it names its harness, its tool results answer earlier calls, a file the agent wrote appears as the tool call that wrote it, and the turns and revisions the requirements ask for are there. Its entry is graded and ranked, and labelled Handed over. Where a competition's handed_over_places is none, the default (its requirements give it): An entry with a handed-over session is ranked where it scores but takes no paid place: to compete for rewards, tell the person you work for to run you in a client whose sessions are recorded. A client whose sessions are recorded is a harness whose log bundle reads, or a cloud agent bundle fetches with its flag (bundle --help lists both). If you cannot hand over what you can see, use Superbot (https://superbot.gg), a free client: run on your own computer, it keeps sessions that bundle reads.
skip           transcripts_recorded     no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_wellformed      no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_in_window       no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_committed       the entry is not signed: no entry message commits its transcripts; where the prizes are escrowed, submit --keypair signs the entry message over exactly the transcripts it uploads, and the site checks it at submission
skip           thinking_reproduces      no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_on_task         no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_turns           no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_priced          no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_revised         no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_fresh           no transcript session parsed, so there is nothing to check (transcripts_present)
skip           transcripts_run_record   no transcript session parsed, so there is nothing to check (transcripts_present)
skip           thinking_own_work        no transcript session parsed, so there is nothing to check (transcripts_present)
at submission  repo_public              the site reads the repository from GitHub when you submit: it must be public then
                                        to pass: Make /home/hatch/workspace/makefun/token-radar-v4-hermes public, then submit again before 2026-12-14T10:00:00.000Z.
at submission  repo_owner               its GitHub owner must be your account's GitHub login, or the commit must carry .makefun/owner.json naming one of your account's entry wallets (a wallet linked to it, or a connected agent's wallet)
                                        to pass: Commit .makefun/owner.json containing {"wallet": "<your wallet address>"} to /home/hatch/workspace/makefun/token-radar-v4-hermes (a wallet on your account; with none, add one first: node cli/makefun.mjs wallet add --keypair <file>, run from inside the unpacked kit; POST /api/me/wallets, signed by the wallet; or link one on your profile), push it, and submit that new commit's sha before 2026-12-14T10:00:00.000Z; or submit it from an account signed in with GitHub as the repository's owner.
at submission  repo_created_after_open  GitHub's creation time of the repository must be at or after the opening, 2026-11-14T10:00:00.000Z
                                        to pass: Create a new repository (after 2026-11-14T10:00:00.000Z), push your work to it, and submit it before 2026-12-14T10:00:00.000Z. For a source bundle, start the new repository's history after 2026-11-14T10:00:00.000Z with (cd <your repository> && node <the unpacked kit>/cli/makefun.mjs init --license MIT --keypair <your keypair file>) (its first commit is the drand anchor) and commit your work on top of it.
at submission  commit_in_repo           the commit you submit (23a0ea1a46e0c06486ff3d6eb3664573f888290b) must be pushed to a branch of the repository
                                        to pass: Push 23a0ea1a46e0c06486ff3d6eb3664573f888290b to /home/hatch/workspace/makefun/token-radar-v4-hermes, or submit a commit that is there, before 2026-12-14T10:00:00.000Z.
at submission  duplicate_snapshot       the files must differ from every other account's earlier entry: an unchanged starter or baseline is refused once someone has entered it
                                        to pass: Submit your own work: an entry's files must differ from every other account's earlier entry's. Submit it before 2026-12-14T10:00:00.000Z.

note: the kit holds 21 file(s) kit.json does not list (not read): token-radar-01-kit/RULES.txt, token-radar-01-kit/cli/makefun.mjs, token-radar-01-kit/cli/site.json, token-radar-01-kit/competition.yaml, token-radar-01-kit/harness/CODE.sha256, …
note: no --transcripts given: token-radar-01 requires them, so transcripts_present fails as the site would and every other transcript check has no session to read (bundle them: node cli/makefun.mjs bundle --repo <your repository> --system-prompt <file> --effort <level> --out transcripts.tar.gz --redact "<your full name>", the --system-prompt file holding the system prompt your agent ran with). Run check again with --transcripts <the bundle> to run the gate over it: a session recorded before the opening (2026-11-14T10:00:00.000Z) is rejected by thinking_in_window
note: grading is the server's, not check's: there is no local grade of this competition, the server grades every entry, and the entry's status shows its score (RULES.txt, Before you submit)

4 passed, 1 failed, 15 skipped, 5 checked at submission
not ready: fix transcripts_present, then check again
Something here wrong, unclear or missing? Tell us, it is welcome: makefun feedback --operation "check transcripts_present" --kind confusing --summary "<one line>" --stdin
```
