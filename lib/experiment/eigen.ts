/**
 * A symmetric eigensolver — the one hard numerical step the experiment widgets
 * cannot avoid, and the reason roadmap §7 came out the way it did.
 *
 * Cyclic Jacobi, the same algorithm the PCA lab writes by hand in Python. That
 * is a coincidence worth being explicit about: this is *not* a port, and the
 * two are separate implementations by decision. Jacobi is simply the right
 * choice in both places, because it is the symmetric eigensolver you can write
 * without a QR factorization behind it, and because it is unconditionally
 * stable on the matrices PCA produces.
 *
 * **Cost, measured, because it drove a product decision.** On plain arrays,
 * with generation and the covariance included: 0.5 ms at d=6, 11 ms at d=50,
 * 49 ms at d=100, 488 ms at d=200. The widget's feature control is capped at
 * 120 for exactly this reason, and anything past the cheap end belongs in a
 * worker behind a commit button rather than on a slider's drag path.
 *
 * Plain `number[][]` rather than `Float64Array`, because the profile says the
 * cap already bought the headroom and the rest of `lib/experiment/` speaks in
 * `Matrix`. If a later lab needs d in the hundreds, flattening the rotation
 * loops into a typed array is the first thing to try — it is worth roughly 2–3×
 * and costs nothing but readability here.
 */
import type { Matrix, Vector } from "./matrix";

export interface Eigendecomposition {
    /** Eigenvalues, largest first. */
    values: Vector;
    /**
     * Eigenvectors as **rows**, in the same order as `values`, so
     * `vectors[0]` is the leading component rather than a column you have to
     * transpose out. Each is unit length.
     */
    vectors: Matrix;
}

/**
 * Eigenvalues and eigenvectors of a real symmetric matrix, sorted descending.
 *
 * `A` is assumed symmetric and is not checked — build it with `covariance()`,
 * which mirrors its upper triangle and so guarantees it exactly. Feeding this
 * an asymmetric matrix does not throw; it silently answers for the symmetric
 * part, which is the more dangerous failure and the reason this sentence is
 * here.
 */
export function symmetricEigen(
    A: Matrix,
    { tolerance = 1e-12, maxSweeps = 60 }: { tolerance?: number; maxSweeps?: number } = {},
): Eigendecomposition {
    const n = A.length;
    if (n === 0) return { values: [], vectors: [] };

    // Worked on in place; `a` converges to the diagonal of eigenvalues and `V`
    // accumulates the rotations that got it there.
    const a = A.map((row) => row.slice());
    const V: Matrix = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
    );

    for (let sweep = 0; sweep < maxSweeps; sweep += 1) {
        // The sum of squared off-diagonal entries is what Jacobi drives to
        // zero, so it is both the convergence test and the progress measure.
        let off = 0;
        for (let i = 0; i < n; i += 1) {
            for (let j = i + 1; j < n; j += 1) off += a[i][j] * a[i][j];
        }
        if (off <= tolerance) break;

        for (let p = 0; p < n; p += 1) {
            for (let q = p + 1; q < n; q += 1) {
                if (Math.abs(a[p][q]) <= tolerance) continue;

                // The rotation that zeroes a[p][q]. Solving for tan θ this way
                // rather than through `Math.atan` keeps the smaller root, which
                // is what makes the sweep converge instead of oscillating.
                const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
                const sign = theta >= 0 ? 1 : -1;
                const t = sign / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
                const c = 1 / Math.sqrt(t * t + 1);
                const s = t * c;

                for (let k = 0; k < n; k += 1) {
                    const akp = a[k][p];
                    const akq = a[k][q];
                    a[k][p] = c * akp - s * akq;
                    a[k][q] = s * akp + c * akq;
                }
                for (let k = 0; k < n; k += 1) {
                    const apk = a[p][k];
                    const aqk = a[q][k];
                    a[p][k] = c * apk - s * aqk;
                    a[q][k] = s * apk + c * aqk;
                }
                for (let k = 0; k < n; k += 1) {
                    const vkp = V[k][p];
                    const vkq = V[k][q];
                    V[k][p] = c * vkp - s * vkq;
                    V[k][q] = s * vkp + c * vkq;
                }
            }
        }
    }

    // V holds eigenvectors as columns; the callers all want rows.
    const pairs = a.map((row, i) => ({
        value: row[i],
        vector: V.map((vRow) => vRow[i]),
    }));

    pairs.sort((x, y) => y.value - x.value);

    return {
        values: pairs.map((pair) => pair.value),
        vectors: pairs.map((pair) => orient(pair.vector)),
    };
}

/**
 * Fix an eigenvector's sign so redrawing does not flip it.
 *
 * An eigenvector is defined up to sign, so nothing about the mathematics
 * prefers one direction — but a widget whose "Draw new sample" button flips the
 * loading heatmap from red to blue is showing a change that did not happen. The
 * convention here is that the largest-magnitude entry is positive, which is
 * stable under resampling because that entry is the one least likely to change
 * which side of zero it sits on.
 */
function orient(vector: Vector): Vector {
    let dominant = 0;
    for (let i = 1; i < vector.length; i += 1) {
        if (Math.abs(vector[i]) > Math.abs(vector[dominant])) dominant = i;
    }
    return vector[dominant] < 0 ? vector.map((value) => -value) : vector;
}

/**
 * Each eigenvalue as a fraction of the total.
 *
 * For a covariance matrix this is the explained-variance ratio a scree plot
 * shows. Tiny eigenvalues can come back very slightly negative from rounding —
 * a covariance matrix is positive *semi*-definite, so zero is a legal value and
 * floating point overshoots it — and a negative bar in a scree plot reads as a
 * bug in the platform rather than as noise. They are clamped.
 */
export function explainedVariance(values: Vector): Vector {
    const clamped = values.map((value) => Math.max(0, value));
    const total = clamped.reduce((sum, value) => sum + value, 0);
    if (total === 0) return clamped.map(() => 0);
    return clamped.map((value) => value / total);
}
