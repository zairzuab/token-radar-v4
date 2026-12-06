# Launch Radar — radar-4

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/zairzuab/token-radar-v4/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/zairzuab/token-radar-v4/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

Offline token-launch research dashboard for make.fun token-radar-01. This is a fresh, unsubmitted V4 build. V2 remains untouched. No dev score has been measured.

## Run

Requires Node.js 22.18+; no packages, build step or network access.

    mkdir -p out
    MAKEFUN_OUTPUT_DIR=out node main.ts --input /home/hatch/workspace/makefun/token-radar-01-kit/input/snapshot.json

Open out/dashboard/index.html in a browser. Use clean output directories for validation: the program overwrites its outputs but does not delete unrelated stale files. The --input argument accepts either a JSON file or its containing directory; it defaults to /input/snapshot.json. Output defaults to /output, overridden by MAKEFUN_OUTPUT_DIR or --output. Do not point output at the source directories.

Writes board.json (178 primary rows only), data.js, scenario-comparison.json, dashboard/, screenshots/ and dossier.json. The 197-row scenario uses the same score and constants; the 19 extra candidates remain excluded from the primary board. Program invariants refuse a malformed board before writing it. Exactly three screenshots are required to complete the dossier.

## Model

TVL × frozen sector-shrunk category multiple × dampened growth × category-relative momentum × downside risk × saturating maturity, rounded to positive whole dollars. No chain breadth and no protocol-name premium. Literal constants and all 53 calibration rows are in lib/model.ts and dashboard/app.js. Read dashboard/METHOD.md for the formula, assumptions, exclusions, sector justifications and sensitivity caveats.

Search, category and chain filters, five sort modes, watchlist-only, live-token evidence, excluded-candidate disclosure and protocol detail are available without a server. URL hashes preserve state. Every pre-token detail recomputes its implied value in-page and compares it to board.json. Plans are deterministic category-specific research suggestions, not verified features or reward promises.

## Validation artifacts

VALIDATION_REPORT.md contains the checklist, full kit check output, reproducibility results, V2 comparison, screenshot inventory and limitations. SCENARIO_COMPARISON.md contains the two top tens and every added candidate's hypothetical rank/value. Local output directories and transcript bundles are ignored, never committed.

The kit's pre-submit check is not the sealed artifact scorer or the AI judge. Nothing in this repository claims a judge score. Any publication or submission is a separate human decision. The existing repository history has no drand anchor: init refused its pre-existing .gitkeep root; a future source-bundle route needs human review, while GitHub creation/ownership remain site checks.

## Reproduce the checks

Run main.ts into two separate clean output directories and compare every output file byte for byte. Rebuild the dossier using vendor/makefun-board.ts with text_max_bytes:65536 and compare bytes. From the read-only kit directory, run:

    node cli/makefun.mjs check --kit . --repo /home/hatch/workspace/makefun/token-radar-v4-hermes --transcripts /path/to/transcripts.tar.gz

The genuine Hermes session is harness-recorded. Bundle that session and its required context without reconstructing or editing logs. This build's explicit session selection avoids indiscriminately collecting unrelated sessions from the shared store. The checker notes provider="custom" and no usage rows; the parent must resolve real provider/usage metadata before any future submission rather than invent it.

MIT license. The provided vendor library and LICENSE were copied from the kit; the entrypoint, model, dashboard and screenshots were authored in this build session.

<sub>Entered on [make.fun](https://make.fun/?ref=3jbcqfgw&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
