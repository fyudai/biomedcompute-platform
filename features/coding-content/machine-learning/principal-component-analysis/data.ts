import type { LabDefinition } from "../../types";

// The second fully authored lab, and the first outside Information Theory.
// It is the computational half of Math Class → Linear Algebra: the unit hub
// derives PCA from the SVD, and this builds both routes to it in plain Python.
//
// No scientific libraries, and here that is a constraint with teeth — PCA
// needs an eigensolver, so the lab writes one. `scripts/sync-pyodide.mjs`
// ships the stdlib and nothing else, which is the same standard the rest of
// the platform is held to and the reason section 5 can honestly be called
// "from scratch".
export const principalComponentAnalysisLab: LabDefinition = {
    id: "principal-component-analysis",
    title: "Principal Component Analysis",
    status: "available",
    level: "Intermediate",
    language: "Python",
    summary:
        "Implement PCA through the covariance eigendecomposition and the SVD, and reduce high-dimensional expression data.",

    // ---------------------------------------------------------------- 1
    overview: {
        motivation:
            "A single-cell experiment measures 20,000 genes per cell, but cells do not vary in 20,000 independent ways — they vary along a few dozen programs that whole sets of genes participate in. PCA is how you find those directions without being told what to look for: it rotates the feature space so the first axis carries as much variance as any direction can, the second as much of what is left, and so on. Almost every single-cell pipeline runs it before clustering, every genome-wide association study runs it to recover ancestry, and every one of them is doing the same thing — replacing correlated measurements with a small set of uncorrelated ones.",
        objectives: [
            "State PCA as an optimization problem — maximize projected variance — and recognize the eigenvalue equation as its solution.",
            "Implement a symmetric eigensolver from scratch, because PCA cannot be written without one.",
            "Build PCA twice: through the covariance eigendecomposition, and through the SVD of the centered data.",
            "Explain why the SVD route is the one production code uses, in terms of conditioning rather than convention.",
            "Read a scree plot and a reconstruction error, and connect the two by the Eckart–Young theorem.",
            "Say when PCA will mislead you — and recognize that its first component is very often a batch effect.",
        ],
        prerequisites: [
            {
                label: "Linear Algebra",
                href: "/math-class/core-foundations/linear-algebra",
                description:
                    "Eigenvectors, orthogonality, and the SVD — PCA is a change of basis and nothing more.",
            },
            {
                label: "Statistics",
                href: "/math-class/core-foundations/statistics",
                description:
                    "Variance and covariance, which are the only quantities PCA looks at.",
            },
        ],
    },

    // ---------------------------------------------------------------- 2
    problem: {
        question:
            "Given samples described by hundreds of correlated measurements, which few directions carry the structure — and how do we find them without being told what to look for?",
        statement:
            "Given an n × d data matrix X whose columns are correlated, find k ≪ d orthonormal directions such that projecting the samples onto them preserves as much of their total variance as any k directions can, and produce the coordinates of each sample in that reduced basis.",
        difficulties: [
            "Nothing labels the interesting directions. The method is unsupervised, so 'interesting' has to be replaced by a computable proxy — and PCA's choice of proxy is variance.",
            "The candidate directions are a continuum: every unit vector in ℝᵈ is a possible axis. This is an optimization over a sphere, not a search over a list.",
            "The measurements are on incomparable scales. A gene counted in the thousands will dominate one recorded as a ratio, purely because of its units.",
            "d is often larger than n — 20,000 genes, 500 cells — so the covariance matrix is singular and most of its eigenvalues are exactly zero.",
            "Forming the covariance matrix squares the condition number of the data, which can destroy exactly the small directions a scree plot is being read to find.",
        ],
        naiveApproaches: [
            {
                approach: "Keep the k features with the highest variance and discard the rest.",
                whyItFails:
                    "It can only choose among the axes you happened to measure. If the real variation is a program spread across fifty genes, no single gene is a good summary of it — but their weighted sum is, and only a rotation can find that sum.",
            },
            {
                approach: "Keep one feature from each cluster of correlated features.",
                whyItFails:
                    "Better, and it stays interpretable, but it throws away the averaging that makes a component robust — the chosen representative carries that gene's noise in full, where a component averages the noise down across all of them.",
            },
            {
                approach: "Search random directions and keep the highest-variance ones found.",
                whyItFails:
                    "The optimum has a closed form, so search is strictly worse than solving. It is also hopeless in high dimensions: a random direction in ℝᵈ is nearly orthogonal to any fixed one.",
            },
            {
                approach: "Run the eigendecomposition on the correlation matrix without thinking about it.",
                whyItFails:
                    "Not wrong — it is PCA on standardized data, and often the right choice — but it is a different analysis with different components, and doing it by accident means you cannot say which one you reported.",
            },
        ],
        assumptions: [
            "The structure worth keeping is the structure with large variance.",
            "Samples are rows, features are columns, and rows are independent draws.",
            "A linear subspace is an adequate summary — the data lies near a flat, not a curved, low-dimensional set.",
            "Features are on comparable scales, or have been standardized deliberately.",
        ],
    },

    // ---------------------------------------------------------------- 3
    mathReview: {
        summary:
            "PCA asks one question: which unit direction has the largest projected variance? Writing that as a constrained maximization and setting the Lagrangian to zero produces Cu = λu — so the answer is not merely computed by an eigensolver, it is an eigenvector by definition, and the variance it achieves is its eigenvalue.",
        definitions: [
            {
                term: "Centered data matrix",
                formula: "X̃ = X − 1μᵀ,  μ = (1/n) Σᵢ xᵢ",
                description:
                    "Every sample with the mean sample subtracted. Not preprocessing — variance is defined about the mean, so skipping this makes the first component point at the mean instead of at the variation.",
            },
            {
                term: "Sample covariance",
                formula: "C = (1/(n−1)) X̃ᵀX̃,  C ∈ ℝᵈˣᵈ",
                description:
                    "Entry Cᵢⱼ is the covariance of features i and j. Symmetric by construction, which is what guarantees a full set of real eigenvalues and orthogonal eigenvectors.",
            },
            {
                term: "Projected variance",
                formula: "Var(X̃u) = uᵀCu,  ‖u‖ = 1",
                description:
                    "The variance of the data after projecting onto direction u. This is the objective PCA maximizes, and it is a quadratic form in u — the Rayleigh quotient.",
            },
            {
                term: "The principal components",
                formula: "Cuⱼ = λⱼuⱼ,  λ₁ ≥ λ₂ ≥ … ≥ λ_d ≥ 0",
                description:
                    "The eigenvectors of C, ordered by eigenvalue. uⱼ is the j-th component; λⱼ is exactly the variance the data has along it.",
            },
            {
                term: "Scores (the reduced coordinates)",
                formula: "Z = X̃U_k,  U_k = [u₁ … u_k]",
                description:
                    "Each sample rewritten in the component basis. The columns of Z are uncorrelated with variances λ₁ … λ_k — the decorrelation is the whole point of the rotation.",
            },
            {
                term: "SVD of the centered data",
                formula: "X̃ = UΣVᵀ,  λⱼ = σⱼ² / (n−1)",
                description:
                    "The right singular vectors V are the principal components and the singular values give the variances. Same answer, obtained without ever forming C.",
            },
            {
                term: "Explained variance",
                formula: "λⱼ / Σᵢ λᵢ,  Σᵢ λᵢ = tr(C)",
                description:
                    "The fraction of total variance a component carries. The eigenvalues sum to the trace, so a rotation redistributes variance between axes but never creates or destroys it.",
            },
            {
                term: "Eckart–Young (truncation error)",
                formula: "min_{rank k} ‖X̃ − X̂‖²_F / (n−1) = Σ_{j>k} λⱼ",
                description:
                    "Keeping k components is the best rank-k approximation of the data, and the error it leaves is exactly the variance of the components you discarded. Nothing else with rank k does better.",
            },
        ],
        intuition: [
            "PCA fits an ellipsoid to the point cloud. The components are its axes and the square roots of the eigenvalues are its semi-axis lengths.",
            "Maximizing retained variance and minimizing squared reconstruction error are the same problem: total variance is fixed, so whatever the projection keeps, the residual loses.",
            "Orthogonality of the components is not imposed — it is inherited from the symmetry of C, via the spectral theorem.",
            "An eigenvalue of zero means a direction along which the data does not vary at all, i.e. an exact linear dependence between features. With d > n there are at least d − n + 1 of them.",
            "Components are defined up to sign, and only up to rotation within a group of equal eigenvalues. A perfectly isotropic cloud has no preferred axes and PCA returns an arbitrary basis for it.",
        ],
        inputs: [
            "An n × d matrix of real-valued measurements, samples in rows.",
            "The number of components k to retain, or a variance fraction to reach.",
            "A decision, made explicitly, about whether to standardize the columns first.",
        ],
        outputs: [
            "k orthonormal component vectors in ℝᵈ, ordered by decreasing variance.",
            "The variance λⱼ carried by each, and its share of the total.",
            "An n × k score matrix — the samples in the reduced basis.",
            "The mean vector, which is required to project new samples or to reconstruct.",
        ],
        assumptions: [
            "n ≥ 2, so the (n−1) denominator is defined.",
            "The data is centered before the covariance is formed.",
            "Eigenvalues are clamped at zero — round-off can make a true zero slightly negative, and a negative variance is meaningless.",
        ],
        mathClass: {
            label: "Math Class — Linear Algebra",
            href: "/math-class/core-foundations/linear-algebra",
            description:
                "Vectors and Vector Spaces · Matrices and Linear Transformations · Eigenvalues and Eigenvectors · SVD and Principal Component Analysis.",
        },
    },

    // ---------------------------------------------------------------- 4
    algorithm: {
        summary:
            "Center, form the covariance, diagonalize it, sort by eigenvalue. The only step that is not a few lines is the diagonalization, and the whole engineering decision of this lab is which eigensolver to write. The characteristic polynomial is unusable past 3 × 3; power iteration finds one vector at a time and stalls when eigenvalues are close. Cyclic Jacobi is about forty lines, converges quadratically, and stays accurate on the small eigenvalues — which is what a scree plot is read to find.",
        pipeline: [
            "Data matrix X (n samples × d features)",
            "Compute the mean of each column",
            "Center — subtract the mean sample from every row",
            "Form the d × d covariance matrix C",
            "Diagonalize C by cyclic Jacobi rotations",
            "Sort eigenpairs by decreasing eigenvalue; pin each sign",
            "Keep the first k components",
            "Project — scores Z = X̃U_k",
        ],
        pseudocode: `function PCA(X, k):
    mean ← COLUMN-MEANS(X)
    X̃    ← X − mean                        # broadcast over rows
    C    ← X̃ᵀX̃ / (n − 1)                   # d × d, symmetric

    λ, U ← JACOBI-EIGEN(C)
    sort λ, U by decreasing λ
    λ    ← MAX(λ, 0)                        # round-off, not physics
    return mean, U[1..k], λ[1..k]


function JACOBI-EIGEN(A):
    V ← IDENTITY(d)
    repeat until OFF-DIAGONAL-NORM(A) ≤ tol:
        for each pair p < q:
            θ ← (A[q][q] − A[p][p]) / (2·A[p][q])
            t ← sign(θ) / (|θ| + √(θ² + 1))   # the smaller root: |rotation| < 45°
            c ← 1 / √(t² + 1);  s ← t·c

            A ← JᵀAJ                          # zeroes A[p][q]; λ unchanged
            V ← VJ                            # accumulate the basis
    return DIAGONAL(A), COLUMNS(V)`,
        complexity: {
            time: "Θ(nd²) to form C, then Θ(d³) per Jacobi sweep with a handful of sweeps — so Θ(nd² + d³) overall.",
            space: "Θ(d²) for the covariance and the accumulated basis, plus the data itself.",
            note: "When d ≫ n — 20,000 genes, 500 cells — the d³ term dominates and the covariance is mostly zeros. Production code runs the SVD of the n × d matrix instead, or a truncated method that computes only the k components asked for.",
        },
    },

    // ---------------------------------------------------------------- 5
    implementation: {
        summary:
            "Plain Python and the math module. Matrices are lists of lists, which is slow and completely transparent — every operation PCA performs is visible as a loop rather than hidden behind a library call. The eigensolver is the substance of the lab; everything around it is bookkeeping.",
        samples: [
            {
                id: "matrix",
                caption: "Matrix helpers and the covariance",
                language: "python",
                code: `from math import fsum, sqrt, copysign


def transpose(A):
    """Rows become columns. Used to read a data matrix feature by feature."""
    return [list(column) for column in zip(*A)]


def column_means(X):
    """The average sample -- one mean per feature, in feature order."""
    n = len(X)
    return [fsum(column) / n for column in zip(*X)]


def center(X, mean=None):
    """Subtract the mean sample from every row.

    This is not preprocessing; it is part of the definition. PCA looks for
    directions of *variance*, and variance is measured about the mean.
    """
    if mean is None:
        mean = column_means(X)
    return [[value - mu for value, mu in zip(row, mean)] for row in X]


def covariance(Xc):
    """Sample covariance of already-centered data, with Bessel's (n-1).

    Only the upper triangle is computed -- the matrix is symmetric by
    construction, and mirroring it is cheaper than recomputing it, as well as
    guaranteeing the exact symmetry the eigensolver relies on.
    """
    n = len(Xc)
    if n < 2:
        raise ValueError("covariance needs at least two samples")

    d = len(Xc[0])
    C = [[0.0] * d for _ in range(d)]
    for i in range(d):
        for j in range(i, d):
            c = fsum(row[i] * row[j] for row in Xc) / (n - 1)
            C[i][j] = c
            C[j][i] = c
    return C


def dot(u, v):
    return fsum(a * b for a, b in zip(u, v))


def norm(v):
    return sqrt(dot(v, v))`,
                explanation:
                    "fsum rather than sum throughout: the covariance entries are sums of n products that alternate in sign, which is the case where naive summation loses the most, and the small eigenvalues read off a scree plot are differences of exactly these numbers.",
                runnable: {
                    demo: `# Three features. The third is almost exactly twice the first; the
# second was chosen to be exactly uncorrelated with both.
X = [
    [2.0, 6.5, 4.1],
    [4.0, 6.9, 7.9],
    [6.0, 6.9, 12.1],
    [8.0, 6.5, 15.9],
]

print("means     ", [round(m, 3) for m in column_means(X)])
print()
print("covariance")
for row in covariance(center(X)):
    print("  " + "  ".join(f"{value:8.3f}" for value in row))

# Read the off-diagonal: features 1 and 3 covary strongly, and feature 2 is
# uncoupled from both. That block structure is everything PCA will use -- it
# never looks at the raw values again, only at this matrix.`,
                },
            },
            {
                id: "jacobi",
                caption: "A symmetric eigensolver, by cyclic Jacobi rotation",
                language: "python",
                code: `def jacobi_eigen(A, tol=1e-12, max_sweeps=60):
    """Eigenvalues and eigenvectors of a symmetric matrix.

    Repeatedly applies a plane rotation chosen to zero one off-diagonal entry.
    Every rotation is orthogonal, so the eigenvalues never move -- only the
    off-diagonal mass shrinks, and it shrinks quadratically once the matrix is
    nearly diagonal. Returns (values, vectors) with vectors[j] the unit
    eigenvector belonging to values[j].
    """
    n = len(A)
    A = [row[:] for row in A]                       # never mutate the caller's
    V = [[1.0 if i == j else 0.0 for j in range(n)] for i in range(n)]

    for _ in range(max_sweeps):
        off = sqrt(fsum(A[i][j] ** 2
                        for i in range(n) for j in range(n) if i != j))
        if off <= tol:
            break

        for p in range(n - 1):
            for q in range(p + 1, n):
                if abs(A[p][q]) <= tol:
                    continue

                # The angle that makes the new A[p][q] exactly zero. Taking
                # the smaller root keeps every rotation under 45 degrees,
                # which is what stops round-off from accumulating.
                theta = (A[q][q] - A[p][p]) / (2.0 * A[p][q])
                t = copysign(1.0, theta) / (abs(theta) + sqrt(theta * theta + 1.0))
                c = 1.0 / sqrt(t * t + 1.0)
                s = t * c

                for k in range(n):                  # columns p, q of A
                    akp, akq = A[k][p], A[k][q]
                    A[k][p] = c * akp - s * akq
                    A[k][q] = s * akp + c * akq
                for k in range(n):                  # rows p, q of A
                    apk, aqk = A[p][k], A[q][k]
                    A[p][k] = c * apk - s * aqk
                    A[q][k] = s * apk + c * aqk
                for k in range(n):                  # accumulate the basis
                    vkp, vkq = V[k][p], V[k][q]
                    V[k][p] = c * vkp - s * vkq
                    V[k][q] = s * vkp + c * vkq

    values = [A[i][i] for i in range(n)]
    vectors = [[V[row][j] for row in range(n)] for j in range(n)]
    return values, vectors


def sort_eigenpairs(values, vectors):
    """Largest eigenvalue first, with each eigenvector's sign pinned.

    An eigenvector is only defined up to sign, so two correct runs can return
    v and -v and mirror a whole scatter plot. Forcing the largest-magnitude
    entry positive makes the output reproducible without changing the model.
    """
    order = sorted(range(len(values)), key=lambda j: values[j], reverse=True)
    values = [values[j] for j in order]
    vectors = [vectors[j] for j in order]

    fixed = []
    for v in vectors:
        pivot = max(range(len(v)), key=lambda i: abs(v[i]))
        fixed.append([-x for x in v] if v[pivot] < 0 else list(v))
    return values, fixed`,
                explanation:
                    "This is the one piece of PCA that is genuinely an algorithm rather than a definition, and it is why the naive approaches in section 2 exist — before Jacobi (1846) there was no practical way to get more than a couple of eigenvectors out of a matrix.",
                runnable: {
                    requires: ["matrix"],
                    demo: `A = [
    [4.0, 1.0, 0.0],
    [1.0, 3.0, 1.0],
    [0.0, 1.0, 2.0],
]

values, vectors = sort_eigenpairs(*jacobi_eigen(A))

for value, u in zip(values, vectors):
    Au = [dot(row, u) for row in A]
    residual = max(abs(a - value * b) for a, b in zip(Au, u))
    print(f"lambda = {value: .6f}   ||Au - lambda u|| <= {residual:.2e}")

print()
print(f"trace check: {fsum(values):.6f} == {fsum(A[i][i] for i in range(3)):.6f}")
print(f"u1 . u2   = {dot(vectors[0], vectors[1]):+.2e}  (orthogonal)")`,
                },
            },
            {
                id: "pca",
                caption: "PCA through the covariance eigendecomposition",
                language: "python",
                code: `def pca(X, k=None):
    """Principal component analysis of X (samples in rows).

    Returns a dict: 'mean', 'components' (k unit vectors, most variance
    first), 'variances' (the eigenvalues, in the data's squared units),
    'explained' (each as a fraction of the total), and 'total_variance'.
    """
    mean = column_means(X)
    Xc = center(X, mean)
    values, vectors = sort_eigenpairs(*jacobi_eigen(covariance(Xc)))

    # Round-off can push a true zero eigenvalue slightly negative. A variance
    # cannot be negative, and a negative one would poison 'explained'.
    values = [max(value, 0.0) for value in values]

    total = fsum(values)
    if k is None:
        k = len(values)

    return {
        "mean": mean,
        "components": vectors[:k],
        "variances": values[:k],
        "explained": [value / total for value in values[:k]],
        "total_variance": total,
    }


def transform(X, model):
    """Coordinates of each sample in the component basis -- the 'scores'.

    Centering uses the *model's* mean, not this batch's. Re-centering new
    samples on their own mean is the most common way to leak information
    between a training set and a test set.
    """
    Xc = center(X, model["mean"])
    return [[dot(row, component) for component in model["components"]]
            for row in Xc]


def reconstruct(scores, model):
    """Back to the original feature space from k coordinates.

    Exact when k is the full dimension. Otherwise this is the closest
    k-dimensional approximation that exists, in total squared error.
    """
    mean = model["mean"]
    out = []
    for score in scores:
        row = list(mean)
        for weight, component in zip(score, model["components"]):
            for i, value in enumerate(component):
                row[i] += weight * value
        out.append(row)
    return out


def make_data(n=80, seed=11):
    """Six correlated 'genes' driven by two latent factors, plus noise.

    A dataset whose true dimensionality is known, so the answer PCA gives can
    be checked against something other than itself.
    """
    import random
    rng = random.Random(seed)

    loadings = [
        (1.0, 0.0), (0.9, 0.2), (0.7, -0.4),
        (0.0, 1.0), (0.2, 0.9), (-0.3, 0.8),
    ]
    rows = []
    for _ in range(n):
        f1, f2 = rng.gauss(0, 1), rng.gauss(0, 1)
        rows.append([5.0 + a * f1 + b * f2 + rng.gauss(0, 0.25)
                     for a, b in loadings])
    return rows`,
                explanation:
                    "Every line after the eigendecomposition is bookkeeping — sorting, clamping, slicing. That is the honest shape of PCA: one hard numerical step surrounded by conventions, and most of the mistakes people make are in the conventions.",
                runnable: {
                    requires: ["matrix", "jacobi"],
                    demo: `X = make_data()
model = pca(X)

print(f"{'PC':>3}{'variance':>12}{'explained':>12}{'cumulative':>13}")
running = 0.0
for j, (var, frac) in enumerate(zip(model["variances"], model["explained"]), 1):
    running += frac
    print(f"{j:>3}{var:>12.4f}{frac:>11.1%}{running:>13.1%}")

print()
print("The data was built from two latent factors, and two components")
print(f"recover {sum(model['explained'][:2]):.1%} of the variance. The remaining four")
print("components are the noise floor -- roughly equal, and small.")

print()
print("PC1 loadings:", [round(w, 3) for w in model["components"][0]])
print("PC2 loadings:", [round(w, 3) for w in model["components"][1]])`,
                },
            },
            {
                id: "svd",
                caption: "The same model, through the SVD",
                language: "python",
                code: `def jacobi_svd(A, tol=1e-12, max_sweeps=60):
    """Thin SVD of an n x d matrix, by one-sided Jacobi.

    Rotates pairs of *columns* until they are mutually orthogonal. At that
    point each column's length is a singular value and its direction is a left
    singular vector, and the accumulated rotations are the right singular
    vectors.

    The reason to have this at all: it never forms A^T A. Squaring a matrix
    squares its condition number, so a direction that is representable in A
    can be numerically absent from the covariance built out of it.
    """
    n, d = len(A), len(A[0])
    U = [row[:] for row in A]
    V = [[1.0 if i == j else 0.0 for j in range(d)] for i in range(d)]

    for _ in range(max_sweeps):
        largest = 0.0
        for p in range(d - 1):
            for q in range(p + 1, d):
                alpha = fsum(U[i][p] * U[i][p] for i in range(n))
                beta = fsum(U[i][q] * U[i][q] for i in range(n))
                gamma = fsum(U[i][p] * U[i][q] for i in range(n))

                scale = sqrt(alpha * beta)
                if scale == 0.0 or abs(gamma) <= tol * scale:
                    continue
                largest = max(largest, abs(gamma) / scale)

                # Identical algebra to jacobi_eigen -- this *is* that rotation,
                # applied to the Gram matrix U^T U without ever building it.
                zeta = (beta - alpha) / (2.0 * gamma)
                t = copysign(1.0, zeta) / (abs(zeta) + sqrt(zeta * zeta + 1.0))
                c = 1.0 / sqrt(t * t + 1.0)
                s = t * c

                for i in range(n):
                    uip, uiq = U[i][p], U[i][q]
                    U[i][p] = c * uip - s * uiq
                    U[i][q] = s * uip + c * uiq
                for i in range(d):
                    vip, viq = V[i][p], V[i][q]
                    V[i][p] = c * vip - s * viq
                    V[i][q] = s * vip + c * viq

        if largest == 0.0:
            break

    singular = [norm([U[i][j] for i in range(n)]) for j in range(d)]
    right = [[V[i][j] for i in range(d)] for j in range(d)]
    return singular, right


def pca_via_svd(X, k=None):
    """The same model as pca(), from the centered data matrix directly.

    sigma_j^2 / (n - 1) is the j-th variance and the right singular vectors
    are the components. This is the route every production implementation
    takes, for the conditioning reason above and no other.
    """
    mean = column_means(X)
    Xc = center(X, mean)
    n = len(Xc)

    singular, right = jacobi_svd(Xc)
    values = [sigma * sigma / (n - 1) for sigma in singular]
    values, vectors = sort_eigenpairs(values, right)

    total = fsum(values)
    if k is None:
        k = len(values)
    return {
        "mean": mean,
        "components": vectors[:k],
        "variances": values[:k],
        "explained": [value / total for value in values[:k]],
        "total_variance": total,
    }`,
                explanation:
                    "The two routes are the same rotation applied in two places — to C explicitly, or to the columns of X̃ implicitly. Reading them side by side is the clearest way to see that the SVD is not a different method for PCA but a better-conditioned way of running the same one.",
                runnable: {
                    requires: ["matrix", "jacobi", "pca"],
                    demo: `X = make_data()
a, b = pca(X), pca_via_svd(X)

print(f"{'PC':>3}{'covariance route':>20}{'SVD route':>14}{'|difference|':>16}")
for j, (va, vb) in enumerate(zip(a["variances"], b["variances"]), 1):
    print(f"{j:>3}{va:>20.10f}{vb:>14.10f}{abs(va - vb):>16.2e}")

print()
for j, (u, v) in enumerate(zip(a["components"], b["components"]), 1):
    print(f"PC{j}: |u . v| = {abs(dot(u, v)):.12f}   (1.0 means identical)")

print()
print("Now the case that separates them, isolated to the squaring step.")
print("A^T A is formed in floating point, and 1 + eps^2 rounds to 1:")

eps = 1e-9
A = [[1.0, 1.0], [eps, 0.0], [0.0, eps]]
gram = [[fsum(A[i][p] * A[i][q] for i in range(3)) for q in range(2)]
        for p in range(2)]

print(f"  1 + eps^2 == 1.0  ->  {1.0 + eps * eps == 1.0}")
print(f"  Gram = {gram}   (exactly singular, and it should not be)")
print()

by_gram, _ = sort_eigenpairs(*jacobi_eigen(gram))
by_svd = sorted((sigma * sigma for sigma in jacobi_svd(A)[0]), reverse=True)

print(f"{'':>8}{'via A^T A':>17}{'via SVD of A':>17}{'exact':>17}")
print(f"{'large':>8}{by_gram[0]:>17.6e}{by_svd[0]:>17.6e}{2 + eps * eps:>17.6e}")
print(f"{'small':>8}{by_gram[1]:>17.6e}{by_svd[1]:>17.6e}{eps * eps:>17.6e}")
print()
print("The small direction is present in A and gone from A^T A. That is the")
print("entire reason production PCA goes through the SVD.")`,
                },
            },
            {
                id: "checks",
                caption: "Checking the implementation against the theory",
                language: "python",
                code: `X = make_data()
model = pca(X)
d = len(X[0])

# Components are unit length and mutually orthogonal -- the spectral theorem,
# which applies because a covariance matrix is symmetric.
for i, u in enumerate(model["components"]):
    assert abs(norm(u) - 1.0) < 1e-9, i
    for j, v in enumerate(model["components"]):
        if i != j:
            assert abs(dot(u, v)) < 1e-9, (i, j)

# A rotation moves variance between axes but never creates or destroys it:
# the eigenvalues sum to the trace of the covariance matrix.
raw_total = fsum(covariance(center(X))[i][i] for i in range(d))
assert abs(model["total_variance"] - raw_total) < 1e-9

# The scores are uncorrelated, with variances equal to the eigenvalues.
# This is what "PCA decorrelates the data" means, stated as an assertion.
scores = transform(X, model)
S = covariance(center(scores))
for i in range(d):
    assert abs(S[i][i] - model["variances"][i]) < 1e-9, i
    for j in range(d):
        if i != j:
            assert abs(S[i][j]) < 1e-9, (i, j)

# Keeping every component loses nothing -- it is a change of basis.
back = reconstruct(scores, model)
assert max(abs(a - b) for ra, rb in zip(X, back) for a, b in zip(ra, rb)) < 1e-9

# Truncating to k costs exactly the variance of the components dropped.
# Eckart-Young, checked rather than quoted.
for k in range(1, d):
    small = pca(X, k)
    residual = fsum(
        sum((a - b) ** 2 for a, b in zip(row, approx))
        for row, approx in zip(X, reconstruct(transform(X, small), small))
    ) / (len(X) - 1)
    assert abs(residual - fsum(model["variances"][k:])) < 1e-8, k

# Both routes agree, up to the sign convention sort_eigenpairs pins down.
alt = pca_via_svd(X)
for a, b in zip(model["variances"], alt["variances"]):
    assert abs(a - b) < 1e-8
for u, v in zip(model["components"], alt["components"]):
    assert abs(abs(dot(u, v)) - 1.0) < 1e-8`,
                explanation:
                    "Each assertion pins down one statement from the Mathematical Review, so a failure tells you which piece of the theory the code has broken. The Eckart–Young check is the most valuable of them: it is the only one that would catch a wrong sort order.",
                runnable: {
                    requires: ["matrix", "jacobi", "pca", "svd"],
                    demo: `print("all checks passed")
print()

# The truncation identity, printed rather than asserted.
print(f"{'k kept':>7}{'residual variance':>20}{'sum of dropped':>17}")
for k in range(1, d):
    small = pca(X, k)
    residual = fsum(
        sum((a - b) ** 2 for a, b in zip(row, approx))
        for row, approx in zip(X, reconstruct(transform(X, small), small))
    ) / (len(X) - 1)
    print(f"{k:>7}{residual:>20.6f}{fsum(model['variances'][k:]):>17.6f}")

# Try breaking one: reverse=False in sort_eigenpairs, and rerun.`,
                },
            },
        ],
        numericalNotes: [
            "Forming C = X̃ᵀX̃ squares the condition number of X̃, and the damage is done when a small contribution is added to a large one: if the diagonal entry is 1 and the direction contributes 10⁻¹⁸, the sum rounds to 1 and the direction is gone. A feature that is merely on a small scale survives fine — it lands in its own entry, and floating point has the dynamic range for it. The demo above is built to separate those two cases, because conflating them is how the SVD argument usually gets stated wrong.",
            "A true zero eigenvalue lands at ±1e−16 in practice. Clamping at zero is required, not cosmetic: a negative variance produces a negative explained-variance share and nonsense downstream.",
            "Eigenvectors are defined only up to sign, so the same model can flip between runs, platforms, or library versions. Pinning the sign is what makes a saved figure reproducible.",
            "When two eigenvalues are nearly equal, their individual eigenvectors are ill-conditioned even though the plane they span is not. Interpreting 'PC3 versus PC4' when λ₃ ≈ λ₄ reads noise as structure.",
            "fsum keeps the covariance entries exact to a rounding. This matters most for the small eigenvalues, which are differences of large nearly-equal sums — the same numbers a scree plot is read to compare.",
            "Jacobi's cost is Θ(d³) per sweep, so d in the thousands is out of reach for this implementation. That is a limit of the loop, not of the method: the algorithm is the same one LAPACK uses for symmetric matrices.",
        ],
    },

    // ---------------------------------------------------------------- 6
    intuition: {
        summary:
            "Predict each answer before running the code. PCA is unusually easy to run and unusually easy to misread, and the gap between prediction and output is where that gets fixed.",
        probes: [
            {
                question: "You multiply one feature by 1000 — a unit change, nothing more — and rerun PCA. What happens to the components?",
                expectation:
                    "PC1 turns to point almost exactly along that feature. Variance is not scale-invariant, so the choice of units is a choice of weighting. This is why PCA on raw features and PCA on standardized features are different analyses, and why the correlation-matrix version exists.",
            },
            {
                question: "You forget to center the data. What is PC1?",
                expectation:
                    "Roughly the direction of the mean sample, because the uncentered second-moment matrix is dominated by μμᵀ when the mean is large relative to the spread. The result looks plausible and is meaningless — every sample scores highly on it.",
            },
            {
                question: "You duplicate every sample, doubling n. What changes?",
                expectation:
                    "Nothing in the components, and essentially nothing in the eigenvalues — the covariance is an average, so duplicating the sample leaves it fixed up to the (n−1) correction. PCA sees the shape of the cloud, not how many points are in it.",
            },
            {
                question: "You add 500 pure-noise features to a dataset of 10 real ones. Where does the noise go?",
                expectation:
                    "Into a long flat tail of small components — but it also contaminates the real ones, because with finite n the noise directions have nonzero sample correlation with the signal. Explained variance for the top components drops, and the scree plot's elbow gets harder to find.",
            },
            {
                question: "Two components come back with almost equal eigenvalues. How much can you say about each one?",
                expectation:
                    "Almost nothing individually. Any rotation within their shared plane is an equally valid pair of eigenvectors, so the individual loadings are arbitrary. The plane they span is well determined; the axes inside it are not.",
            },
            {
                question: "Your samples were run in two batches, and PC1 separates them cleanly. Is that a finding?",
                expectation:
                    "It is a finding about the batches. PCA maximizes variance, and technical variation between batches is very often larger than the biological effect being studied — so PC1 separating by batch is the expected result, not a surprising one, and it has to be removed or modeled before anything else is interpreted.",
            },
            {
                question: "The data lies on a curved one-dimensional path — a differentiation trajectory, say. How many components does PCA need?",
                expectation:
                    "Several, and it still will not represent it as one dimension. PCA can only fit flats, so a curve gets straightened into the subspace containing it. The intrinsic dimension is 1 and the linear dimension is not, which is the entire motivation for manifold learning.",
            },
        ],
    },

    // ---------------------------------------------------------------- 7
    experiment: {
        status: "live",
        summary:
            "Generate a cloud with a known number of latent factors, watch the scree plot separate signal from noise, and then break it — rescale a feature, skip the centering, add noise dimensions — and see which conclusions survive.",
        controls: [
            {
                id: "factors",
                label: "Latent factors",
                kind: "slider",
                range: "1 – 6",
                description:
                    "The true dimensionality of the generated data. The scree plot should show an elbow here, and the exercise is to find it without being told.",
                min: 1,
                max: 6,
                step: 1,
                initial: 2,
            },
            {
                id: "noise",
                label: "Noise level",
                kind: "slider",
                range: "0 – 2 (standard deviations)",
                description:
                    "Raises the flat tail until the elbow disappears into it.",
                min: 0,
                max: 2,
                step: 0.05,
                initial: 0.4,
            },
            {
                id: "features",
                label: "Feature count d",
                kind: "slider",
                range: "2 – 120",
                description:
                    "Adds pure-noise dimensions at fixed n = 80, sweeping past n into the d > n regime where most eigenvalues are exactly zero.",
                min: 2,
                max: 120,
                step: 1,
                initial: 24,
            },
            {
                id: "scaling",
                label: "Feature scaling",
                kind: "dropdown",
                range: "raw · standardized · one feature ×1000",
                description:
                    "Switches between the covariance and correlation versions, and shows what a single mis-scaled feature does to PC1.",
                initial: "raw",
                options: [
                    { value: "raw", label: "Raw (covariance)" },
                    { value: "standardized", label: "Standardized (correlation)" },
                    { value: "mis-scaled", label: "One feature ×1000" },
                ],
            },
            {
                id: "centering",
                label: "Center the data",
                kind: "checkbox",
                description:
                    "Off, PC1 swings to the mean direction — the failure from section 6, made visible in one click.",
                initial: true,
            },
            {
                id: "resample",
                label: "Draw new sample",
                kind: "generator",
                description:
                    "Redraws at fixed parameters, exposing how much the small eigenvalues and their loadings move between samples.",
            },
        ],
        visualizations: [
            {
                title: "Score scatter (PC1 vs PC2)",
                description:
                    "Samples in the reduced basis, with the principal axes drawn over the original cloud alongside — the rotation and its result, side by side.",
            },
            {
                title: "Scree plot",
                description:
                    "Explained variance per component, with the cumulative curve overlaid and the true factor count marked once the parameters are revealed.",
            },
            {
                title: "Reconstruction at k",
                description:
                    "The data recovered from k components against the original, with the residual variance shown next to the sum of the discarded eigenvalues — Eckart–Young as a live readout.",
            },
            {
                title: "Loading heatmap",
                description:
                    "Component-by-feature weights, which is where a component becomes interpretable as a set of co-varying genes rather than an abstract direction.",
            },
        ],
        readouts: [
            "Explained variance per component, and cumulative",
            "Components needed to reach 90% of the variance",
            "Residual variance at the current k",
            "How far PC1 lies outside the subspace the signal was generated in",
        ],
    },

    // ---------------------------------------------------------------- 8
    dataset: {
        name: "Bulk gene-expression matrix (samples × genes)",
        modality: "Transcriptomics — RNA-seq or microarray expression tables",
        description:
            "A matrix with one row per sample and one column per gene, entries being normalized expression levels — typically log-transformed counts. A few hundred samples against ten to twenty thousand genes, which is the d ≫ n regime: the covariance matrix is 20,000 × 20,000, singular, and never formed in practice.",
        task: "Log-transform and standardize the genes, take the top few thousand by variance to make the problem tractable, run PCA, and plot the samples on PC1 against PC2 colored by tissue, by condition, and — importantly — by sequencing batch. Then read the loadings of the leading components to see which genes drive each one.",
        interpretation:
            "The score plot usually separates tissues on the first two or three components, because tissue identity is the largest source of expression variation there is. What matters more is what else separates: if samples split by batch, by RNA integrity, or by processing date on a leading component, that variation is larger than the biology and must be regressed out or modeled before any comparison is trusted. PCA's honesty about this is its main practical value — it will show you the largest effect in your data whether or not you wanted to see it.",
        sources: [
            {
                label: "GTEx Portal — bulk expression across human tissues",
                href: "https://gtexportal.org/home/datasets",
                note: "The canonical demonstration: tissue separation on the leading components is unmistakable.",
            },
            {
                label: "NCBI Gene Expression Omnibus (GEO)",
                href: "https://www.ncbi.nlm.nih.gov/geo/",
                note: "Per-study expression matrices, most small enough to run through this lab's implementation after variance filtering.",
            },
            {
                label: "Human Cell Atlas — single-cell data portal",
                href: "https://data.humancellatlas.org/",
                note: "The single-cell case, where PCA to ~50 components is a mandatory step before clustering or UMAP.",
            },
        ],
    },

    // ---------------------------------------------------------------- 9
    assessment: {
        strengths: [
            "It has a closed-form optimum. There is no initialization, no learning rate, and no local minimum to escape.",
            "Deterministic and reproducible up to component sign, which is a real advantage over the stochastic embeddings often used beside it.",
            "The components are orthogonal and the scores uncorrelated, which is exactly what downstream methods assuming independent inputs want.",
            "Explained variance is a principled stopping rule — you can say what you kept and what it cost.",
            "It is optimal in a precise sense: no rank-k linear approximation beats it in squared error (Eckart–Young).",
            "The loadings are interpretable. A component is a weighted set of genes, and that set is often recognizable as a pathway.",
        ],
        limitations: [
            "Only linear structure. A curved manifold gets flattened, and its intrinsic dimension is overstated.",
            "Variance is a proxy for interest and frequently the wrong one — a small-variance direction can carry the entire clinical signal.",
            "Not scale-invariant, so results depend on a preprocessing choice that is rarely reported.",
            "Components mix all d features, so a 'reduced' representation is still a function of every original measurement — it reduces dimension, not the number of assays you need.",
            "Sensitive to outliers, because squared error is. A handful of aberrant samples can define PC1 by themselves.",
            "It is unsupervised and knows nothing about labels. If you have them, LDA or a supervised method will find the discriminative directions PCA has no reason to prefer.",
            "With d ≫ n the sample eigenvalues are badly biased — spread wider than the truth — so explained-variance percentages are optimistic.",
        ],
        failureCases: [
            {
                scenario: "Features left on their native scales, one of them in much larger units.",
                consequence:
                    "PC1 is that feature, and the analysis reports a unit choice as a discovery. Standardize, or justify in writing why you did not.",
            },
            {
                scenario: "Samples processed in distinct batches.",
                consequence:
                    "Leading components separate by batch rather than by condition. Every downstream cluster is then a batch, and the result is reproducible and wrong.",
            },
            {
                scenario: "PCA fitted on the full dataset before splitting into train and test.",
                consequence:
                    "The test samples influenced the basis they are evaluated in. Accuracy is optimistically biased — this is why transform() uses the model's stored mean rather than recentering.",
            },
            {
                scenario: "A few extreme outliers, from a failed run or a sample-swap.",
                consequence:
                    "The top component points at the outliers and the remaining samples collapse near the origin. Visible immediately in a score plot, and invisible in the variance table.",
            },
            {
                scenario: "Data on a curved low-dimensional manifold — a developmental trajectory.",
                consequence:
                    "A one-dimensional structure needs many components, none interpretable. Reach for diffusion maps or UMAP, and use PCA only as the denoising step in front of them.",
            },
            {
                scenario: "Interpreting individual loadings when two eigenvalues are nearly equal.",
                consequence:
                    "The split between those components is arbitrary. Any conclusion about one of them separately is a statement about round-off.",
            },
        ],
    },

    // ---------------------------------------------------------------- 10
    exercises: [
        {
            id: "e1",
            kind: "complete-the-code",
            prompt:
                "Write `pca_correlation(X, k)` that standardizes each feature to unit variance before the covariance step — PCA on the correlation matrix. Run both versions on a dataset where one feature has been multiplied by 1000, and report how many components each needs to reach 90% of the variance.",
            hint: "Standardizing means the covariance of the standardized data has ones on its diagonal, so the eigenvalues sum to d.",
        },
        {
            id: "e2",
            kind: "modify",
            prompt:
                "Delete the centering step from `pca()` and rerun on `make_data()`. Compare the first component's loadings against the mean vector, normalized. Then explain in one sentence why the effect gets worse as you add a constant offset to every feature.",
            hint: "Without centering you are diagonalizing E[xxᵀ] rather than E[(x−μ)(x−μ)ᵀ], and the two differ by μμᵀ.",
        },
        {
            id: "e3",
            kind: "improve",
            prompt:
                "`jacobi_eigen` sweeps every pair every time. Implement the classical variant that instead finds the largest off-diagonal entry at each step, and count rotations to convergence for both on a 6 × 6 covariance. Which is faster in rotations, and which is faster in wall-clock — and why are those different answers?",
            hint: "Searching for the maximum costs Θ(d²) per rotation, while a cyclic sweep costs nothing to choose.",
        },
        {
            id: "e4",
            kind: "compare",
            prompt:
                "Build a dataset with 40 samples and 200 features, only 3 of which carry real structure. Run both `pca` and `pca_via_svd`, then compare their eigenvalues past the third. How many are exactly zero in theory, and how many are numerically zero in each route?",
            hint: "The rank of a centered n × d matrix is at most n − 1, regardless of how large d is.",
        },
        {
            id: "e5",
            kind: "analyze",
            prompt:
                "Take the reconstruction identity from the checks listing and plot residual variance against k for `make_data()` with noise levels 0.1, 0.5, and 1.0. At which k does the curve flatten in each case, and does the flattening point recover the true number of latent factors?",
        },
        {
            id: "e6",
            kind: "open-ended",
            prompt:
                "Construct a dataset where PCA actively destroys the signal: two classes that are perfectly separable along a low-variance direction, buried under a high-variance direction that carries no class information. Then show that a supervised method finds the direction PCA discarded.",
            hint: "Make the within-class spread along one axis much larger than the between-class distance along another.",
        },
    ],

    // ---------------------------------------------------------------- 11
    nextPaths: {
        mathClass: [
            {
                label: "Linear Algebra",
                href: "/math-class/core-foundations/linear-algebra",
                description:
                    "Eigenvalues, the spectral theorem, and the SVD that this lab computes by hand.",
            },
            {
                label: "Statistics",
                href: "/math-class/core-foundations/statistics",
                description:
                    "Covariance estimation, and why sample eigenvalues are biased when d approaches n.",
            },
            {
                label: "Manifold Learning",
                href: "/math-class/advanced-modeling/manifold-learning",
                description:
                    "What to do when the low-dimensional structure is curved and PCA cannot represent it.",
            },
        ],
        codingLabs: [
            {
                label: "Clustering — k-Means and Hierarchical",
                href: "/coding-labs/machine-learning",
                description:
                    "The step that almost always follows PCA, and the reason the reduction is done at all.",
            },
            {
                label: "Linear Regression by Gradient Descent",
                href: "/coding-labs/machine-learning",
                description:
                    "Least squares as projection — the same geometry, with a target to project onto.",
            },
            {
                label: "Mutual Information",
                href: "/coding-labs/information-theory",
                description:
                    "A dependence measure that, unlike covariance, does not assume the relationship is linear.",
            },
        ],
        researchApplications: [
            {
                label: "Genomics",
                href: "/research-applications",
                description:
                    "Population structure from genotype matrices, and its role as a confounder in association studies.",
            },
            {
                label: "Neuroimaging",
                href: "/research-applications",
                description:
                    "Component decomposition of fMRI and EEG, where PCA is the denoising step before source separation.",
            },
        ],
    },

    // ---------------------------------------------------------------- 12
    reading: [
        {
            label: "Pearson (1901) — On Lines and Planes of Closest Fit to Systems of Points in Space",
            href: "https://doi.org/10.1080/14786440109462720",
            note: "The original, and it defines PCA by minimizing distance to a fitted line — the reconstruction view, twenty-five years before the variance view.",
        },
        {
            label: "Hotelling (1933) — Analysis of a Complex of Statistical Variables into Principal Components",
            href: "https://doi.org/10.1037/h0071325",
            note: "Where the variance-maximizing formulation and the name both come from.",
        },
        {
            label: "Shlens — A Tutorial on Principal Component Analysis",
            href: "https://arxiv.org/abs/1404.1100",
            note: "The clearest short account of why the SVD and the covariance eigendecomposition are the same thing.",
        },
        {
            label: "Golub & Van Loan — Matrix Computations (4th ed.)",
            note: "§8.4 is the reference for the Jacobi method implemented here, including the convergence argument and the one-sided variant.",
        },
        {
            label: "Jolliffe & Cadima (2016) — Principal Component Analysis: A Review and Recent Developments",
            href: "https://doi.org/10.1098/rsta.2015.0202",
            note: "Open access. The best survey of what PCA is used for and where practitioners get it wrong.",
        },
        {
            label: "Novembre et al. (2008) — Genes Mirror Geography Within Europe",
            href: "https://doi.org/10.1038/nature07331",
            note: "Two principal components of a genotype matrix reproduce a map of Europe. The most striking demonstration of the method there is.",
        },
    ],

    // ---------------------------------------------------------------- 13
    notes: [
        {
            id: "why-eigenvectors",
            title: "Why the answer is an eigenvector",
            body: [
                "PCA maximizes uᵀCu subject to uᵀu = 1. Form the Lagrangian L = uᵀCu − λ(uᵀu − 1) and differentiate: ∂L/∂u = 2Cu − 2λu, which is zero exactly when Cu = λu. So the stationary directions of projected variance are precisely the eigenvectors of C — the eigenvalue problem is not a computational technique chosen for PCA, it is what the optimization turns into.",
                "Left-multiplying that equation by uᵀ gives uᵀCu = λ, so the variance achieved by an eigenvector is its own eigenvalue. Maximizing therefore means taking the largest one, and the whole ordered list of components falls out of a single decomposition rather than d separate optimizations.",
                "The later components come from the same argument with an added constraint — maximize variance among directions orthogonal to those already chosen — which the spectral theorem satisfies automatically, because the eigenvectors of a symmetric matrix are already mutually orthogonal.",
            ],
        },
        {
            id: "variance-or-error",
            title: "Maximum variance and minimum error are one problem",
            body: [
                "Pearson defined PCA in 1901 as the line closest to a set of points; Hotelling defined it in 1933 as the direction of greatest variance. They describe the same subspace, and the reason is Pythagorean: for a centered sample, the squared distance from a point to the origin splits exactly into the squared length of its projection plus the squared length of its residual.",
                "Summing over samples, total variance = projected variance + residual variance, and the total is fixed by the data. Making the first term as large as possible is identical to making the second as small as possible — there is no trade-off between the two objectives, only two names for the same optimum.",
                "This is worth holding onto because the two views suggest different diagnostics. The variance view produces the scree plot; the error view produces reconstruction, which is the one that tells you whether a component count is adequate for a specific downstream use.",
            ],
        },
        {
            id: "covariance-or-correlation",
            title: "Covariance or correlation — the choice you have to make",
            body: [
                "Running PCA on standardized features is the same as running it on the correlation matrix, and it is a genuinely different analysis from the covariance version — different components, different explained variances, different conclusions.",
                "Standardize when features are in incomparable units (a lab panel mixing mg/dL, counts, and ratios), or when a large-variance feature is large for a technical rather than a biological reason. Keep the covariance version when features share a unit and their relative variances are meaningful — log-expression across genes is the standard example, since a gene that varies more genuinely does carry more signal.",
                "The failure is not choosing wrong; it is choosing by default and not saying which. Two papers reporting 'the first two principal components' of the same dataset can disagree entirely on this basis alone.",
            ],
        },
        {
            id: "d-greater-than-n",
            title: "When d ≫ n, most of the eigenvalues are zero",
            body: [
                "A centered n × d matrix has rank at most n − 1, whatever d is: centering removes one degree of freedom, and n points cannot span more than n − 1 dimensions after that. So a 500-cell, 20,000-gene dataset has at most 499 nonzero eigenvalues, and the other 19,501 are exactly zero.",
                "This makes the d × d covariance matrix both enormous and mostly empty, which is why no production implementation forms it. The SVD of the n × d matrix costs Θ(n²d) instead of Θ(d³), and truncated methods that compute only the top k are cheaper still.",
                "There is a statistical consequence too, separate from the computational one. When d is comparable to n, the sample eigenvalues are systematically spread wider than the population's — the top ones biased up and the bottom ones down — so the explained-variance percentages reported in this regime are optimistic. Marchenko–Pastur gives the null distribution of that spread, and it is the basis for the eigenvalue thresholds used to pick a component count in single-cell pipelines.",
            ],
        },
        {
            id: "whitening",
            title: "Whitening, and the step past PCA",
            body: [
                "Dividing each score by the square root of its eigenvalue gives data with identity covariance — uncorrelated and unit-variance in every direction. This is whitening, and it is the standard preprocessing step in front of independent component analysis.",
                "That pairing is the clearest statement of PCA's limit. PCA can only remove correlation, which is a second-order statistic; after whitening, every direction looks identical to it and it has nothing left to say. ICA then searches the whitened space for directions that are non-Gaussian, which is a fourth-order criterion, and that is what separates genuinely independent sources.",
                "In practice this is how EEG and fMRI decompositions are built: PCA first to denoise and reduce, ICA second to separate. The division of labor is exact — PCA handles what covariance can see, ICA handles what it cannot.",
            ],
        },
    ],
};
