import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { run as entropyRun } from "@/features/coding-content/information-theory/entropy/experiment";
import { run as pcaRun } from "@/features/coding-content/machine-learning/principal-component-analysis/experiment";
import { EXPERIMENTS } from "@/features/coding-content/experiment";
import type { ExperimentParams } from "@/features/coding-content/experiment";
import type { FigureSpec } from "@/features/math-content/types";

/* ---------------------------------------------------------------------------
   The Explore widgets are a second implementation of ground the labs' Python
   already covers — roadmap §7 — and the risk that buys is drift. The agreed
   mitigation is *closed forms*: assert against answers that are known
   independently of either implementation, so a test cannot pass by both sides
   being wrong in the same way.

   Where possible these assert the exact quantity the widget puts on screen. The
   PCA lab's "PC1 off signal subspace" readout and the test below are the same
   number, which is the strongest version of this available without a reference
   implementation to compare against.
   --------------------------------------------------------------------------- */

function near(actual: number, expected: number, tolerance: number, what: string) {
    assert.ok(
        Math.abs(actual - expected) <= tolerance,
        `${what}: expected ${expected} ± ${tolerance}, got ${actual}`,
    );
}

/** Pull a numeric readout back out of the rendered strings. */
function readout(
    result: { readouts: { label: string; value: string }[] },
    label: string,
): number {
    const found = result.readouts.find((r) => r.label.startsWith(label));
    assert.ok(found, `no readout labelled "${label}"`);
    const parsed = Number.parseFloat(found.value.replace(/[^\d.eE+-]/g, ""));
    assert.ok(Number.isFinite(parsed), `readout "${label}" is not a number: ${found.value}`);
    return parsed;
}

describe("entropy experiment", () => {
    const base: ExperimentParams = {
        family: "uniform",
        outcomes: 8,
        skew: 0,
        samples: 200,
        estimate: false,
    };

    it("gives a uniform distribution exactly log₂K bits", () => {
        // The one entropy everybody knows. K = 8 → 3 bits, K = 64 → 6.
        for (const [k, expected] of [
            [2, 1],
            [8, 3],
            [16, 4],
            [64, 6],
        ]) {
            const result = entropyRun({ ...base, outcomes: k }, 1);
            near(readout(result, "H(X)"), expected, 1e-9, `H of uniform over ${k}`);
            near(readout(result, "Maximum"), expected, 1e-9, `log₂${k}`);
            near(readout(result, "Efficiency"), 100, 1e-6, `efficiency at K=${k}`);
        }
    });

    it("sweeps entropy from log₂K down to zero as skew rises", () => {
        const at = (skew: number) =>
            readout(entropyRun({ ...base, outcomes: 16, skew }, 1), "H(X)");

        near(at(0), 4, 1e-9, "skew 0 is uniform");
        near(at(1), 0, 1e-9, "skew 1 is deterministic");

        // Monotone in between, which is what the control promises.
        const sweep = [0, 0.2, 0.4, 0.6, 0.8, 1].map(at);
        for (let i = 1; i < sweep.length; i += 1) {
            assert.ok(
                sweep[i] < sweep[i - 1],
                `entropy should fall with skew: ${sweep[i - 1]} → ${sweep[i]}`,
            );
        }
    });

    it("never exceeds its own ceiling, on any family", () => {
        // H ≤ log₂K is the bound that makes the efficiency readout meaningful.
        for (const family of ["uniform", "peaked", "two-cluster", "power-law"]) {
            for (const outcomes of [2, 5, 17, 64]) {
                const result = entropyRun({ ...base, family, outcomes }, 3);
                const h = readout(result, "H(X)");
                const ceiling = readout(result, "Maximum");
                assert.ok(
                    h <= ceiling + 1e-9,
                    `${family} K=${outcomes}: H ${h} exceeds log₂K ${ceiling}`,
                );
                assert.ok(h >= 0, `${family} K=${outcomes}: negative entropy ${h}`);
            }
        }
    });

    it("orders the families by how concentrated they are", () => {
        // Uniform maximizes entropy over a fixed support — no other
        // distribution on K outcomes can beat it. That is a theorem, so it is a
        // closed form and not a property of this implementation.
        const h = (family: string) =>
            readout(entropyRun({ ...base, family, outcomes: 32 }, 1), "H(X)");

        const uniform = h("uniform");
        for (const family of ["peaked", "two-cluster", "power-law"]) {
            assert.ok(
                h(family) < uniform,
                `${family} should carry less entropy than uniform`,
            );
        }
    });

    it("shows the plug-in estimator biased downward", () => {
        // The direction of the bias is the lab's whole point, and it is known
        // analytically: a finite sample misses outcomes, and every missed
        // outcome contributes nothing.
        const result = entropyRun(
            { ...base, family: "power-law", outcomes: 64, estimate: true, samples: 10 },
            7,
        );
        assert.ok(
            readout(result, "Bias") < 0,
            "the plug-in estimate should sit below the truth at small N",
        );
    });

    it("is a pure function of its parameters and seed", () => {
        const a = entropyRun({ ...base, estimate: true }, 5);
        const b = entropyRun({ ...base, estimate: true }, 5);
        const c = entropyRun({ ...base, estimate: true }, 6);

        assert.deepEqual(a.readouts, b.readouts, "same seed must replay exactly");
        assert.notDeepEqual(a.readouts, c.readouts, "a redraw must change something");
    });

    it("returns figures the renderer can actually draw", () => {
        const result = entropyRun({ ...base, outcomes: 64, estimate: true }, 2);
        assertRenderable(result.figures, "entropy");
    });
});

