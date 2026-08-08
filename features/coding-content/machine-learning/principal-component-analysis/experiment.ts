/**
 * The PCA lab's Explore stage.
 *
 * Generate a cloud whose true dimensionality is known, find the elbow in the
 * scree plot without being told where it is, and then break it — rescale a
 * feature, skip the centring, bury the signal in noise — and see which
 * conclusions survive.
 *
 * The data is generated with **orthogonalized loadings**, which is not
 * cosmetic. If the latent directions were merely random they would not be
 * orthogonal, the principal axes could not coincide with them even in the
 * noiseless limit, and the "PC1 off signal subspace" readout — which the tests
 * assert against — would have no right answer to be close to. See
 * `angleToSubspace` below for why that readout measures the subspace rather
 * than the individual factor the spec's prose names.
 *
 * A second implementation of section 5's `pca()`, deliberately. Roadmap §7 has
 * the argument and the timings that forced it.
 */
import { seededRng } from "@/lib/experiment/random";
import {
    center,
    columnMeans,
    covariance,
    dot,
    norm,
    standardize,
    type Matrix,
    type Vector,
} from "@/lib/experiment/matrix";
import { explainedVariance, symmetricEigen } from "@/lib/experiment/eigen";
import type {
    ExperimentParams,
    ExperimentResult,
} from "@/features/coding-content/experiment";
import type { FigureSpec } from "@/features/math-content/types";

/** Samples. Fixed, so the feature slider sweeps toward `d > n` as it promises. */
const SAMPLES = 80;

/**
 * The baseline every feature is measured around.
 *
 * Section 5's `make_data` offsets by the same 5.0, and it is not decoration in
 * either place: data centred on the origin makes the `centering` control inert,
 * because there is no mean for PC1 to swing to. The control exists to show
 * section 6's failure in one click, and it can only do that if the cloud sits
 * somewhere.
 */
const BASELINE = 5;

/**
 * How fast the latent factors fall off, per factor.
 *
 * 0.79 in the amplitude, so ~1.6× in variance between neighbours. Both ends of
 * that number are constrained. Too flat — the first version used 2.0 and 1.8,
 * a variance ratio of 1.23 — and the leading eigenvalues are near-degenerate:
 * the *subspace* is recovered fine but the split within it is not, so PC1
 * wanders anywhere in the plane and the "angle to the true factor" readout
 * swings between 2° and 74° on nothing but the seed. Too steep and the later
 * factors sink below the noise floor, which erases the elbow the scree plot
 * exists to show.
 */
const FALLOFF = 0.79;

/** Components shown in the scree plot and the loading heatmap. */
const SHOWN = 8;

const HEATMAP_ROWS = 3;

/**
 * Orthonormal directions for the latent factors to load on.
 *
 * Gram–Schmidt over seeded gaussians. Orthonormal rather than merely random so
 * that the generating directions *are* the principal directions of the
 * noiseless data — see the note at the top of this file.
 */
function orthonormalDirections(count: number, d: number, rng: () => number): Matrix {
    const directions: Matrix = [];
    for (let f = 0; f < count; f += 1) {
        let candidate: Vector = Array.from({ length: d }, () => rng());
        for (const previous of directions) {
            const projection = dot(candidate, previous);
            candidate = candidate.map((v, i) => v - projection * previous[i]);
        }
        const length = norm(candidate);
        // A direction that collapsed into the span of the previous ones cannot
        // be orthogonalized; only reachable when `count` exceeds `d`.
        if (length < 1e-9) break;
        directions.push(candidate.map((v) => v / length));
    }
    return directions;
}

function generate(params: ExperimentParams, seed: number) {
    const factors = Math.round(Number(params.factors ?? 2));
    const noise = Number(params.noise ?? 0.4);
    const d = Math.round(Number(params.features ?? 24));
    const rng = seededRng(seed);
    const gaussian = () => rng.gaussian();
    const directions = orthonormalDirections(Math.min(factors, d), d, gaussian);
    const strength = directions.map((_, f) => 2 * FALLOFF ** f);
    const X: Matrix = Array.from({ length: SAMPLES }, () => {
        const row = new Array<number>(d).fill(BASELINE);
        directions.forEach((direction, f) => {
            const score = gaussian() * strength[f];
            for (let j = 0; j < d; j += 1) row[j] += score * direction[j];
        });
        for (let j = 0; j < d; j += 1) row[j] += noise * gaussian();
        return row;
    });
    return { X, directions };
}

/**
 * How far a recovered component lies out of the space the signal was built in,
 * in degrees. Zero means it lies entirely inside it.
 *
 * **Why the subspace and not "the angle to factor 1", which is what the spec's
 * readout line asks for.** That quantity is ill-posed whenever two factors have
 * comparable strength, and measuring it says so loudly: at two factors and
 * n = 80 it swings between 1° and 44° on nothing but the seed. This is not a
 * defect in the eigensolver — it is the near-degenerate eigenvector problem.
 * When two eigenvalues sit close together the *plane* they span is pinned down
 * firmly and the split within it is not, so PC1 is free to rotate anywhere in
 * that plane and still be a perfectly correct answer.
 *
 * Reporting the unstable number as a headline readout would teach that PCA is
 * unreliable, when what is actually true is subtler and more useful: PCA
 * recovers the *signal subspace* reliably and the individual axes inside it only
 * when their variances are well separated. The subspace angle is the quantity
 * that is well-posed for any factor count, is exactly the spec's question when
 * there is one factor, and still degrades with noise — which is what the
 * control that raises noise is for.
 *
 * The within-subspace instability is not hidden by this: it is what the
 * "Draw new sample" control exposes in the loading heatmap, which is where the
 * lab's own spec says to look for it.
 */
