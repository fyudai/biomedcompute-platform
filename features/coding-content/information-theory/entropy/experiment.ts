/**
 * The entropy lab's Explore stage.
 *
 * Shape a distribution by hand and watch H respond; then switch to estimating
 * it from N draws and watch the plug-in estimator sit stubbornly below the
 * truth. The second half is the point — entropy is one of the few quantities
 * where the naive estimator is biased in a direction you can predict, and the
 * bias closes so slowly that seeing it is worth more than being told.
 *
 * A second implementation of `entropy()` from section 5, deliberately — see
 * roadmap §7. This one has to run on every pointer-move across a hundred
 * parameterizations; that one has to be read.
 */
import { seededRng } from "@/lib/experiment/random";
import type {
    ExperimentParams,
    ExperimentResult,
} from "@/features/coding-content/experiment";
import type { FigureSpec } from "@/features/math-content/types";

/** Sample sizes the convergence curve is evaluated at. */
const CHECKPOINTS = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10_000];
const MAX_SAMPLES = CHECKPOINTS[CHECKPOINTS.length - 1];

/**
 * Entropy in bits, with `0 log 0 = 0`.
 *
 * The convention is not a special case bolted on: `p log p → 0` as `p → 0`, so
 * an impossible outcome contributes nothing. Section 5's listing makes the same
 * choice and says the same thing about it.
 */
function entropy(p: number[]): number {
    let h = 0;
    for (const value of p) if (value > 0) h -= value * Math.log2(value);
    return h;
}

/** The unnormalized shape each family asks for, before skew. */
function shape(family: string, k: number): number[] {
    const index = Array.from({ length: k }, (_, i) => i);

    switch (family) {
        case "peaked": {
            const centre = (k - 1) / 2;
            const width = Math.max(1, k / 8);
            return index.map((i) => Math.exp(-(((i - centre) / width) ** 2) / 2));
        }
        case "two-cluster": {
            const width = Math.max(1, k / 12);
            const bump = (centre: number) => (i: number) =>
                Math.exp(-(((i - centre) / width) ** 2) / 2);
            const left = bump((k - 1) * 0.25);
            const right = bump((k - 1) * 0.75);
            return index.map((i) => left(i) + right(i));
        }
        case "power-law":
            // Zipf. The long tail is what makes the estimator's bias worst,
            // because most of the mass sits on outcomes a small sample misses.
            return index.map((i) => 1 / (i + 1));
        case "uniform":
        default:
            return index.map(() => 1);
    }
}

/**
 * The distribution the controls describe.
 *
 * Skew mixes the family's shape toward a point mass rather than reshaping it:
 * `p = (1 − s)·base + s·δ₀`. At `s = 0` the family is untouched; at `s = 1` the
 * outcome is certain and `H = 0`. Linear mixing is what makes the skew slider
 * sweep H monotonically from `log₂K` down to zero, which is what the control
 * promises — a power transform would not.
 */
function distribution(family: string, k: number, skew: number): number[] {
    const base = shape(family, k);
    const total = base.reduce((sum, w) => sum + w, 0);
    const normalized = base.map((w) => w / total);
    return normalized.map((p, i) => (1 - skew) * p + skew * (i === 0 ? 1 : 0));
}

/**
 * Plug-in entropy of a sample, and the Miller–Madow correction to it.
 *
 * The plug-in estimator is biased *downward*: a finite sample never sees the
 * full support, and every outcome it misses is an outcome contributing nothing
 * to the estimate. Miller–Madow adds back `(m̂ − 1) / 2N` nats, where `m̂` is the
 * number of outcomes actually observed — a first-order correction that removes
 * most of the bias and none of the variance.
 */
function estimate(counts: number[], n: number) {
    if (n === 0) return { plugin: 0, corrected: 0 };
    const observed = counts.filter((c) => c > 0).length;
    const plugin = entropy(counts.map((c) => c / n));
    // The correction is derived in nats; the platform reports bits throughout.
    const corrected = plugin + (observed - 1) / (2 * n * Math.LN2);
    return { plugin, corrected };
}

