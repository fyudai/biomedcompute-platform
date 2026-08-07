import type { LectureDefinition } from "../../../types"
import { samples } from "@/lib/figure/samples"

/* Both figures below describe the same fourteen samples, so the cloud is the
   single source and everything drawn over it is derived — the same rule the
   registry follows for `href` and lecture numbering. Hand-copying the axis
   endpoints would let the drawn components drift away from the drawn points
   the first time anyone nudges a coordinate. */

const CLOUD: [number, number][] = [
    [4.0, 2.7], [6.7, 3.9], [5.7, 3.1], [6.3, 5.5], [6.9, 5.4],
    [5.6, 4.6], [4.0, 3.8], [3.6, 3.1], [5.8, 5.1], [3.7, 5.1],
    [5.3, 4.2], [5.4, 4.3], [4.7, 3.9], [7.5, 6.3],
]

const N = CLOUD.length
const MEAN_X = CLOUD.reduce((sum, [x]) => sum + x, 0) / N
const MEAN_Y = CLOUD.reduce((sum, [, y]) => sum + y, 0) / N

/** The sample covariance of the cloud, with Bessel's (n − 1). */
const SXX = CLOUD.reduce((s, [x]) => s + (x - MEAN_X) ** 2, 0) / (N - 1)
const SYY = CLOUD.reduce((s, [, y]) => s + (y - MEAN_Y) ** 2, 0) / (N - 1)
const SXY = CLOUD.reduce((s, [x, y]) => s + (x - MEAN_X) * (y - MEAN_Y), 0) / (N - 1)

/** Variance of the data projected onto the unit vector at angle θ (degrees). */
function projectedVariance(degrees: number): number {
    const t = (degrees * Math.PI) / 180
    const c = Math.cos(t)
    const s = Math.sin(t)
    return c * c * SXX + 2 * c * s * SXY + s * s * SYY
}

// Eigenvalues of a symmetric 2 × 2, in closed form — no solver needed here.
const TRACE = SXX + SYY
const GAP = Math.sqrt((SXX - SYY) ** 2 + 4 * SXY ** 2)
const LAMBDA_1 = (TRACE + GAP) / 2
const LAMBDA_2 = (TRACE - GAP) / 2

/** The unit eigenvector for `lambda`, with its sign pinned to point right. */
function component(lambda: number): [number, number] {
    const [vx, vy] = [SXY, lambda - SXX]
    const length = Math.hypot(vx, vy)
    const sign = vx < 0 ? -1 : 1
    return [(sign * vx) / length, (sign * vy) / length]
}

/** A principal axis drawn as a segment ±1.8 standard deviations from the mean. */
function axis(lambda: number) {
    const [ux, uy] = component(lambda)
    const half = 1.8 * Math.sqrt(lambda)
    return {
        from: { x: MEAN_X - half * ux, y: MEAN_Y - half * uy },
        to: { x: MEAN_X + half * ux, y: MEAN_Y + half * uy },
    }
}

const SHARE_1 = LAMBDA_1 / (LAMBDA_1 + LAMBDA_2)

