# radar-4 — methodology and limitations

This radar answers where to begin research, not which token will launch or what profit to expect. An implied value is this entry's own claim, not a traded price, a make.fun claim, a probability, an allocation or a reward estimate. “Records no token” means the snapshot records null market cap, gecko_id and symbol; it is not proof of absence.

## Frozen formula

implied_value_usd = max(1, round(tvl_usd × catMultiple(category) × growthMult × momentumMult × riskMult × maturityMult)). No chain-breadth factor. No protocol-name premiums. Ties break by slug ascending. Every multiplication uses full Number precision; only the final value rounds to whole dollars. Factors displayed in the drawer are rounded for reading, not scoring.

Raw growth is change_7d, or 0 when missing. Clamp it to [-50,150]. Effective growth is that clamp up to 25, then 25 + 25 × sqrt((clamp - 25)/(150 - 25)). Growth multiplier = 1 + 0.6 × effective/100. Momentum uses raw growth minus the frozen category pre-token median, clamped to [-30,60], multiplied by 0.3/100 and added to 1. Missing own growth gives neutral momentum. Category growth needs at least 3 reported pre-token observations, otherwise the overall -6.8243% median (n=340) applies. The 19 observed category medians are literal in app.js; the other 34 categories use the fallback.

Risk is 1 for raw growth >= -20; otherwise max(0.85, 1 - 0.005 × (-20 - rawGrowth)). This uses UNCLAMPED growth. Age is UTC days between listed_at and 2026-11-14; unknown age fills 365 days and is flagged. Maturity = 0.6 + 0.4 × (1 - exp(-max(age,0)/730)). The inherited constant is named maturity_halflife=730; mathematically 730 is an exponential time constant, not a literal half-life.

## Calibration, minimum sample and sector assignments

Usable comparables require mcap_usd > 0 AND tvl_usd > 0. There are 128, not 129. 144 reported market caps reconcile as 128 positive + 15 zero + 1 negative sentinel. Global median ratio G = 0.2138. Token protocols number 416; 342 record no token. The live tab shows the 24 largest positive market caps, a subset of the 128 calibration observations; category details expose the rest by category.

For each category, n counts positive-cap observations and m_c is its median mcap/TVL. A sector pools those observations (not the category medians) to form m_s. If n >= 3, multiple = (n × m_c + 5 × m_s)/(n + 5). If n < 3, ignore m_c and use m_s, or G if no sector data exist. Clamp to [0.05,1.00] and round to four decimals. All ten sectors have observations. All 53 final multiples and counts are frozen literals in app.js and lib/model.ts, never recalibrated at runtime. In particular Risk Curators n=1 does NOT use its 2.9747 single ratio; its multiple is 0.0996. Prediction Market's single 400.2045 ratio is likewise ignored. Six categories hit the 1.00 cap, four the 0.05 floor.

These are the entry's sectors, not DefiLlama sectors:

- lending-credit (n=19, median 0.1686): Lending, CDP, Collateral Markets, Collateral Management, CDP Manager, Uncollateralized Lending, Interest Rate Derivatives. Credit intermediation earns a fee on loans rather than ownership of deposits.
- trading-markets (n=23, median 1.1152): Dexs, Derivatives, Options, Basis Trading, Prediction Market, NFT Marketplace, Options Vault, Synthetics. Volume-driven fee economics can support ratios above deposited assets; final multiple is capped.
- yield (n=15, median 0.1725): Yield, Yield Aggregator, Leveraged Farming, Liquidity Manager, Farm. Fees capture only part of generated yield.
- staking (n=15, median 0.0324): Liquid Staking, Liquid Restaking, Restaking, Staking Pool. Staking fees and receipt-token structures differ from ownership of the underlying deposits; low observed ratios trigger the floor. Token rights still vary by protocol.
- bridges (n=18, median 0.6776): Bridge, Canonical Bridge, Cross Chain Bridge. Cross-chain transfer fees are the shared activity.
- capital-allocation (n=6, median 0.0996): Risk Curators, Onchain Capital Allocator, Indexes. Management and performance fees on AUM motivate a modest multiple. Thin sector; consequential for the watchlist.
- rwa-realworld (n=12, median 0.2398): RWA, Reserve Currency, Algo-Stables, Stablecoin Issuer, Stablecoin Wrapper, Dual-Token Stablecoin, Token Locker. Asset-backed/stable-value structures, but backing assets are not necessarily token-holder equity.
- infrastructure (n=8, median 0.9286): Chain, Decentralized AI, AI Agents, DOR, Anchor BTC, Decentralized BTC, Restaked BTC, Crypto Card Issuer, Privacy. Native network/service assets rather than a simple fee on TVL. This is the least tight grouping: AI, chains, privacy and cards are different businesses. Its prior lifts Chain candidates materially.
- centralized (n=9, median 0.0748): CEX, CeDeFi, OTC Marketplace. Centralized operations; value may sit in equity rather than tokens.
- other (n=3, median 0.1399): Launchpad, Payments, Insurance, Governance Incentives. Residual only: no shared economics; a weak prior, disclosed rather than disguised.

