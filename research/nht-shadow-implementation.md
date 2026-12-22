# NHT shadow implementation

Date: 2026-12-23  
Status: research-only; not connected to production prediction scores.

## Purpose

Expose the exploratory New Heat Transition (NHT) watch list in the heatmap page without changing the official prediction pipeline, model weights, or official picks.

## Frozen operational definition

For each number 00–99 and month index t:

1. Compute the monthly rate as count of appearances in G1–G7 positions divided by the number of draws in that month, multiplied by 100. The special prize is excluded, consistent with the existing heatmap.
2. Compute the current month Z-score against the preceding 12 calendar months only: (current rate - mean of preceding 12 monthly rates) / population standard deviation of those 12 rates.
3. Compute the previous month's Z-score against the 12 calendar months preceding that previous month.
4. An NHT candidate must have current Z >= +1 and previous-month Z strictly between -1 and +1 (neutral).
5. Sort candidates by current Z descending, then number ascending for deterministic ties. Display all eligible candidates; do not pad to 10.

The latest month may be incomplete. The panel shows the raw count and rate per 100 draws to make exposure visible.

## Safety and interpretation

- This is a descriptive shadow panel only. It does not feed prediction scores, rankings, weights, or official picks.
- No production model configuration was changed.
- The historical exploratory advantage previously observed is not a confirmatory result; confidence intervals varied with block length and the candidate selection has not been independently validated.
- The rolling calculation is past-only at each month, avoiding the full-sample look-ahead issue in the original heatmap Z display.
- At least 14 months are required to calculate both the current and previous states with their own 12-month baselines.

## Files

- `index.html`: adds the NHT shadow panel under the monthly heatmap and computes the latest candidate list from existing monthly heatmap data.

## Validation checklist

- Confirmed the panel is only invoked from `renderHeatmap()`.
- Confirmed the calculation uses only `months.slice(index - 12, index)` as the baseline.
- Confirmed no references to prediction functions, production weights, or official pick arrays are added.
- Manual browser verification and full application regression tests remain to be run.
