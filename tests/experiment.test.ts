import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { seededRng } from "@/lib/experiment/random";
import {
    angleBetween,
    center,
    columnDeviations,
    columnMeans,
    covariance,
    dot,
    multiply,
    norm,
    standardize,
    trace,
    transpose,
    type Matrix,
} from "@/lib/experiment/matrix";
import { explainedVariance, symmetricEigen } from "@/lib/experiment/eigen";

/* ---------------------------------------------------------------------------
   `lib/experiment/` is the numeric core behind the Explore widgets, and it is a
   second implementation of ground the labs' Python already covers — that was
   the decision in roadmap §7, taken because the Python cannot run at the
   parameter ranges the widgets need.

   The risk that decision accepts is drift, and the way it is managed is here:
   these assert against **closed forms**, not against the Python. Comparing the
   two implementations would need `python3` in CI or Pyodide in the test
   process, and would only prove they agree — not that either is right. A
   diagonal matrix has known eigenvalues. A uniform distribution has known
   frequencies. Data built from one latent factor has a known leading direction,
   and the angle to it is a readout the PCA widget puts on screen, so the test
   and the UI assert the same quantity.
   --------------------------------------------------------------------------- */

/** Assert `actual` is within `tolerance` of `expected`. */
function near(actual: number, expected: number, tolerance: number, what: string) {
    assert.ok(
        Math.abs(actual - expected) <= tolerance,
        `${what}: expected ${expected} ± ${tolerance}, got ${actual}`,
    );
}

describe("seeded randomness", () => {
    it("is a pure function of the seed", () => {
        const a = seededRng(11);
        const b = seededRng(11);
        const c = seededRng(12);

        const fromA = Array.from({ length: 20 }, () => a());
        const fromB = Array.from({ length: 20 }, () => b());
        const fromC = Array.from({ length: 20 }, () => c());

        assert.deepEqual(fromA, fromB, "same seed must replay the same sequence");
        assert.notDeepEqual(fromA, fromC, "different seeds must diverge");
    });

    it("draws uniforms in [0, 1)", () => {
        const rng = seededRng(7);
        const draws = Array.from({ length: 50_000 }, () => rng());

        assert.ok(Math.min(...draws) >= 0, "no draw below 0");
        assert.ok(Math.max(...draws) < 1, "no draw at or above 1");

        // Mean 1/2 and variance 1/12 are the closed forms for U(0,1).
        const mean = draws.reduce((sum, x) => sum + x, 0) / draws.length;
        const variance =
            draws.reduce((sum, x) => sum + (x - mean) ** 2, 0) / draws.length;
        near(mean, 0.5, 0.01, "uniform mean");
        near(variance, 1 / 12, 0.005, "uniform variance");
    });

    it("draws normals with the requested mean and deviation", () => {
        const rng = seededRng(3);
        const draws = Array.from({ length: 100_000 }, () => rng.gaussian());

        const mean = draws.reduce((sum, x) => sum + x, 0) / draws.length;
        const variance =
            draws.reduce((sum, x) => sum + (x - mean) ** 2, 0) / draws.length;
        near(mean, 0, 0.02, "standard normal mean");
        near(variance, 1, 0.02, "standard normal variance");

        // The fourth moment is what actually distinguishes a normal from any
        // other symmetric zero-mean distribution: kurtosis 3.
        const kurtosis =
            draws.reduce((sum, x) => sum + (x - mean) ** 4, 0) /
            draws.length /
            variance ** 2;
        near(kurtosis, 3, 0.15, "standard normal kurtosis");

        const shifted = Array.from({ length: 50_000 }, () => rng.gaussian(5, 2));
        const shiftedMean = shifted.reduce((sum, x) => sum + x, 0) / shifted.length;
        near(shiftedMean, 5, 0.05, "shifted normal mean");
        near(
            Math.sqrt(
                shifted.reduce((sum, x) => sum + (x - shiftedMean) ** 2, 0) /
                    shifted.length,
            ),
            2,
            0.05,
            "shifted normal deviation",
        );
    });

    it("draws categories in proportion to their weights", () => {
        const rng = seededRng(19);
        const weights = [0.5, 0.3, 0.15, 0.05];
        const counts = new Array<number>(weights.length).fill(0);
        const draws = 200_000;

        for (let i = 0; i < draws; i += 1) counts[rng.categorical(weights)] += 1;

        weights.forEach((weight, i) => {
            near(counts[i] / draws, weight, 0.005, `category ${i} frequency`);
        });
    });

    it("rejects weights it cannot sample from", () => {
        const rng = seededRng(1);
        assert.throws(() => rng.categorical([1, -1]), /non-negative/);
        assert.throws(() => rng.categorical([0, 0]), /positive weight/);
    });

    it("normalizes weights rather than requiring them to sum to one", () => {
        const rng = seededRng(23);
        const counts = [0, 0];
        for (let i = 0; i < 40_000; i += 1) counts[rng.categorical([30, 10]) as 0 | 1] += 1;
        near(counts[0] / 40_000, 0.75, 0.01, "unnormalized weights");
    });
});

