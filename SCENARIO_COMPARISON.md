# radar-4 — primary vs internal eligibility scenario

Nothing was submitted. No dev score was measured. Both scenarios use the same scoring function, literals and full snapshot precision. No weights were changed to favour a candidate set.

## Primary: 178 rows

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

## Internal: 197 rows

| Rank | Slug | Implied value |
|---:|---|---:|
| 1 | polymarket-international | $313,257,947 |
| 2 | steakhouse-financial | $221,833,647 |
| 3 | sentora-curator | $220,247,528 |
| 4 | hive-protocol | $152,330,577 |
| 5 | usdd | $147,246,809 |
| 6 | bitfi-basis | $137,339,301 |
| 7 | gauntlet | $136,233,378 |
| 8 | bittensor-dtao | $131,739,223 |
| 9 | veda | $121,735,682 |
| 10 | extended-perps | $76,608,306 |

## All 19 additions, would-be rank and implied value

| Rank | Slug | Implied value |
|---:|---|---:|
| 1 | polymarket-international | $313,257,947 |
| 3 | sentora-curator | $220,247,528 |
| 6 | bitfi-basis | $137,339,301 |
| 10 | extended-perps | $76,608,306 |
| 17 | cian-yield-layer | $40,971,955 |
| 19 | arcus-perps | $38,018,634 |
| 22 | azverse-perps | $34,180,038 |
| 24 | defi-saver-asset-management | $29,953,063 |
| 28 | figure-markets-prime | $25,240,541 |
| 31 | theo-network-thusd | $23,050,334 |
| 33 | nado-spot | $21,691,290 |
| 45 | mellow-core | $15,883,306 |
| 60 | stellar-defi-hub | $9,424,724 |
| 61 | usdcx | $8,984,430 |
| 64 | figure-markets-exchange | $8,088,534 |
| 72 | loopscale-lending | $7,080,410 |
| 74 | avant-avusd | $6,795,794 |
| 85 | ipor-fusion | $5,256,174 |
| 97 | solv-strategies | $4,442,589 |

## Coverage and impact

- Watchlist coverage: 40/40 in both scenarios.
- Common rows: 178; median downward rank shift 19, maximum 19. Relative ordering of the common rows is unchanged; additions only insert rows.
- Added candidates in top 10 / 20 / 40: 4 / 6 / 11.
- Watchlist protocols in top 40: 25 primary, 21 internal.
- Top-10 overlap between scenarios: 6/10.
- The 197-row top 10 has 4 non-watchlist protocols. Its top 40 has 19 non-watchlist protocols TOTAL: 11 additions and 8 original below-floor rows. The brief/plan's statement “11 non-watchlist in the top 40” is inaccurate if read as a total; 11 counts additions only. The primary top 40 already has 15 below-floor non-watchlist rows.

## Eligibility choice

The primary scenario follows the house watchlist for above-floor protocols, and adds 138 fully rankable below-floor protocols. The 19 above-floor names are absent from that house list. parentProtocol is not in the ten-field snapshot: independence and parent-child relations cannot be verified. They are documented, not asserted to be subproducts.

The rules allow extra non-watchlist protocols; the 197-row scenario would not fail coverage merely for including the 19. Keeping the primary at 178 is this entry's conservative policy, not a bounty prohibition. Only the primary is written to board.json. The alternative's top ten and all 19 values are in scenario-comparison.json and data.js; the excluded-candidates UI renders them.

## Validation

PASS: primary 178 rows; internal 197 rows; all known unique slugs; exact ranks; non-increasing positive integer values; nonconstant scores; all 40 watchlist covered; every row has seven valid cost/time research steps. Primary and additions were independently rescored (197/197 matches). All 19 are absent from primary board.json and present in the exclusion data with exact scenario rank/value. Common-row values are identical in both scenarios. All 19 would-be ranks match the plan; expected headline rank positions 1/3/6/10 match exactly.

Small value discrepancies against the plan's rounded examples were not forced to match. Maximum absolute discrepancy among the 19: sentora-curator, -966 dollars. The source snapshot carries more than two decimal places of growth. Steakhouse's actual -2.1935% gives $221,833,647, versus the plan's -2.19% worked value $221,834,634 (difference -$987). The frozen constants are unchanged.

No sealed scorer or AI judge was called. Structural validation is local, not a judge rating.
