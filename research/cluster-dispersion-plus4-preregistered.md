# Preregistered prospective test: cluster expansion vs contraction at +4

Status: protocol frozen on 2026-12-09. No prospective outcomes have been observed or analyzed yet.

## 1. Hypothesis

For a number belonging to a two-segment circular cluster on draw date t, membership in a cluster whose width is expanding is associated with a higher probability that the number appears in the 26 G1-G7 two-digit results exactly four draws later, compared with membership in a contracting cluster.

This is a predictive association hypothesis, not a causal claim.

## 2. Frozen data and feature definitions

- Use the same public XSMB two-digit CSV source used in the prior studies. Keep only valid completed draws with 26 integer values from 00 to 99 (G1-G7); exclude the special prize.
- Freeze the existing two contiguous circular-segment fit minimizing within-segment SSE. For each draw, order the two segments by width (narrower, wider), exactly as in the existing dispersion scripts. Width is RMS circular distance from member values to that segment's circular center.
- For each rank (narrower/wider), calculate delta width = current width minus the width of the same rank in the immediately preceding draw. This is a rank-matched width change, not a claim that the physical cluster identity is tracked through time.
- Use the already learned pre-2023 thresholds without refitting: delta-width Q25 = -1.0758 and Q75 = +1.1337. A cluster is **contracting** when delta width <= -1.0758, **expanding** when delta width >= +1.1337, and otherwise **neutral**. Neutral observations are excluded from the primary expanding-versus-contracting contrast.
- An observation is one distinct number in one cluster on one anchor draw. Duplicate occurrences of a number within the same draw/cluster count once.
- Outcome: hit=1 if that number occurs at least once in the 26 G1-G7 values exactly four completed draws after the anchor draw; otherwise hit=0. Do not use calendar-day offsets.

## 3. Prospective boundary and sample size

- The historical file available to this protocol ends on 2026-12-08. The first eligible anchor is the first completed draw strictly after 2026-12-09 for which all required preceding data are available.
- Collect 500 consecutive eligible anchor draws. Do not stop early for a favorable or unfavorable result. An anchor is eligible only when its +4 outcome is available and all required input draws are valid.
- First 200 eligible anchors are the calibration segment. The following 300 eligible anchors are the untouched confirmation segment. Do not inspect confirmation outcomes until all 300 are complete.
- No interim significance testing, threshold adjustment, subgroup selection, or early stopping.

## 4. Primary endpoint and test

- In the 300-anchor confirmation segment, calculate each number's hit rate among its expanding observations and among its contracting observations.
- Include a number in the primary average only if it has at least 10 expanding and at least 10 contracting observations in confirmation.
- For each eligible number calculate (expanding hit rate - contracting hit rate); the primary effect is the unweighted mean of these differences across eligible numbers. Equal weighting prevents high-frequency numbers from dominating.
- Estimate uncertainty with a moving-block bootstrap over chronological anchor dates, preserving all observations from a sampled date together. Primary block length: 30 consecutive eligible draw dates; 5,000 replicates; fixed seed 20261209. Also report 60- and 90-date block-length sensitivity intervals, without replacing the primary analysis.
- Report the point estimate in percentage points, two-sided 95% interval, eligible number count, and the expanding/contracting sample sizes. No other horizon or cluster feature is a confirmatory endpoint.

## 5. Frequency baseline and predictive-value guardrail

- For every anchor date, calculate each number's baseline frequency using only the 365 completed draws immediately preceding that anchor. The target outcome remains the exact +4 draw.
- In the first 200 calibration anchors only, fit a predeclared logistic model with number fixed effects, the rolling 365-draw frequency, and one indicator for expanding versus contracting membership (neutral observations omitted). Freeze all coefficients before opening confirmation outcomes.
- On the 300 confirmation anchors, compare the frozen frequency-only baseline with the frozen frequency-plus-expansion model using Brier score and log loss on the same eligible number-date observations. Report the paired difference and a 30-date moving-block bootstrap interval. If a model cannot be fit because of separation or insufficient data, record that failure; do not substitute a different model after seeing confirmation data.
- As a descriptive operational check, report top-10 hit coverage for both frozen models on each +4 target draw. Do not tune the top-k or coefficients on confirmation data.

## 6. Decision rule for the LotoLab prediction model

The feature is **not eligible for integration** unless all of the following hold on the untouched confirmation segment:
1. The primary expanding-minus-contracting effect is positive and its two-sided 95% block-bootstrap interval excludes zero.
2. The point estimate is at least +1.0 percentage point (minimum practical effect fixed before prospective collection).
3. The frequency-plus-expansion model improves Brier score versus the frequency-only baseline, with a paired 95% block-bootstrap interval for (expanded model - baseline) entirely below zero; log loss must not materially deteriorate.
4. Top-10 coverage is not worse than the baseline.
5. Data-quality checks pass and the result is not driven by a small subset of numbers or a single short time block.

If any condition fails, the feature remains research-only. Even if all conditions pass, integration requires a separate review and a shadow-mode evaluation; this protocol itself does not authorize changing prediction weights, candidate count, or displayed numbers.

## 7. Integrity and reporting

- Keep the thresholds, horizon (+4), outcome, sample size, split, baseline window (365 draws), metrics, bootstrap settings, and decision rule unchanged.
- Record source CSV blob SHA, first/last draw dates, valid draw count, script commit, and all exclusions in the final report.
- If the source schema or draw completeness rule changes, pause and document the deviation before analysis; do not silently adapt the protocol.
- Historical 2023-2026 results are hypothesis-generating only and are not part of the prospective confirmation sample.
- The +4 effect discovered among 15 exploratory comparisons is subject to selection bias. This prospective test is the first attempt to confirm it; until it completes, do not feed the feature into prediction.

## 8. Current status

As of 2026-12-09, no future +4 outcomes are available in the frozen source data. This is a preregistration only, not a completed prospective test. The prediction model and its weights, candidate count, and candidate list remain unchanged.