function angleToSubspace(vector: Vector, basis: Matrix): number {
    const length = norm(vector);
    if (length === 0 || basis.length === 0) return 0;
    // The basis is orthonormal by construction, so the projection is the sum of
    // the components along it and its length falls straight out of Pythagoras.
    const projected = Math.sqrt(
        basis.reduce((sum, direction) => sum + dot(vector, direction) ** 2, 0),
    );
    const ratio = Math.min(1, Math.max(0, projected / length));
    return (Math.acos(ratio) * 180) / Math.PI;
}

/** The `scaling` control, applied before anything is measured. */
function scaled(X: Matrix, scaling: string): Matrix {
    if (scaling === "standardized") return standardize(X);
    if (scaling === "mis-scaled") {
        // One feature in different units — micrometres against millimetres, or
        // raw counts against a normalized ratio. The most common way a real PCA
        // goes wrong, and a single click here.
        return X.map((row) => row.map((v, j) => (j === 0 ? v * 1000 : v)));
    }
    return X;
}

export function run(params: ExperimentParams, seed: number): ExperimentResult {
    const { X, directions } = generate(params, seed);
    const scaling = String(params.scaling ?? "raw");
    const centred = params.centering !== false;
    const measured = scaled(X, scaling);
    const d = measured[0].length;
    /* Centring is part of PCA's definition, not preprocessing: variance is
       measured *about the mean*. Turning it off does not skip a step — it
       measures second moments about the origin instead, which is what makes
       PC1 swing to the mean direction. */
    const analysed = centred ? center(measured) : measured;
    const C = centred
        ? covariance(measured)
        : Array.from({ length: d }, (_, i) =>
              Array.from({ length: d }, (_, j) =>
                  measured.reduce((sum, row) => sum + row[i] * row[j], 0) /
                  (SAMPLES - 1),
              ),
          );
    const { values, vectors } = symmetricEigen(C);
    const fractions = explainedVariance(values);
    const cumulative: number[] = [];
    fractions.reduce((running, fraction) => {
        const next = running + fraction;
        cumulative.push(next);
        return next;
    }, 0);
    const to90 = cumulative.findIndex((c) => c >= 0.9) + 1;
    // Scores: every sample in the basis the first two components define.
    const scores = analysed.map((row) => ({
        x: dot(row, vectors[0]),
        y: vectors.length > 1 ? dot(row, vectors[1]) : 0,
    }));
    const shown = Math.min(SHOWN, values.length);
    const componentLabels = Array.from({ length: shown }, (_, i) => `PC${i + 1}`);
    const featureLabels = Array.from({ length: d }, (_, j) => `f${j + 1}`);
    const heatmapRows = Math.min(HEATMAP_ROWS, vectors.length);
    const figures: FigureSpec[] = [
        {
            kind: "scatter",
            caption: "The samples, in the basis PCA found.",
            description:
                "A scatter of every sample projected onto the first two principal components. A cloud that is round carries no structure in this plane; one that is stretched along the horizontal axis is showing the variance PC1 captured.",
            xLabel: "PC1 score",
            yLabel: "PC2 score",
            groups: [{ label: "Samples", points: scores }],
        },
        {
            kind: "bar",
            caption: `Explained variance, first ${shown} components.`,
            description:
                "Bars showing the share of total variance each component carries, with the running cumulative share beside it. The elbow — where the bars drop to a flat tail — marks the true number of latent factors.",
            xLabel: "Component",
            yLabel: "Share of variance",
            categories: componentLabels,
            series: [{ label: "Explained", values: fractions.slice(0, shown) }],
            // A curve, not a second bar: it is a total *through* each component
            // rather than a magnitude *at* it, and as bars the two compete for
            // the same reading and bury the elbow.
            line: { label: "Cumulative", values: cumulative.slice(0, shown) },
        },
        {
            kind: "heatmap",
            caption: "What each component is made of.",
            description:
                "A grid of component-by-feature weights, diverging about zero. A component becomes interpretable here: a row with a few strong weights is a set of co-varying features, and a row of near-zero weights is noise.",
            xLabel: "Feature",
            yLabel: "Component",
            rows: componentLabels.slice(0, heatmapRows),
            columns: featureLabels,
            values: vectors.slice(0, heatmapRows).map((v) => [...v]),
        },
    ];
    const percent = (value: number) => `${(value * 100).toFixed(1)}%`;
    /* The angle to the true leading direction, which only means anything when
       there is one to compare against and the transform did not move it.
       Standardizing and mis-scaling both change the feature space the
       directions were defined in, so the comparison is withheld rather than
       reported as a number that looks meaningful and is not. */
    const comparable = scaling === "raw" && centred && directions.length > 0;
    const angle = comparable ? angleToSubspace(vectors[0], directions) : null;
    return {
        figures,
        readouts: [
            { label: "PC1 explained", value: percent(fractions[0] ?? 0) },
            {
                label: "PC1 + PC2",
                value: percent((fractions[0] ?? 0) + (fractions[1] ?? 0)),
            },
            {
                label: "Components to 90%",
                value: to90 > 0 ? `${to90} of ${values.length}` : "—",
            },
            {
                label: "PC1 off signal subspace",
                value:
                    angle === null
                        ? centred
                            ? "— (rescaled)"
                            : "— (uncentred)"
                        : `${angle.toFixed(1)}°`,
            },
        ],
    };
}

/** Re-exported for the tests, which assert against the generated truth. */
export const __testing = { generate, columnMeans };