describe("matrix arithmetic", () => {
    // Column means 2, 4, 6; chosen so every expectation below is exact in
    // binary floating point and the assertions can be equalities.
    const X: Matrix = [
        [1, 2, 3],
        [2, 4, 6],
        [3, 6, 9],
    ];

    it("transposes involutively", () => {
        assert.deepEqual(transpose(transpose(X)), X);
        assert.deepEqual(transpose(X)[0], [1, 2, 3]);
    });

    it("computes column means and deviations", () => {
        assert.deepEqual(columnMeans(X), [2, 4, 6]);
        // Deviations 1, 2, 3 with the n−1 denominator: Σ(x−μ)² = 2, 8, 18 over 2.
        assert.deepEqual(columnDeviations(X), [1, 2, 3]);
    });

    it("centres to zero mean", () => {
        columnMeans(center(X)).forEach((mean, j) => {
            near(mean, 0, 1e-12, `centred column ${j} mean`);
        });
    });

    it("standardizes to zero mean and unit deviation", () => {
        const Z = standardize(X);
        columnMeans(Z).forEach((mean, j) => near(mean, 0, 1e-12, `z column ${j} mean`));
        columnDeviations(Z).forEach((sd, j) => near(sd, 1, 1e-12, `z column ${j} sd`));
    });

    it("leaves a constant feature at zero rather than dividing by it", () => {
        const withConstant: Matrix = [
            [1, 5],
            [2, 5],
            [3, 5],
        ];
        const Z = standardize(withConstant);
        assert.deepEqual(
            Z.map((row) => row[1]),
            [0, 0, 0],
            "a zero-variance column carries no information and must not be Infinity",
        );
    });

    it("computes a symmetric covariance with Bessel's correction", () => {
        const C = covariance(X);

        // Columns are exactly 1×, 2×, 3× the same vector, so the covariance is
        // the outer product of (1,2,3) with itself times var([1,2,3]) = 1.
        assert.deepEqual(C, [
            [1, 2, 3],
            [2, 4, 6],
            [3, 6, 9],
        ]);
        assert.deepEqual(C, transpose(C), "covariance must be exactly symmetric");
        assert.equal(trace(C), 14);
    });

    it("refuses a sample too small to have a variance", () => {
        assert.throws(() => covariance([[1, 2]]), /at least 2 samples/);
    });

    it("multiplies", () => {
        const I: Matrix = [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1],
        ];
        assert.deepEqual(multiply(X, I), X);
        assert.deepEqual(multiply([[1, 2]], [[3], [4]]), [[11]]);
    });

    it("measures angles up to sign", () => {
        near(angleBetween([1, 0], [1, 0]), 0, 1e-9, "parallel");
        near(angleBetween([1, 0], [-1, 0]), 0, 1e-9, "antiparallel is still aligned");
        near(angleBetween([1, 0], [0, 1]), 90, 1e-9, "orthogonal");
        near(angleBetween([1, 0], [1, 1]), 45, 1e-9, "diagonal");
    });
});