describe("PCA experiment", () => {
    const base: ExperimentParams = {
        factors: 2,
        noise: 0.4,
        features: 24,
        scaling: "raw",
        centering: true,
    };

    it("recovers the subspace the data was generated in", () => {
        // The generator uses orthonormal loadings, so in the noiseless limit
        // PC1 lies entirely inside the span of the generating directions. This
        // is the same number the widget's "PC1 off signal subspace" readout
        // shows — the test and the UI assert the same thing.
        //
        // Deliberately the *subspace* and not "the angle to factor 1": that one
        // is ill-posed when two factors have comparable strength, and measuring
        // it across seeds gave 1° to 44° on identical parameters. See the note
        // on `angleToSubspace` in the experiment module.
        for (let seed = 1; seed <= 6; seed += 1) {
            const clean = pcaRun({ ...base, noise: 0.05 }, seed);
            assert.ok(
                readout(clean, "PC1 off signal subspace") < 5,
                `seed ${seed}: PC1 should lie within a few degrees of the signal subspace`,
            );
        }
    });

    it("keeps that recovery stable across redraws", () => {
        // The property the subspace framing buys, asserted directly: the same
        // parameters at different seeds must agree, or the readout is measuring
        // the seed rather than the method.
        const angles = Array.from({ length: 8 }, (_, seed) =>
            readout(pcaRun({ ...base, noise: 0.05 }, seed + 1), "PC1 off signal subspace"),
        );
        const spread = Math.max(...angles) - Math.min(...angles);
        assert.ok(
            spread < 2,
            `the readout swings ${spread.toFixed(1)}° on the seed alone: ${angles
                .map((a) => a.toFixed(1))
                .join(", ")}`,
        );
    });

    it("loses that direction as noise swamps it", () => {
        const clean = readout(pcaRun({ ...base, noise: 0.05 }, 4), "PC1 off signal subspace");
        const noisy = readout(pcaRun({ ...base, noise: 2 }, 4), "PC1 off signal subspace");
        assert.ok(
            noisy > clean,
            `raising noise must degrade the recovered direction: ${clean}° → ${noisy}°`,
        );
    });

    it("puts the variance on the number of components it was given", () => {
        // k orthonormal factors well above the noise floor should account for
        // essentially all the variance, and component k+1 should be flat.
        for (const factors of [1, 2, 3]) {
            const result = pcaRun({ ...base, factors, noise: 0.05, features: 16 }, 21);
            const scree = result.figures.find((f) => f.kind === "bar");
            assert.ok(scree && scree.kind === "bar");

            const explained = scree.series[0].values;
            const throughK = explained
                .slice(0, factors)
                .reduce((sum, v) => sum + v, 0);

            assert.ok(
                throughK > 0.95,
                `${factors} factors should explain >95%, got ${(throughK * 100).toFixed(1)}%`,
            );
            assert.ok(
                explained[factors] < 0.02,
                `component ${factors + 1} should be noise, got ${explained[factors]}`,
            );
        }
    });

    it("withholds the angle when the transform moved the feature space", () => {
        // Standardizing and mis-scaling both redefine the space the generating
        // directions live in, so an angle against them would be a number that
        // looks meaningful and is not.
        for (const scaling of ["standardized", "mis-scaled"]) {
            const result = pcaRun({ ...base, scaling }, 9);
            const angle = result.readouts.find((r) =>
                r.label.startsWith("PC1 off signal subspace"),
            );
            assert.ok(angle?.value.startsWith("—"), `${scaling} should withhold the angle`);
        }
    });

    it("swings PC1 to the mean when centring is switched off", () => {
        // Section 6's failure, which the checkbox exists to make visible. With
        // centring off, second moments are taken about the origin, so the
        // dominant direction becomes the direction of the mean.
        const off = pcaRun({ ...base, centering: false, noise: 0.05 }, 13);
        assert.ok(
            readout(off, "PC1 explained") > 90,
            "uncentred, PC1 should absorb nearly all the variance — it is the mean",
        );

        const on = pcaRun({ ...base, centering: true, noise: 0.05 }, 13);
        assert.ok(
            readout(on, "PC1 explained") < readout(off, "PC1 explained"),
            "centring should reduce PC1's share, not raise it",
        );
    });

    it("survives the d > n regime the feature slider sweeps into", () => {
        // 120 features on 80 samples: the covariance is rank-deficient and most
        // eigenvalues are exactly zero. It must not produce NaN.
        const result = pcaRun({ ...base, features: 120 }, 17);
        assertRenderable(result.figures, "pca d>n");
        for (const value of result.readouts) {
            assert.ok(
                !value.value.includes("NaN"),
                `readout "${value.label}" is NaN in the d > n regime`,
            );
        }
    });

    it("is a pure function of its parameters and seed", () => {
        assert.deepEqual(pcaRun(base, 3).readouts, pcaRun(base, 3).readouts);
        assert.notDeepEqual(pcaRun(base, 3).readouts, pcaRun(base, 4).readouts);
    });
});