Confidence is displayed, never multiplied. High requires reported growth, reported age, and category n >= 3. Medium means exactly one missing/thin flag. Low means two or more, or n=0. A zero-comparable category cannot earn High just because the sector has observations.

## Candidate accounting and scenario

Primary board = all 40 snapshot watchlist slugs plus 138 below-$50M rankable protocols. Pre-token requires market cap, gecko_id and symbol ALL null. Rankable excludes Bridge, Canonical Bridge, Liquid Staking, Liquid Restaking, Restaked BTC, CEX; names ending in a space and Vn/vn/n.n version marker; whole words wrapped/staked/staking (case-insensitive); and names beginning Binance, Coinbase, Bybit, Kraken, Bitget, OKX, Bitfinex, Gemini. Five staking-name removals: catfee-staking-vault, chiliz-governance-staking, starknet-btc-staking, wemix.fi-staking, zircuit-staking.

Accounting: 758 = 178 ranked + 416 token protocols + 71 above-floor bridge/staking/CEX + 19 above-floor candidates not in the house list + 2 above-floor versioned + 72 below-floor non-rankable (58 category, 9 versioned, 5 staking names). The 71 comprise CEX 27, Liquid Staking 18, Bridge 15, Canonical Bridge 8, Restaked BTC 2, Cross Chain Bridge 1. The two versioned names are aera-v3 and rocketswap-anubis-v2. The dashboard exclusion toggle names all 19 and all 73 other above-floor omissions.

The house rule uses parentProtocol but the snapshot omits it. Reproduction from ten fields yields 60 rather than 40; the gap is these 19 plus the cross-chain bridge circle-gateway. Parent-child status is an inference, NOT verified. This entry follows the house watchlist above the floor; the rules permit extras, so including these 19 would not itself violate eligibility. The internal 197-row scenario receives the same structural self-checks, but is not written to board.json or submitted. No claim is made that the 19 are proven subproducts. The internal scenario inserts the 19 using identical weights: 4 reach top 10, 6 top 20, 11 top 40; watchlist top-40 falls 25 to 21; both cover 40/40. Polymarket International becomes rank 1 on a thin-category sector prior. Would-be values are shown rather than hidden. Primary board remains 178 rows.

Would-be ranks and values below are from the internal 197-row scenario (identical weights, not submitted, not in board.json).

| Slug | TVL USD | Category | Would-be rank | Would-be implied USD |
|---|---:|---|---:|---:|
| polymarket-international | 320193439 | Prediction Market | 1 | 313257947 |
| sentora-curator | 2757585593 | Risk Curators | 3 | 220247528 |
| bitfi-basis | 214934379 | Basis Trading | 6 | 137339301 |
| extended-perps | 96412875 | Derivatives | 10 | 76608306 |
| cian-yield-layer | 280281384 | Yield Aggregator | 17 | 40971955 |
| arcus-perps | 60151458 | Derivatives | 19 | 38018634 |
| azverse-perps | 51982966 | Derivatives | 22 | 34180038 |
| defi-saver-asset-management | 276366296 | CDP Manager | 24 | 29953063 |
| figure-markets-prime | 190506995 | Lending | 28 | 25240541 |
| theo-network-thusd | 138588449 | RWA | 31 | 23050334 |
| nado-spot | 51104757 | Dexs | 33 | 21691290 |
| mellow-core | 232572763 | Onchain Capital Allocator | 45 | 15883306 |
| stellar-defi-hub | 83161634 | Farm | 60 | 9424724 |
| usdcx | 56626077 | Stablecoin Wrapper | 61 | 8984430 |
| figure-markets-exchange | 131265792 | OTC Marketplace | 64 | 8088534 |
| loopscale-lending | 70960213 | Lending | 72 | 7080410 |
| avant-avusd | 94636180 | Onchain Capital Allocator | 74 | 6795794 |
| ipor-fusion | 68250116 | Onchain Capital Allocator | 85 | 5256174 |
| solv-strategies | 56603770 | Onchain Capital Allocator | 97 | 4442589 |