describe("symmetric eigensolver", () => {
    it("returns a diagonal matrix's diagonal, largest first", () => {
        const { values, vectors } = symmetricEigen([
            [2, 0, 0],
            [0, 5, 0],
            [0, 0, 1],
        ]);

        assert.deepEqual(values.map((v) => Math.round(v)), [5, 2, 1]);
        // The eigenvectors are the standard basis, in the sorted order.
        vectors.forEach((vector, i) => {
            const dominant = vector.findIndex((x) => Math.abs(x) > 0.5);
            assert.equal(dominant, [1, 0, 2][i], `eigenvector ${i} axis`);
        });
    });

    it("matches the closed form for a 2×2", () => {
        // [[2,1],[1,2]] has eigenvalues 3 and 1, with eigenvectors (1,1)/√2
        // and (1,−1)/√2 — one of the few cases with an answer by hand.
        const { values, vectors } = symmetricEigen([
            [2, 1],
            [1, 2],
        ]);

        near(values[0], 3, 1e-9, "leading eigenvalue");
        near(values[1], 1, 1e-9, "trailing eigenvalue");
        near(angleBetween(vectors[0], [1, 1]), 0, 1e-6, "leading eigenvector");
        near(angleBetween(vectors[1], [1, -1]), 0, 1e-6, "trailing eigenvector");
    });

    it("satisfies the spectral theorem on a random symmetric matrix", () => {
        // A ≈ Σ λᵢ vᵢ vᵢᵀ is the definition, and reconstructing from the
        // output is the strongest closed-form check available without a
        // reference implementation to compare against.
        const rng = seededRng(101);
        const d = 12;
        const A: Matrix = Array.from({ length: d }, () => new Array<number>(d).fill(0));
        for (let i = 0; i < d; i += 1) {
            for (let j = i; j < d; j += 1) {
                const value = rng.gaussian();
                A[i][j] = value;
                A[j][i] = value;
            }
        }

        const { values, vectors } = symmetricEigen(A);

        for (let i = 0; i < d; i += 1) {
            for (let j = 0; j < d; j += 1) {
                const rebuilt = values.reduce(
                    (sum, value, k) => sum + value * vectors[k][i] * vectors[k][j],
                    0,
                );
                near(rebuilt, A[i][j], 1e-9, `reconstructed A[${i}][${j}]`);
            }
        }

        // Orthonormal rows, and a trace the rotations preserved.
        vectors.forEach((u, i) => {
            near(norm(u), 1, 1e-9, `eigenvector ${i} length`);
            vectors.forEach((v, j) => {
                if (i !== j) near(dot(u, v), 0, 1e-9, `eigenvectors ${i}·${j}`);
            });
        });
        near(values.reduce((sum, v) => sum + v, 0), trace(A), 1e-9, "trace");
    });

    it("gives every eigenvector a positive dominant entry", () => {
        // `orient()`'s postcondition, asserted directly. Raw Jacobi violates it
        // for roughly a quarter of the eigenvectors of a random symmetric
        // matrix, so this is the assertion that actually holds it in place —
        // an earlier version of this test only resampled one fixed structure,
        // whose sign Jacobi happened to get right every time, and would have
        // passed with the orientation removed.
        for (let seed = 0; seed < 60; seed += 1) {
            const rng = seededRng(seed);
            const d = 6;
            const A: Matrix = Array.from({ length: d }, () =>
                new Array<number>(d).fill(0),
            );
            for (let i = 0; i < d; i += 1) {
                for (let j = i; j < d; j += 1) {
                    const value = rng.gaussian();
                    A[i][j] = value;
                    A[j][i] = value;
                }
            }

            for (const vector of symmetricEigen(A).vectors) {
                const dominant = vector.reduce(
                    (best, value, i) =>
                        Math.abs(value) > Math.abs(vector[best]) ? i : best,
                    0,
                );
                assert.ok(
                    vector[dominant] > 0,
                    `seed ${seed}: dominant entry ${vector[dominant]} is negative`,
                );
            }
        }
    });

    it("orients the leading component stably across redraws", () => {
        // What the postcondition buys the learner: "Draw new sample" must not
        // flip a loading heatmap's colours for a change that did not happen.
        // The generating direction is redrawn per seed, which is what makes
        // Jacobi's own sign vary here and the test bite.
        const directions: number[] = [];

        for (let seed = 0; seed < 16; seed += 1) {
            const rng = seededRng(seed);
            const loading = [rng.gaussian(), rng.gaussian(), rng.gaussian()];
            const X = Array.from({ length: 200 }, () => {
                const factor = rng.gaussian();
                return loading.map((a) => a * factor + rng.gaussian(0, 0.1));
            });

            const vector = symmetricEigen(covariance(X)).vectors[0];
            const dominant = vector.reduce(
                (best, value, i) => (Math.abs(value) > Math.abs(vector[best]) ? i : best),
                0,
            );
            directions.push(Math.sign(vector[dominant]));
        }

        assert.deepEqual(
            [...new Set(directions)],
            [1],
            "the leading component pointed both ways across redraws",
        );
    });

    it("clamps rounding noise out of explained variance", () => {
        const fractions = explainedVariance([4, 1, -1e-17]);
        assert.ok(
            fractions.every((f) => f >= 0),
            "a negative bar in a scree plot reads as a bug, not as noise",
        );
        near(fractions.reduce((sum, f) => sum + f, 0), 1, 1e-12, "fractions sum to 1");
        near(fractions[0], 0.8, 1e-12, "leading fraction");
    });
});