// Unit 1, Chapter 4, Lecture 2 — the mathematical half of the Coding Lab
// "Principal Component Analysis" (/coding-labs/machine-learning/principal-
// component-analysis), which implements everything derived here in Python.
export const pcaFromFirstPrinciples: LectureDefinition = {
    id: "pca-from-first-principles",
    title: "PCA from first principles",
    status: "available",
    summary:
        "Ask for the direction in which a dataset varies most, write that down as a constrained maximisation, and the eigenvalue equation appears on its own. PCA is that question and its answer.",

    foundations: {
        summary:
            "Principal component analysis is usually introduced as a recipe — centre, take the covariance, take its eigenvectors. It is worth seeing instead as the answer to a question that has nothing to do with eigenvectors until the last line of the derivation: among all directions you could look at this cloud from, which one shows the most spread?",
        definitions: [
            {
                term: "Centred data matrix",
                formula:
                    "\\tilde{X} = X - \\mathbf{1}\\boldsymbol{\\mu}^{\\mathsf{T}}, \\qquad \\boldsymbol{\\mu} = \\frac{1}{n}\\sum_{i=1}^{n} \\mathbf{x}_i",
                description:
                    "The dataset with the average sample subtracted from every row. Centring is not tidying-up: variance is defined about the mean, so a cloud that has not been centred is being measured about the origin instead, and the answer will point at the mean.",
            },
            {
                term: "Sample covariance matrix",
                formula:
                    "C = \\frac{1}{n-1}\\tilde{X}^{\\mathsf{T}}\\tilde{X} \\in \\mathbb{R}^{d \\times d}",
                description:
                    "Entry C_{ij} is the covariance of features i and j. It is symmetric by construction, and that single fact is what guarantees everything that follows — real eigenvalues, orthogonal eigenvectors, a full basis.",
            },
            {
                term: "Projected variance",
                formula:
                    "\\operatorname{Var}(\\tilde{X}\\mathbf{u}) = \\mathbf{u}^{\\mathsf{T}} C \\mathbf{u}, \\qquad \\|\\mathbf{u}\\| = 1",
                description:
                    "How spread out the samples look when viewed along the direction u. This is the quantity PCA maximises, and the constraint matters — without it you could inflate the variance without bound by lengthening u.",
            },
            {
                term: "Rayleigh quotient",
                formula:
                    "R(\\mathbf{u}) = \\frac{\\mathbf{u}^{\\mathsf{T}} C \\mathbf{u}}{\\mathbf{u}^{\\mathsf{T}} \\mathbf{u}}",
                description:
                    "The same objective written so the constraint is built in. Its stationary points are the eigenvectors of C and its stationary values are the eigenvalues — which is the content of the derivation below.",
            },
            {
                term: "Principal components",
                formula:
                    "C\\mathbf{u}_j = \\lambda_j \\mathbf{u}_j, \\qquad \\lambda_1 \\geq \\lambda_2 \\geq \\dots \\geq \\lambda_d \\geq 0",
                description:
                    "The eigenvectors of the covariance matrix, ordered by eigenvalue. The j-th component is a direction in feature space, and λ_j is exactly the variance the data has along it.",
            },
            {
                term: "Explained variance",
                formula:
                    "\\frac{\\lambda_j}{\\sum_{i=1}^{d} \\lambda_i}, \\qquad \\sum_{i=1}^{d} \\lambda_i = \\operatorname{tr}(C)",
                description:
                    "The share of the total variance a component carries. The eigenvalues sum to the trace, so rotating to the component basis moves variance between axes without creating or destroying any.",
            },
        ],
        notation: [
            { symbol: "\\mathbf{x}_i", meaning: "The i-th sample — one row of the data, a point in feature space." },
            { symbol: "\\boldsymbol{\\mu}", meaning: "The mean sample; the centre of the cloud." },
            { symbol: "C", meaning: "The d × d sample covariance matrix." },
            { symbol: "\\mathbf{u}_j", meaning: "The j-th principal component — a unit vector, a direction, not a point." },
            { symbol: "\\lambda_j", meaning: "The variance of the data along u_j." },
            { symbol: "\\mathbf{z}_i = \\tilde{X}\\mathbf{u}", meaning: "A sample's score — its coordinate along a component." },
        ],
        assumptions: [
            "The data has been centred. Every statement below is false without it.",
            "Variance is a reasonable stand-in for how interesting a direction is. This is the assumption PCA is built on and the one most often violated in practice.",
            "The features are on comparable scales, or have been standardised deliberately. Variance is not scale-invariant, so a change of units is a change of answer.",
            "n ≥ 2, so the (n − 1) denominator is defined.",
        ],
    },

    intuition: {
        summary:
            "Hold the picture of a flat elliptical cloud of points. PCA is asking where the long axis of that ellipse lies — and once it is found, everything else about the method follows from the fact that the short axis has to be perpendicular to it.",
        questions: [
            {
                question: "What is PCA actually looking for?",
                answer: "A direction. Not a subset of the measurements and not a new measurement — a direction in the space the samples already live in, described by a weight on each original feature. The first component is the direction along which the samples are most spread out, which is the same as saying it is the direction that best separates them from each other.",
            },
            {
                question: "Why is variance the thing being maximised?",
                answer: "Because it is the one property of a direction that can be computed without knowing what you are looking for. PCA is unsupervised, so it has no labels to make a direction useful; variance is the available proxy, resting on the assumption that a direction along which nothing varies cannot be carrying information. That assumption is reasonable and it is not always true — a small-variance direction can carry the entire signal of interest.",
            },
            {
                question: "Why does an eigenvalue problem appear at all? Nothing in the question mentioned eigenvectors.",
                answer: "It appears because of the constraint. Maximising u·Cu with u free is unbounded, so the length has to be fixed, and the standard method for a constrained maximum is a Lagrange multiplier. Setting that gradient to zero rearranges into Cu = λu — the eigenvalue equation is not a technique chosen for PCA, it is what the optimisation problem literally becomes.",
            },
            {
                question: "Why are the components perpendicular to each other?",
                answer: "It is not imposed, it is inherited. C is symmetric, and the spectral theorem says a symmetric matrix has an orthogonal basis of eigenvectors. So the moment the derivation lands on 'the answer is an eigenvector of C', orthogonality of the whole set comes free — which is what makes the scores uncorrelated and the components a genuine change of basis rather than an arbitrary collection of directions.",
            },
            {
                question: "Why is the variance along a component equal to its eigenvalue?",
                answer: "Multiply Cu = λu on the left by uᵀ. The left side is uᵀCu, which is the projected variance; the right side is λuᵀu, which is λ because u is a unit vector. So the two are the same number, and choosing the direction of greatest variance is the same as choosing the largest eigenvalue — the ordering does all the work.",
            },
            {
                question: "What is left after the first component is chosen?",
                answer: "The same question, asked again in the subspace perpendicular to it. That is what makes the components a sequence rather than a set: each one is the best remaining direction given the ones already taken. The spectral theorem is what guarantees this greedy procedure and the single eigendecomposition give the same answer.",
            },
        ],
        edgeCases: [
            {
                scenario: "Two eigenvalues are equal",
                behaviour:
                    "The components are no longer determined. Any orthonormal pair spanning that plane maximises the objective equally well, so a solver returns an arbitrary rotation within it. The plane is meaningful; the individual axes inside it are not, and reading loadings off either one is reading noise.",
            },
            {
                scenario: "The cloud is perfectly isotropic — a round ball",
                behaviour:
                    "Every eigenvalue is equal and every direction is a principal component. PCA returns an orthonormal basis with no more claim to significance than any other. This is the degenerate limit of the case above, and it is the correct answer: there is no preferred direction to find.",
            },
            {
                scenario: "An eigenvalue is exactly zero",
                behaviour:
                    "The data does not vary along that direction at all, which means the features satisfy an exact linear relationship. The cloud lies inside a lower-dimensional flat, and its true dimension is the number of non-zero eigenvalues.",
            },
            {
                scenario: "There are more features than samples, d > n",
                behaviour:
                    "At least d − n + 1 eigenvalues are exactly zero, because n points span at most n − 1 dimensions once they are centred. A dataset of 500 cells across 20,000 genes has at most 499 non-trivial components no matter how the analysis is run.",
            },
            {
                scenario: "One feature is rescaled — a change of units",
                behaviour:
                    "The components move, sometimes drastically, and the first one swings towards the feature whose units grew. Nothing about the data changed, only its description. This is why standardising is a decision that has to be made and stated rather than defaulted into.",
            },
        ],
    },

    visual: {
        summary:
            "Two ways of seeing the same fourteen samples. The first shows the answer — the axes PCA returns, drawn over the cloud they describe. The second shows the question it answers, by sweeping a direction through every angle and plotting the variance found there.",
        figures: [
            {
                kind: "scatter",
                caption:
                    "Fourteen samples in a two-gene feature space, with both principal axes drawn from the mean. Each axis is scaled to the spread along it.",
                description:
                    "A scatter plot of fourteen points forming an elongated cloud that runs diagonally from lower left to upper right, with gene A expression on the horizontal axis and gene B expression on the vertical. Two straight lines cross at the centre of the cloud. The longer line runs along the cloud's long direction at about thirty-seven degrees above horizontal and is labelled as the first component carrying eighty-two percent of the variance. The shorter line is perpendicular to it and is labelled as the second component carrying eighteen percent.",
                xLabel: "Gene A expression",
                yLabel: "Gene B expression",
                groups: [
                    {
                        label: "Samples",
                        points: CLOUD.map(([x, y]) => ({ x, y })),
                    },
                ],
                segments: [
                    {
                        ...axis(LAMBDA_1),
                        label: `PC1 · ${(SHARE_1 * 100).toFixed(0)}%`,
                    },
                    {
                        ...axis(LAMBDA_2),
                        label: `PC2 · ${((1 - SHARE_1) * 100).toFixed(0)}%`,
                        dashed: true,
                    },
                ],
            },
            {
                kind: "plot",
                caption:
                    "The objective itself: variance of the same cloud projected onto a direction, as that direction sweeps through half a turn. PCA reports where this curve peaks.",
                description:
                    "A smooth curve showing projected variance against the angle of the projection direction, from zero to one hundred and eighty degrees. It rises from about one point five at zero degrees to a maximum of about two point one five at thirty-seven degrees, falls to a minimum of about zero point four seven at one hundred and twenty-seven degrees, and rises again towards its starting value at one hundred and eighty degrees. The peak and the trough are exactly ninety degrees apart.",
                xLabel: "Angle of the projection direction (degrees)",
                yLabel: "Variance of the projected samples",
                series: [
                    {
                        label: "uᵀCu",
                        points: samples(projectedVariance, { from: 0, to: 180, n: 181 }),
                    },
                ],
            },
        ],
        readingGuide: [
            "In the first figure the axes cross at the mean sample, not at the origin. That is the centring step made visible — PCA describes the cloud's shape, and the shape is about its own centre.",
            "The long axis is not the line of best fit in the regression sense. Regression minimises vertical distance to a line because one variable is a response; PCA minimises perpendicular distance because neither variable is privileged. On this cloud the two lines differ noticeably.",
            "The two axis lengths are drawn proportional to the square root of the eigenvalues, so the picture is the ellipse that the covariance matrix describes. Variance is a squared quantity; its square root is what has the same units as the axes.",
            "In the second figure, read the peak height and the trough height, then add them: the total is the sum of the two eigenvalues, and it equals the total variance of the two original features. Rotating the direction moves variance between the axes without changing the total.",
            "The peak and the trough are ninety degrees apart, and they are the only stationary points. That separation is the orthogonality of the components, visible before any linear algebra is invoked — it comes out of the geometry, not out of a theorem being applied.",
            "The curve is smooth and has no other local maxima. This is why PCA has no initialisation and no local-minimum problem: the objective on the circle is a single sinusoid about its mean, whatever the data.",
        ],
    },

    derivation: {
        summary:
            "Four lines take the question 'which direction has the most variance' to the eigenvalue equation. Nothing about eigenvectors is assumed on the way in — the entire content of PCA is that this optimisation has that answer.",
        steps: [
            {
                formula:
                    "\\max_{\\mathbf{u}} \\; \\mathbf{u}^{\\mathsf{T}} C \\mathbf{u} \\quad \\text{subject to} \\quad \\mathbf{u}^{\\mathsf{T}}\\mathbf{u} = 1",
                justification:
                    "The question, written down. Maximise the projected variance over directions, with the length fixed — without the constraint the objective is unbounded, since scaling u by 2 quadruples it while describing the same direction.",
            },
            {
                formula:
                    "\\mathcal{L}(\\mathbf{u}, \\lambda) = \\mathbf{u}^{\\mathsf{T}} C \\mathbf{u} - \\lambda\\left(\\mathbf{u}^{\\mathsf{T}}\\mathbf{u} - 1\\right)",
                justification:
                    "The Lagrangian. λ enters as a bookkeeping device for the constraint and has, at this point, no interpretation at all.",
            },
            {
                formula:
                    "\\nabla_{\\mathbf{u}}\\mathcal{L} = 2C\\mathbf{u} - 2\\lambda\\mathbf{u} = \\mathbf{0}",
                justification:
                    "Differentiating with respect to u. The gradient of a quadratic form uᵀCu is 2Cu precisely because C is symmetric — the one place that symmetry is used, and it is load-bearing.",
            },
            {
                formula: "C\\mathbf{u} = \\lambda\\mathbf{u}",
                justification:
                    "Rearranged. The stationary directions of projected variance are exactly the eigenvectors of the covariance matrix. This is the whole of PCA; everything after it is interpretation.",
            },
            {
                formula:
                    "\\mathbf{u}^{\\mathsf{T}} C \\mathbf{u} = \\lambda \\mathbf{u}^{\\mathsf{T}}\\mathbf{u} = \\lambda",
                justification:
                    "Left-multiplying by uᵀ and using the constraint. The multiplier introduced as bookkeeping turns out to be the value of the objective — the variance achieved along that eigenvector.",
            },
            {
                formula:
                    "\\mathbf{u}_1 = \\arg\\max_{\\|\\mathbf{u}\\|=1} \\mathbf{u}^{\\mathsf{T}} C \\mathbf{u} \\;\\Longleftrightarrow\\; \\lambda_1 = \\lambda_{\\max}",
                justification:
                    "Since every stationary value is an eigenvalue, the maximum is the largest one and the maximiser is its eigenvector. Later components repeat the argument on the orthogonal complement, which the spectral theorem satisfies automatically.",
            },
        ],
        identities: [
            {
                name: "Total variance is preserved (trace)",
                formula:
                    "\\sum_{j=1}^{d} \\lambda_j = \\operatorname{tr}(C) = \\sum_{i=1}^{d} \\operatorname{Var}(x_i)",
            },
            {
                name: "Spectral theorem for a symmetric matrix",
                formula: "C = U\\Lambda U^{\\mathsf{T}}, \\qquad U^{\\mathsf{T}}U = I",
            },
            {
                name: "Variance splits into projection and residual",
                formula:
                    "\\|\\tilde{\\mathbf{x}}\\|^{2} = \\|P_k\\tilde{\\mathbf{x}}\\|^{2} + \\|\\tilde{\\mathbf{x}} - P_k\\tilde{\\mathbf{x}}\\|^{2}",
            },
            {
                name: "Truncation error (Eckart–Young)",
                formula:
                    "\\frac{1}{n-1}\\sum_{i=1}^{n}\\left\\|\\tilde{\\mathbf{x}}_i - P_k\\tilde{\\mathbf{x}}_i\\right\\|^{2} = \\sum_{j>k} \\lambda_j",
            },
        ],
    },

    keyIdeas: {
        takeaways: [
            "PCA is one question — which unit direction maximises projected variance — and the eigenvalue equation is its answer, not its method.",
            "The Lagrange multiplier introduced to handle the unit-length constraint turns out to be the variance itself, which is why ordering by eigenvalue orders by usefulness.",
            "Orthogonality of the components is inherited from the symmetry of the covariance matrix, not imposed as a design choice.",
            "Maximising retained variance and minimising squared reconstruction error are the same problem, because the total is fixed and splits between the two by Pythagoras.",
            "Equal eigenvalues mean the components are undetermined: the subspace they span is meaningful, the individual axes inside it are not.",
            "Variance is a proxy for interest. PCA is exactly as good as that assumption, and a direction of small variance may still be the one that matters.",
        ],
        equations: [
            {
                formula:
                    "\\max_{\\|\\mathbf{u}\\|=1} \\mathbf{u}^{\\mathsf{T}} C \\mathbf{u} \\;\\Longrightarrow\\; C\\mathbf{u} = \\lambda\\mathbf{u}",
                meaning:
                    "The whole derivation in one line: a constrained maximisation of variance becomes an eigenvalue problem.",
            },
            {
                formula: "\\operatorname{Var}(\\tilde{X}\\mathbf{u}_j) = \\lambda_j",
                meaning:
                    "The eigenvalue is not a proxy for the variance along a component — it is that variance, in the data's squared units.",
            },
            {
                formula:
                    "\\sum_{j=1}^{d} \\lambda_j = \\operatorname{tr}(C)",
                meaning:
                    "A rotation redistributes variance among the axes and never changes the total, which is what makes explained-variance shares add to one.",
            },
        ],
    },

    exercises: [
        {
            id: "why-constrained",
            kind: "conceptual",
            prompt:
                "Suppose you dropped the constraint ‖u‖ = 1 and simply maximised uᵀCu over all vectors u. What is the answer, and what does that tell you about the role the constraint plays in the derivation?",
            hint: "Consider what happens to uᵀCu when you replace u by 2u, and then by 10u.",
            answer:
                "The supremum is infinite: scaling u by a factor c scales the objective by c², so no maximiser exists unless C is the zero matrix. The constraint is not a technical nuisance — it is what makes the problem about a direction rather than a vector. Everything PCA computes is a statement about directions, and the length of a component carries no information, which is also why the components are reported as unit vectors.",
        },
        {
            id: "multiplier-meaning",
            kind: "derivation",
            prompt:
                "The Lagrange multiplier λ is introduced with no interpretation. Show in two lines that at any stationary point it equals the projected variance, and explain why that makes the ordering of the eigenvalues the ordering of the components.",
            hint: "Left-multiply the stationarity condition Cu = λu by uᵀ and use the constraint.",
            answer:
                "From Cu = λu, left-multiplying by uᵀ gives uᵀCu = λuᵀu, and the constraint uᵀu = 1 leaves uᵀCu = λ. The objective's value at a stationary point is therefore the multiplier there. Since every stationary value is an eigenvalue, comparing candidate directions reduces to comparing eigenvalues, and sorting them descending sorts the components by the variance they capture.",
        },
        {
            id: "second-component",
            kind: "derivation",
            prompt:
                "Set up the optimisation for the second component: maximise uᵀCu subject to ‖u‖ = 1 and u ⟂ u₁. Write the Lagrangian with two multipliers and show that the added constraint forces the second multiplier to zero, so the stationarity condition is again Cu = λu.",
            hint: "Left-multiply the gradient condition by u₁ᵀ and use both Cu₁ = λ₁u₁ and the symmetry of C.",
            answer:
                "With L = uᵀCu − λ(uᵀu − 1) − 2νuᵀu₁, the gradient gives 2Cu − 2λu − 2νu₁ = 0. Left-multiplying by u₁ᵀ gives u₁ᵀCu − λu₁ᵀu − νu₁ᵀu₁ = 0. The second term vanishes by orthogonality, and u₁ᵀCu = (Cu₁)ᵀu = λ₁u₁ᵀu = 0 by symmetry and orthogonality, so ν = 0. The condition collapses back to Cu = λu, and the maximum over the remaining directions is the second-largest eigenvalue. The same argument repeated gives the whole ordered sequence.",
        },
        {
            id: "sweep-shape",
            kind: "visual",
            prompt:
                "In the second figure the projected variance has exactly one maximum and one minimum over half a turn, and they are ninety degrees apart. Expand uᵀCu for u = (cos θ, sin θ) using the double-angle identities, and explain from the resulting expression why that shape is forced for every two-dimensional dataset.",
            hint: "Use cos²θ = (1 + cos 2θ)/2, sin²θ = (1 − cos 2θ)/2, and 2 sin θ cos θ = sin 2θ.",
            answer:
                "Expanding gives v(θ) = ½(s_xx + s_yy) + ½(s_xx − s_yy)cos 2θ + s_xy sin 2θ, which is a constant plus a single sinusoid in 2θ. A sinusoid of period 180° has exactly one maximum and one minimum per turn of θ over 180°, separated by 90°. The constant term is half the trace, so the peak and trough average to it — which is the statement that the two eigenvalues sum to the total variance. None of this depends on the data, only on the objective being a quadratic form.",
        },
        {
            id: "equal-eigenvalues",
            kind: "parameter",
            prompt:
                "A dataset returns λ₁ = λ₂ to within numerical precision. Using the expansion from the previous exercise, work out what that says about s_xx, s_yy, and s_xy, and state what a solver's reported components mean in that case.",
            hint: "Equal eigenvalues make the gap √((s_xx − s_yy)² + 4s_xy²) vanish.",
            answer:
                "The gap vanishes only when s_xx = s_yy and s_xy = 0, so the covariance matrix is a multiple of the identity and the sinusoid in v(θ) has zero amplitude — the projected variance is the same in every direction. The solver's output is then an arbitrary orthonormal basis determined by round-off, and any interpretation of the individual loadings is an interpretation of the solver rather than of the data.",
        },
        {
            id: "variance-not-signal",
            kind: "thought",
            prompt:
                "Construct a two-dimensional dataset containing two clearly separated groups, in which PC1 carries most of the variance and is useless for telling the groups apart. What does this say about the assumption stated in the foundations?",
            hint: "Make the spread within each group along one axis much larger than the distance between the groups along the other.",
            answer:
                "Take two groups whose centres differ by 1 along the vertical axis, with each group spread by a standard deviation of 10 along the horizontal. PC1 is essentially horizontal and carries almost all the variance, while the group separation lives entirely in PC2. Reducing to one component destroys the only structure of interest. The assumption that variance stands in for interest is precisely what fails here — PCA is unsupervised and has no way to know the labels exist, which is the argument for a supervised method such as linear discriminant analysis when they do.",
        },
    ],
}