describe("experiment registry", () => {
    it("registers a module for every lab whose experiment is live", async () => {
        const { codingLabsData } = await import("@/features/coding-content/data");
        for (const domain of codingLabsData) {
            for (const lab of domain.labs) {
                if (lab.experiment?.status !== "live") continue;
                const key = `${domain.id}/${lab.id}`;
                assert.ok(
                    EXPERIMENTS[key],
                    `${key} is live but has no entry in EXPERIMENTS`,
                );
            }
        }
    });
});

/**
 * Every invariant the figure renderers assume, asserted on *computed* output.
 *
 * `content.test.ts` makes these same checks against authored figures. They have
 * to be made again here because a widget's figures do not exist until a
 * parameter set produces them — a NaN that only appears at `d > n`, or a series
 * whose length drifts from its category list, is invisible to a checker that
 * reads the content registry.
 */
function assertRenderable(figures: FigureSpec[], where: string) {
    assert.ok(figures.length > 0, `${where}: no figures`);

    const finite = (value: number, what: string) =>
        assert.ok(Number.isFinite(value), `${where}: non-finite ${what}`);

    for (const figure of figures) {
        switch (figure.kind) {
            case "bar": {
                const bands = [
                    ...figure.series,
                    ...(figure.line ? [figure.line] : []),
                ];
                assert.ok(bands.length <= 3, `${where}: bar has >3 series`);
                for (const series of bands) {
                    assert.equal(
                        series.values.length,
                        figure.categories.length,
                        `${where}: "${series.label}" is not parallel to its categories`,
                    );
                    for (const value of series.values) {
                        finite(value, `bar value in "${series.label}"`);
                    }
                }
                break;
            }
            case "heatmap": {
                assert.equal(
                    figure.values.length,
                    figure.rows.length,
                    `${where}: heatmap has ${figure.values.length} rows for ${figure.rows.length} labels`,
                );
                for (const row of figure.values) {
                    assert.equal(
                        row.length,
                        figure.columns.length,
                        `${where}: heatmap row is not parallel to its columns`,
                    );
                    for (const value of row) finite(value, "heatmap cell");
                }
                break;
            }
            case "plot":
            case "scatter": {
                const series =
                    figure.kind === "plot" ? figure.series : figure.groups;
                assert.ok(
                    series.length <= 3,
                    `${where}: ${figure.kind} has >3 series`,
                );
                for (const entry of series) {
                    for (const point of entry.points) {
                        finite(point.x, `x in "${entry.label}"`);
                        finite(point.y, `y in "${entry.label}"`);
                    }
                }
                break;
            }
            default: {
                const exhaustive: never = figure;
                throw new Error(`${where}: unhandled figure kind ${exhaustive}`);
            }
        }
    }
}