describe("PCA recovers a known structure", () => {
    /**
     * The check the PCA widget's own readout makes, run as a test.
     *
     * Data is built from a *known* leading direction, so there is a right
     * answer that does not come from another implementation: the angle between
     * the recovered PC1 and the direction the data was generated along.
     */
    function generate(
        seed: number,
        { n, d, noise }: { n: number; d: number; noise: number },
    ) {
        const rng = seededRng(seed);
        // One dominant factor with a fixed loading pattern, plus a weaker
        // second one so the leading direction is not the only structure.
        const first = Array.from({ length: d }, (_, j) => Math.cos(j));
        const second = Array.from({ length: d }, (_, j) => Math.sin(j));

        const X = Array.from({ length: n }, () => {
            const f1 = rng.gaussian(0, 3);
            const f2 = rng.gaussian(0, 1);
            return first.map(
                (a, j) => a * f1 + second[j] * f2 + rng.gaussian(0, noise),
            );
        });
        return { X, first, second };
    }

    it("finds the generating direction under light noise", () => {
        const { X, first } = generate(11, { n: 400, d: 8, noise: 0.05 });
        const { vectors } = symmetricEigen(covariance(center(X)));

        near(
            angleBetween(vectors[0], first),
            0,
            2,
            "angle between PC1 and the true factor, in degrees",
        );
    });

    it("puts the right share of variance on the right number of components", () => {
        // Two factors with sd 3 and 1 and almost no noise, so the first two
        // components should carry essentially everything.
        const { X } = generate(29, { n: 500, d: 10, noise: 0.02 });
        const { values } = symmetricEigen(covariance(center(X)));
        const fractions = explainedVariance(values);

        assert.ok(
            fractions[0] + fractions[1] > 0.99,
            `two factors should explain >99% of the variance, got ${(
                (fractions[0] + fractions[1]) *
                100
            ).toFixed(2)}%`,
        );
        assert.ok(
            fractions[2] < 0.005,
            "the third component is noise and should be flat",
        );
    });

    it("loses the direction as noise swamps it", () => {
        // The control that raises noise until the elbow disappears has to
        // actually do that, or the widget teaches nothing.
        const clean = generate(5, { n: 300, d: 8, noise: 0.05 });
        const noisy = generate(5, { n: 300, d: 8, noise: 6 });

        const angle = (data: ReturnType<typeof generate>) =>
            angleBetween(
                symmetricEigen(covariance(center(data.X))).vectors[0],
                data.first,
            );

        assert.ok(
            angle(noisy) > angle(clean),
            "raising the noise must degrade the recovered direction",
        );
    });

    it("swings the leading component to the mean when centring is skipped", () => {
        // The PCA lab's `centering` checkbox exists to show exactly this.
        const rng = seededRng(41);
        const offset = [20, 20, 20, 20];
        const X = Array.from({ length: 300 }, () => {
            const factor = rng.gaussian();
            return offset.map((mu, j) => mu + (j < 2 ? factor : -factor) + rng.gaussian(0, 0.1));
        });

        const centred = symmetricEigen(covariance(center(X))).vectors[0];
        // Skipping the centring means taking second moments about the origin.
        const n = X.length;
        const d = X[0].length;
        const raw = Array.from({ length: d }, (_, i) =>
            Array.from({ length: d }, (_, j) =>
                X.reduce((sum, row) => sum + row[i] * row[j], 0) / (n - 1),
            ),
        );
        const uncentred = symmetricEigen(raw).vectors[0];

        near(
            angleBetween(uncentred, offset),
            0,
            5,
            "uncentred PC1 should point at the mean",
        );
        assert.ok(
            angleBetween(centred, offset) > 45,
            "centred PC1 should have nothing to do with the mean",
        );
    });
});
