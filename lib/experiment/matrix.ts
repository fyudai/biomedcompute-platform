/**
 * The matrix arithmetic the experiment widgets need, and nothing else.
 *
 * A deliberately small surface: the labs' Python implements this by hand in
 * section 5 (`transpose`, `column_means`, `center`, `covariance` in the PCA
 * lab's `matrix` listing) and this is its counterpart on the widget side. It
 * covers the same ground on purpose — a learner comparing the two should find
 * the same operations under the same names, even though the two are separate
 * implementations by decision (roadmap §7).
 *
 * Data is row-major: `X[i]` is sample *i*, `X[i][j]` is feature *j*. Every
 * function below assumes that and none of them transpose behind your back.
 */

export type Vector = number[];
/** Row-major: `M[i][j]` is row *i*, column *j*. */
export type Matrix = number[][];

/** Rows become columns. */
export function transpose(A: Matrix): Matrix {
    if (A.length === 0) return [];
    return A[0].map((_, j) => A.map((row) => row[j]));
}

export function dot(u: Vector, v: Vector): number {
    let sum = 0;
    for (let i = 0; i < u.length; i += 1) sum += u[i] * v[i];
    return sum;
}

export function norm(v: Vector): number {
    return Math.sqrt(dot(v, v));
}

/** The mean of each feature, in feature order. */
export function columnMeans(X: Matrix): Vector {
    const n = X.length;
    if (n === 0) return [];
    return X[0].map((_, j) => X.reduce((sum, row) => sum + row[j], 0) / n);
}

/** The standard deviation of each feature, with the same n−1 as `covariance`. */
export function columnDeviations(X: Matrix, means = columnMeans(X)): Vector {
    const n = X.length;
    if (n < 2) throw new Error(`columnDeviations() needs at least 2 samples, got ${n}`);
    return means.map((mean, j) => {
        let sum = 0;
        for (const row of X) sum += (row[j] - mean) ** 2;
        return Math.sqrt(sum / (n - 1));
    });
}

/**
 * Subtract the mean sample from every row.
 *
 * Not preprocessing — part of the definition. PCA looks for directions of
 * *variance*, and variance is measured about the mean; the PCA lab's
 * `centering` control exists to make skipping this visibly wrong.
 */
export function center(X: Matrix, means = columnMeans(X)): Matrix {
    return X.map((row) => row.map((value, j) => value - means[j]));
}

/**
 * Center each feature and divide by its standard deviation.
 *
 * This is what turns the covariance route into the correlation route, which is
 * the PCA lab's `scaling` control. A zero-variance feature is left at zero
 * rather than producing `Infinity`: a constant column carries no information,
 * so contributing nothing is the correct answer as well as the safe one.
 */
export function standardize(X: Matrix): Matrix {
    const means = columnMeans(X);
    const deviations = columnDeviations(X, means);
    return X.map((row) =>
        row.map((value, j) =>
            deviations[j] === 0 ? 0 : (value - means[j]) / deviations[j],
        ),
    );
}

/**
 * Sample covariance, with Bessel's n−1.
 *
 * Only the upper triangle is computed and then mirrored. That is cheaper, but
 * the reason it matters here is exactness: `symmetricEigen` assumes a symmetric
 * input, and mirroring guarantees it rather than leaving the two halves to
 * agree to within floating-point luck.
 */
export function covariance(X: Matrix): Matrix {
    const n = X.length;
    if (n < 2) throw new Error(`covariance() needs at least 2 samples, got ${n}`);

    const means = columnMeans(X);
    const d = X[0].length;
    const C: Matrix = Array.from({ length: d }, () => new Array<number>(d).fill(0));

    for (let i = 0; i < d; i += 1) {
        for (let j = i; j < d; j += 1) {
            let sum = 0;
            for (const row of X) sum += (row[i] - means[i]) * (row[j] - means[j]);
            const value = sum / (n - 1);
            C[i][j] = value;
            C[j][i] = value;
        }
    }
    return C;
}

/** The sum of the diagonal — for a covariance matrix, the total variance. */
export function trace(A: Matrix): number {
    return A.reduce((sum, row, i) => sum + row[i], 0);
}

/** `A · v`. */
export function matVec(A: Matrix, v: Vector): Vector {
    return A.map((row) => dot(row, v));
}

/** `A · B`. */
export function multiply(A: Matrix, B: Matrix): Matrix {
    const Bt = transpose(B);
    return A.map((row) => Bt.map((column) => dot(row, column)));
}

/**
 * The angle between two vectors, in degrees, ignoring their signs.
 *
 * Eigenvectors are defined up to sign, so a recovered component that points the
 * other way along the same line has recovered it exactly. Folding the angle
 * into [0°, 90°] is what makes "how close is PC1 to the true factor" a question
 * with one answer — and that readout is what the PCA widget promises and what
 * its test asserts.
 */
export function angleBetween(u: Vector, v: Vector): number {
    const lengths = norm(u) * norm(v);
    if (lengths === 0) throw new Error("angleBetween() needs two non-zero vectors");
    // Clamped because rounding can push a parallel pair just past ±1, and
    // `Math.acos` answers NaN rather than 0.
    const cosine = Math.min(1, Math.max(-1, Math.abs(dot(u, v)) / lengths));
    return (Math.acos(cosine) * 180) / Math.PI;
}