## Assumptions register

A1 snapshot TVL/growth/category/chains/tracking dates are taken as measured, not independently audited. A2 null token fields define the recorded status. A3 transferring traded-token mcap/TVL to pre-token candidates is the core untested assumption. A4 sector grouping is an authored economic prior. A5 k=5, n>=3 and clamps are chosen, not fitted. A6 growth/momentum/risk/maturity weights are inherited robust heuristics, not predictions. A7 neutral fills (growth 0, age 365) are flagged; age fill can favour unknown-age over young protocols. A8 tracking start proxies age, not a verified launch date. A9 parent relationships are inferred and unverified. A10 farm budgets and holds are illustrative, not protocol requirements. A11 category-relative growth is an assumed useful peer signal. A12 records no token never proves absence.

## Sensitivity, not validation of future returns

Built V2/V4 comparison on 178 common protocols, each reranked within that common set: Spearman 0.8185777862, top-10 overlap 4/10 (top tens from the full boards). The plan expected 0.7867; the measured correlation differs by +0.0318777862 and has not been forced to match. Pearson correlation of the original full-board rank numbers is 0.8215561239; that is a different statistic. The major changes are correcting Risk Curators' single-ratio premium, no breadth, and eligibility exclusions. Exact build comparison is recorded separately in the repository's VALIDATION_REPORT.md. Full snapshot precision can differ slightly from the plan's rounded worked values.

Audit factor ablations (Spearman vs frozen): no growth 0.9978, no momentum 0.9992, no risk 0.9998, no maturity 0.9946, flat global category multiple 0.7499. Flat calibration moves 129/178 by >10 ranks; maturity moves 10, growth 4, momentum 1, risk 0. Calibration is the model; weekly factors make modest adjustments.

Alternative sector audit: no sectors 0.8138 (104 move >10, top-10 overlap 8); infrastructure/other to global 0.9749 (11 move >10, overlap 8; Hive and Noble leave); split spot/derivatives 0.9994 (none move >10, overlap 10); allocation merged with credit 0.9904 (22 move >10, overlap 9). These are stated sensitivities, not changes to the frozen build or fits to reward outcomes.

Survivorship and selection: the $5M TVL snapshot floor misses smaller and failed projects; traded-token observations represent survivors. TVL may be recursive, volatile or custodial and is not revenue or token-holder equity. A single seven-day sample is noisy. The model cannot infer fees, users, audits, teams, future issuance, token rights, programme availability or reward probability. A deterministic rerun is reproducible, not a forecast test.

## Seven-step farm research

Plans are deterministic category templates, not discovered protocol features. Branches cover all 30 primary categories and fail loudly on unknown categories. Budgets: TVL >= $5B → $250, >= $1B → $150, >= $100M → $100, else $50. Holds: age <180 days →60 days; <365 →45 days; otherwise 30; unknown age →30.

1. Fresh wallet; seed offline; under $3 gas; 5 min.
2. VERIFY official docs: action exists, prerequisites, and any points/airdrop programme; no fee to read; 15 min.
3. Category-specific suggested action; capital plus $4–$8 gas; 15 min setup. Explicitly flagged suggested — verify against official docs before acting.
4. One documented qualifying action/week, if supported; about $2 gas and 10 min/week.
5. Hold the illustrative capital for the required days; stop if research invalidates the premise.
6. Claims only from official published links; never pay to claim; no fee to check; 10 min.
7. Farm log; nothing but the log; 5 min.

Active time totals 50 min plus 10 min/week; calendar duration is the hold, not active labour. Capital is at risk, not a fee. Gas excludes spread, losses, approvals beyond estimates and exit costs. Insurance premiums, payments, card spending and market losses may consume the budget rather than leave a recoverable position; do not assume principal comes back.

These steps are suggested research and experimentation, not verified protocol features. Check the protocol's official documentation before acting. Capital figures are illustrative estimates for sizing a position, not the protocol's requirements. Farming does not guarantee an airdrop or any reward.
