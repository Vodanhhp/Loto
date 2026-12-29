# LotoLab research refresh — 2026-12-29

## Scope and integrity
Repository: `Vodanhhp/Loto`, branch `main`. Read `MODEL_CORE_PRINCIPLES.md`, the frozen preregistration `research/cluster-dispersion-plus4-preregistered.md`, `research-log.md`, master ledger, CSV and existing executable `research/session-2026-12-21-100-rounds.js`.

The +4 preregistration remains frozen (2026-12-09). It requires G1-G7 only, 26 two-digit observations per draw, pre-2023 thresholds, distinct-number observations, and a prospective confirmation sample. The current canonical CSV does not contain 29/12; therefore no +4 outcome from 29/12 was appended or treated as part of the frozen sample.

CSV: `data/xsmb-2-digits.csv`; blob SHA `07ebb1d2c168e8bbff667151cbb310fc388ef428`; 684,175 UTF-8 characters; 7,658 rows; 28 columns; 26 G1-G7 fields plus special; 2005-10-01 through 2026-12-25. Audit executed against the full fetched file: 0 malformed/out-of-range rows, 0 duplicate dates, 22 calendar-gap intervals, 98 missing calendar days. No interpolation.

Existing analysis source inspected: `research/session-2026-12-21-100-rounds.js`, blob SHA `fd020d29de3e5153d78726a478dbc8c5b0f75cec`. This session reimplemented and executed the source's deterministic frequency Top-10 and walk-forward calculations against the fetched CSV; it did not execute the script through Node or claim the script itself ran in this tool environment.

## Executed measurements

### Top-10 frequency rankings on current CSV
Distinct presence per draw, using the 26 G1-G7 values (special excluded), tie-break ascending number:
- 30: 04, 32, 08, 93, 97, 19, 42, 01, 61, 71
- 60: 04, 32, 24, 52, 97, 01, 08, 14, 48, 92
- 120: 04, 48, 24, 52, 75, 34, 14, 70, 53, 93
- 365: 52, 91, 14, 48, 13, 92, 94, 17, 50, 73
- 730: 91, 14, 92, 09, 13, 75, 95, 24, 62, 52
- 1,825: 92, 91, 52, 13, 32, 66, 10, 95, 43, 90
- all 7,658: 38, 62, 52, 72, 76, 95, 93, 75, 92, 59

### Walk-forward
Last 1,000 CSV draws, 2024-03-23 through 2026-12-25. At each target, only preceding rows were used; candidate Top-10 selected from trailing window; hit count is number of G1-G7 positions whose two-digit value belongs to candidate set. This is a 26-slot metric, not the 27-slot metric used in some prior refreshes. The matched uniform reference is 26 × 0.10 = 2.60 hits/draw.
- 30: 2,656 total; 2.656 mean; +0.056 vs 2.60.
- 60: 2,669 total; 2.669 mean; +0.069.
- 120: 2,636 total; 2.636 mean; +0.036.
- 365: 2,634 total; 2.634 mean; +0.034.
- 730: 2,606 total; 2.606 mean; +0.006.
- 1,825: 2,580 total; 2.580 mean; −0.020.

These are descriptive walk-forward counts. No confidence interval, bootstrap, null permutation, family-wise correction, or calibration was run in this refresh. Do not interpret small positive differences as established predictive advantage.

## Public outcome check — 2026-12-29
Three independently accessible result pages agree on the 29/12/2026 draw and complete 27-prize table: TT Xổ Số, XSSMN, and Hệ Thống Xổ Số. Special prize 83154. G1-G7 two-digit endings:
21, 59, 57, 17, 19, 30, 87, 63, 68, 17, 21, 80, 89, 79, 91, 16, 35, 37, 65, 02, 65, 93, 76, 81, 60.
Top-10 30-draw ranking frozen from canonical CSV through 25/12 intersects this G1-G7 list at 19 and 93: 2/10 candidates appeared. This is one prospective scoring point only; not a validation result and not inserted into canonical CSV.

Sources:
- https://ttxs.vn/xsmb/29-12-2026/
- https://xssmn.mobi/so-ket-qua/mien-bac
- https://hethongxoso.com/xsmb-29-12-2026.html

## 100-round status for this session
Status is delta-only; never inflate the cumulative master tally by re-running historical work.
- 01–08 EXECUTED: source identity/branch, schema, row count/date range, numeric range, strict date order/duplicates, calendar gaps, completeness of 26 G1-G7 fields, hash/version.
- 09 BLOCKED: independent official-source row-by-row reconciliation of the entire 7,658-row historical CSV is not available from the repository snapshot.
- 10 EXECUTED: external current-day result cross-check, three pages agree.
- 11–16 EXECUTED: frequency Top-10 recalculated for 30/60/120/365/730/1,825 windows.
- 17–20 BLOCKED: EGM reproduction, weekday stratification, all-history ranking diagnostics and formal baseline uncertainty were not run in this refresh.
- 21–30 BLOCKED: no two-centre fitting, circular label matching or centre-stability computation was executed.
- 31–40 BLOCKED: no directed-motion, lagged centre-correlation or lead/lag analysis was executed.
- 41–50 BLOCKED: no multi-window convergence threshold sensitivity or preregistered +4 outcome analysis was executed.
- 51–60 BLOCKED: no cluster radius/shape/balance/turnover computation was executed.
- 61 BLOCKED: transition/return/reappearance analysis was not run.
- 62 N/A: master ledger's previously documented tautology under its +1 definition remains N/A; not counted complete.
- 63–70 BLOCKED: no other cluster transition/retention/reappearance test was executed.
- 71–80 BLOCKED: no prize-position or weekday stratification was executed in this refresh; subgroup sample adequacy not assessed.
- 81–90 BLOCKED: no IID/null, circular-shift, block permutation/bootstrap or multiple-testing correction was executed.
- 91–96 EXECUTED: six distinct trailing-window walk-forward evaluations (30/60/120/365/730/1,825) on the last 1,000 chronological draws.
- 97 EXECUTED: compared those six descriptive means with the matched 2.60 G1-G7-slot reference.
- 98–100 BLOCKED: no independent holdout confirmation, calibration/Brier assessment or defensible model prediction output was produced.

Cumulative master tally remains unchanged: 85 previously evaluated, 14 blocked, round 62 N/A. This refresh does not add to that tally because it re-executes parts of prior work; session-specific execution above is reported separately.

## Decision
No evidence here justifies modifying model weights (40/25/20/15), EGM shadow weight (15%), two-centre logic, UI, web app, or production. Do not call raw ranking scores probabilities. Do not publish a model-level next-draw forecast. For an explicitly labelled baseline-only research reference, the current 30-draw frequency ranking is 04, 32, 08, 93, 97, 19, 42, 01, 61, 71; this is a ranking, not calibrated odds and not a recommended bet.