export function run(params: ExperimentParams, seed: number): ExperimentResult {
    const family = String(params.family ?? "uniform");
    const k = Math.round(Number(params.outcomes ?? 8));
    const skew = Number(params.skew ?? 0);
    const n = Math.round(Number(params.samples ?? 200));
    const estimating = Boolean(params.estimate);

    const p = distribution(family, k, skew);
    const trueH = entropy(p);
    const ceiling = Math.log2(k);

    /* One sample, drawn once and read at every checkpoint.

       Drawing independently per checkpoint would give ten unrelated
       experiments; drawing once and reading the running counts gives *one*
       experiment growing, which is what "how slowly the bias closes" actually
       means — and it costs a single pass instead of ten. */
    const rng = seededRng(seed);
    const counts = new Array<number>(k).fill(0);
    const curve: { drawn: number; plugin: number; corrected: number }[] = [];
    let checkpoint = 0;

    for (let drawn = 1; drawn <= MAX_SAMPLES; drawn += 1) {
        counts[rng.categorical(p)] += 1;
        if (drawn === CHECKPOINTS[checkpoint]) {
            curve.push({ drawn, ...estimate(counts, drawn) });
            checkpoint += 1;
        }
    }

    // What the learner's N slider currently selects, read off the same sample.
    const atN = curve.reduce((best, point) =>
        Math.abs(point.drawn - n) < Math.abs(best.drawn - n) ? point : best,
    );

    const labels = Array.from({ length: k }, (_, i) => `x${i + 1}`);
    const empirical = counts.map((c) => c / MAX_SAMPLES);

    const figures: FigureSpec[] = [
        estimating
            ? {
                  kind: "bar",
                  caption: `The distribution, and what ${MAX_SAMPLES.toLocaleString()} draws saw of it.`,
                  description:
                      "Bars comparing the true probability of each outcome against the frequency observed in a finite sample. The two agree closely on common outcomes and diverge on rare ones, which is where the estimator's bias comes from.",
                  xLabel: "Outcome",
                  yLabel: "Probability",
                  categories: labels,
                  series: [
                      { label: "p(x) — true", values: p },
                      { label: "p̂(x) — sampled", values: empirical },
                  ],
              }
            : {
                  kind: "bar",
                  caption: "Each outcome's probability, and the entropy it carries.",
                  description:
                      "Bars showing the probability of each outcome beside its contribution to the total entropy. The tallest probability is not the largest contributor — near-certain and near-impossible outcomes both carry almost none.",
                  xLabel: "Outcome",
                  yLabel: "Probability / bits",
                  categories: labels,
                  series: [
                      { label: "p(x)", values: p },
                      {
                          label: "−p log₂ p",
                          values: p.map((v) => (v > 0 ? -v * Math.log2(v) : 0)),
                      },
                  ],
              },
        {
            kind: "plot",
            caption: "The estimate closing on the truth, as the sample grows.",
            description:
                "Estimated entropy against sample size on a logarithmic axis, with the true entropy as a flat reference. The plug-in estimate sits below the truth at every size and approaches it slowly; the Miller–Madow correction closes most of the remaining gap.",
            xLabel: "Sample size N (log₁₀)",
            yLabel: "Entropy (bits)",
            series: [
                {
                    label: "True H",
                    dashed: true,
                    points: [
                        { x: Math.log10(CHECKPOINTS[0]), y: trueH },
                        { x: Math.log10(MAX_SAMPLES), y: trueH },
                    ],
                },
                {
                    label: "Plug-in",
                    points: curve.map((point) => ({
                        x: Math.log10(point.drawn),
                        y: point.plugin,
                        label: point.drawn === atN.drawn ? `N = ${atN.drawn}` : undefined,
                    })),
                },
                {
                    label: "Miller–Madow",
                    points: curve.map((point) => ({
                        x: Math.log10(point.drawn),
                        y: point.corrected,
                    })),
                },
            ],
        },
    ];

    const bits = (value: number) => `${value.toFixed(3)} bits`;

    return {
        figures,
        readouts: [
            { label: "H(X)", value: bits(trueH) },
            { label: "Maximum log₂K", value: bits(ceiling) },
            {
                label: "Efficiency H / log₂K",
                value: ceiling > 0 ? `${((trueH / ceiling) * 100).toFixed(1)}%` : "—",
            },
            estimating
                ? {
                      label: `Bias at N = ${atN.drawn}`,
                      value: bits(atN.plugin - trueH),
                  }
                : { label: "Bias", value: "— (estimating is off)" },
        ],
    };
}
