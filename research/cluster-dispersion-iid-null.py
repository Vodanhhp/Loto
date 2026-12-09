#!/usr/bin/env python3
"""IID-uniform null simulation for cluster expansion vs contraction at +4.

Usage: python research/cluster-dispersion-iid-null.py [replicates=500] [draws=1427] [seed=404000]
Requires numpy and numba. Each synthetic draw contains 26 independent integers 00..99.
Uses the same circular two-segment minimum-SSE fit, narrow/wide ordering,
frozen pre-2023 delta-width cutoffs, per-number equal-weight contrast, and
within-cluster deduplication as the historical dispersion study.

This is a diagnostic IID null, not a realistic lottery generator or prospective
confirmation. It does not preserve empirical number frequencies or time dependence.
"""
import json
import sys
import numpy as np
from numba import njit

REPS = max(1, int(sys.argv[1])) if len(sys.argv) > 1 else 500
DRAWS = max(10, int(sys.argv[2])) if len(sys.argv) > 2 else 1427
SEED = int(sys.argv[3]) if len(sys.argv) > 3 else 404000
EXPAND_Q75 = 1.1337
CONTRACT_Q25 = -1.0758
OBSERVED_HISTORICAL_EFFECT = 0.0173

@njit
def fit_two(values):
    s = np.sort(values)
    n = len(s)
    best = 1e99
    best_r = 0
    best_k = 2
    for r in range(n):
        for k in range(2, n - 1):
            sa = 0.0
            sqa = 0.0
            sb = 0.0
            sqb = 0.0
            for z in range(k):
                x = float(s[(r + z) % n]) + (100.0 if r + z >= n else 0.0)
                sa += x
                sqa += x * x
            for z in range(k, n):
                x = float(s[(r + z) % n]) + (100.0 if r + z >= n else 0.0)
                sb += x
                sqb += x * x
            cost = sqa - sa * sa / k + sqb - sb * sb / (n - k)
            if cost < best:
                best = cost
                best_r = r
                best_k = k
    members = np.full((2, n), -1, dtype=np.int64)
    widths = np.empty(2)
    for group in range(2):
        length = best_k if group == 0 else n - best_k
        total = 0.0
        for z in range(length):
            x = float(s[(best_r + z) % n]) + (100.0 if best_r + z >= n else 0.0)
            total += x
        center = (total / length) % 100.0
        ss = 0.0
        for z in range(length):
            x = float(s[(best_r + z) % n]) + (100.0 if best_r + z >= n else 0.0)
            number = int(x) % 100
            members[group, z] = number
            d = abs(number - center)
            if d > 50.0:
                d = 100.0 - d
            ss += d * d
        widths[group] = np.sqrt(ss / length)
    if widths[0] <= widths[1]:
        return members[0], widths[0], members[1], widths[1]
    return members[1], widths[1], members[0], widths[0]

@njit
def one_simulation(draw_count, seed):
    np.random.seed(seed)
    draws = np.random.randint(0, 100, (draw_count, 26))
    members = np.empty((draw_count, 2, 26), dtype=np.int64)
    widths = np.empty((draw_count, 2))
    for t in range(draw_count):
        a, wa, b, wb = fit_two(draws[t])
        members[t, 0] = a
        members[t, 1] = b
        widths[t, 0] = wa
        widths[t, 1] = wb
    # number x state (0=expanding, 1=contracting) x (observation count, hit count)
    counts = np.zeros((100, 2, 2), dtype=np.int64)
    for t in range(1, draw_count - 4):
        for group in range(2):
            delta = widths[t, group] - widths[t - 1, group]
            state = 0 if delta >= EXPAND_Q75 else (1 if delta <= CONTRACT_Q25 else -1)
            if state < 0:
                continue
            for z in range(26):
                number = members[t, group, z]
                if number < 0:
                    continue
                duplicate = False
                for earlier in range(z):
                    if members[t, group, earlier] == number:
                        duplicate = True
                        break
                if duplicate:
                    continue
                hit = 0
                for q in range(26):
                    if draws[t + 4, q] == number:
                        hit = 1
                        break
                counts[number, state, 0] += 1
                counts[number, state, 1] += hit
    difference_sum = 0.0
    eligible = 0
    for number in range(100):
        n_expand = counts[number, 0, 0]
        n_contract = counts[number, 1, 0]
        if n_expand >= 10 and n_contract >= 10:
            difference_sum += counts[number, 0, 1] / n_expand - counts[number, 1, 1] / n_contract
            eligible += 1
    return (difference_sum / eligible if eligible else np.nan), eligible

results = np.empty(REPS)
eligible_counts = np.empty(REPS, dtype=np.int64)
for i in range(REPS):
    results[i], eligible_counts[i] = one_simulation(DRAWS, SEED + i)
valid = results[np.isfinite(results)]
exceed = int(np.sum(valid >= OBSERVED_HISTORICAL_EFFECT))
summary = {
    "null": "26 independent uniform integers 00..99 per synthetic draw; IID across draws",
    "draws_per_simulation": DRAWS,
    "eligible_anchor_draws": DRAWS - 5,
    "replicates_requested": REPS,
    "replicates_valid": int(len(valid)),
    "seed_start": SEED,
    "frozen_thresholds": {
        "expanding_delta_width_at_least": EXPAND_Q75,
        "contracting_delta_width_at_most": CONTRACT_Q25
    },
    "minimum_observations_per_number_per_state": 10,
    "observed_historical_effect_comparator": OBSERVED_HISTORICAL_EFFECT,
    "null_effect_mean": float(np.mean(valid)),
    "null_effect_sd": float(np.std(valid, ddof=1)) if len(valid) > 1 else None,
    "null_effect_percentiles_2_5_50_97_5": [float(x) for x in np.percentile(valid, [2.5, 50, 97.5])],
    "replicates_at_least_historical_effect": exceed,
    "one_sided_monte_carlo_p_plus_one": float((exceed + 1) / (len(valid) + 1)),
    "eligible_numbers_min_mean_max": [
        int(np.min(eligible_counts)),
        float(np.mean(eligible_counts)),
        int(np.max(eligible_counts))
    ],
    "warning": "IID-uniform diagnostic only. Does not preserve empirical number frequencies, draw dependence, or selection of +4 from 15 exploratory comparisons. Not evidence for integrating the feature; prospective protocol remains controlling."
}
print(json.dumps(summary, indent=2))
