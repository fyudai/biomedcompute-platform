import type { LectureDefinition } from "../../../types"
import { samples } from "@/lib/figure/samples"

// n in the derived identity below — the number of standardised features.
const FEATURES = 10

// Unit 1, Lecture 1 of the Math Class — the reference lecture for the section
// contract in docs/roadmap/mathClassDevelopment.md.
export const vectorsAsDataPoints: LectureDefinition = {
    id: "vectors-as-data-points",
    title: "Vectors as data points",
    status: "available",
    summary:
        "Every measured sample — a patient, a cell, a scan — becomes a point in a space with one axis per measurement. Almost everything that follows is a consequence of taking that idea literally.",

    foundations: {
        summary:
            "A vector is an ordered list of numbers. What makes it useful is not the list but the space it lives in: fix an order for your measurements, and every sample becomes a point you can measure distances between.",
        definitions: [
            {
                term: "Vector",
                formula: "\\mathbf{x} = (x_1, x_2, \\dots, x_n) \\in \\mathbb{R}^{n}",
                description:
                    "An ordered list of n real numbers. For a single cell in an RNA-seq experiment, n is the number of genes measured and each entry is that gene's expression level.",
            },
            {
                term: "Feature space",
                formula: "\\mathbb{R}^{n}",
                description:
                    "The space every sample lives in, with one axis per measurement. Two samples are the same point exactly when every one of their measurements agrees.",
            },
            {
                term: "Euclidean norm",
                formula: "\\|\\mathbf{x}\\|_2 = \\sqrt{\\sum_{i=1}^{n} x_i^{2}}",
                description:
                    "The length of a vector — its distance from the origin. For a centred dataset, where the origin is the average sample, this measures how unusual a sample is.",
            },
            {
                term: "Distance between samples",
                formula: "d(\\mathbf{a}, \\mathbf{b}) = \\|\\mathbf{a} - \\mathbf{b}\\|_2",
                description:
                    "The length of the difference vector. This single quantity is what clustering, nearest-neighbour classification, and most of dimensionality reduction are built on.",
            },
        ],
        notation: [
            { symbol: "\\mathbf{x}", meaning: "A vector — one sample, in bold." },
            { symbol: "x_i", meaning: "Its i-th entry — one measurement of that sample." },
            { symbol: "n", meaning: "The number of measurements, and so the dimension of the space." },
            { symbol: "\\mathbb{R}^{n}", meaning: "The space of all possible samples with n real-valued measurements." },
        ],
        assumptions: [
            "The measurements are ordered the same way for every sample. The order itself is arbitrary; that it is fixed is not.",
            "Every entry is a real number. Categorical measurements — genotype, tissue type — need encoding before they can be a coordinate.",
            "The entries are comparable in scale, or have been made so. Nothing in the definition of distance enforces this, and that is the source of most of the trouble.",
        ],
    },

    intuition: {
        summary:
            "The move is to stop reading a row of a spreadsheet as a record and start reading it as a location. Once samples are locations, questions about similarity become questions about geometry — and geometry has tools.",
        questions: [
            {
                question: "What does it actually mean to call a patient a vector?",
                answer: "It means committing to the idea that everything you know about them is captured by an ordered list of numbers, and that two patients with identical numbers are indistinguishable to whatever comes next. That is a strong assumption and often a lossy one — but it is what makes it possible to ask which other patient is most similar to this one and get a computable answer.",
            },
            {
                question: "If the order of the measurements is arbitrary, why does it matter?",
                answer: "It does not matter which order you pick, but it matters enormously that every sample uses the same one. Permuting the axes rotates and reflects the whole space without changing any distance between samples. Permuting them for one sample and not another silently compares gene 4 with gene 91.",
            },
            {
                question: "Why is distance the quantity everything is built on?",
                answer: "Because almost every question about a dataset is a question about similarity, and distance is the version of similarity you can compute. Clustering asks which points are close; classification asks which labelled points a new one is near; dimensionality reduction asks for a lower-dimensional picture that preserves closeness.",
            },
            {
                question: "What goes wrong when features have different units?",
                answer: "The norm sums squared entries with no regard for what they measure, so a feature recorded in thousands contributes vastly more than one recorded in fractions. A dataset with gene counts and a pH value will produce distances that are, in effect, about the counts alone. Standardising each feature first is the usual fix, and it is a modelling decision rather than a formality.",
            },
        ],
        edgeCases: [
            {
                scenario: "n is very large — tens of thousands of genes",
                behaviour:
                    "Distances between all pairs of points start to look alike, because each one sums many small independent contributions. This is the concentration of distances, and it is why high-dimensional data is usually reduced before anything is clustered.",
            },
            {
                scenario: "One feature has far more variance than the rest",
                behaviour:
                    "It dominates every distance, and the geometry collapses onto that one axis. The other measurements are still present and have almost no effect on the answer.",
            },
            {
                scenario: "Two samples differ in one measurement only",
                behaviour:
                    "Their distance is exactly the size of that one difference. Distance is blind to how many measurements agree — a useful sanity check when a clustering result looks surprising.",
            },
        ],
    },

    visual: {
        summary:
            "The picture to hold is a handful of points scattered in a plane, each labelled with a sample name, and axes labelled with measurements rather than with x and y.",
        figures: [
            {
                kind: "scatter",
                caption:
                    "Six patients in a two-gene feature space. Each point is a whole sample; each axis is one measurement.",
                description:
                    "A scatter plot with expression of gene A on the horizontal axis and gene B on the vertical axis. Six points are scattered across the plane. Two of them, labelled Patient A at roughly (2.1, 3.4) and Patient B at roughly (5.2, 1.8), are joined by a straight line labelled with their distance of 3.5 units.",
                xLabel: "Gene A expression",
                yLabel: "Gene B expression",
                groups: [
                    {
                        label: "Patients",
                        points: [
                            { x: 2.1, y: 3.4, label: "Patient A" },
                            { x: 5.2, y: 1.8, label: "Patient B" },
                            { x: 2.6, y: 3.9 },
                            { x: 5.9, y: 2.1 },
                            { x: 3.8, y: 5.6 },
                            { x: 1.4, y: 2.2 },
                        ],
                    },
                ],
                segments: [
                    {
                        from: { x: 2.1, y: 3.4 },
                        to: { x: 5.2, y: 1.8 },
                        label: "d = 3.5",
                        dashed: true,
                    },
                ],
            },
            {
                kind: "plot",
                caption:
                    "After standardising, distance is a strictly decreasing function of correlation — the identity derived below, for ten features.",
                description:
                    "A curve showing the distance between two standardised samples against their Pearson correlation, for ten features. It starts at about 6.3 when the correlation is minus one, falls through about 4.5 at zero correlation, and reaches zero when the correlation is one. The curve is steepest near a correlation of one.",
                xLabel: "Correlation r between two standardised samples",
                yLabel: "Distance between them",
                series: [
                    {
                        label: "√(2n(1 − r))",
                        points: samples(
                            (r) => Math.sqrt(2 * FEATURES * (1 - r)),
                            { from: -1, to: 1, n: 120 },
                        ),
                    },
                ],
            },
        ],
        readingGuide: [
            "Each point is a whole sample, not a measurement. The number of points is the number of patients or cells; the number of axes is the number of things measured about each one.",
            "The straight line between two points is their distance, and its length is the only thing about the pair that most methods will use.",
            "Rescaling one axis stretches the picture along that direction, and changes which pairs of points look closest. This is the same operation as changing the units of one measurement.",
            "Centring the data moves the origin to the average sample. Lengths from the origin then read as 'how unusual', which is what makes centring the first step of principal component analysis.",
        ],
    },

    derivation: {
        summary:
            "Standardise every feature and Euclidean distance stops being a rival to correlation and becomes a restatement of it. This is worth deriving once, because it explains why the choice between the two matters less than it appears to.",
        steps: [
            {
                formula: "\\|\\mathbf{z}_a - \\mathbf{z}_b\\|^{2} = \\sum_{i=1}^{n} (z_{ai} - z_{bi})^{2}",
                justification:
                    "The definition of the squared Euclidean distance, written out entry by entry.",
            },
            {
                formula: "= \\sum_{i=1}^{n} z_{ai}^{2} - 2\\sum_{i=1}^{n} z_{ai} z_{bi} + \\sum_{i=1}^{n} z_{bi}^{2}",
                justification: "Expanding the square inside the sum.",
            },
            {
                formula: "\\sum_{i=1}^{n} z_{ai}^{2} = \\sum_{i=1}^{n} z_{bi}^{2} = n",
                justification:
                    "Each vector was standardised to mean 0 and variance 1, so the mean of its squared entries is 1 and their sum is n.",
            },
            {
                formula: "\\sum_{i=1}^{n} z_{ai} z_{bi} = n\\, r_{ab}",
                justification:
                    "For standardised vectors, the Pearson correlation is the average product of the entries — so the sum is n times the correlation.",
            },
            {
                formula: "\\|\\mathbf{z}_a - \\mathbf{z}_b\\|^{2} = 2n\\left(1 - r_{ab}\\right)",
                justification:
                    "Substituting the last two results. Distance is now a strictly decreasing function of correlation: ranking pairs by one ranks them identically by the other.",
            },
        ],
        identities: [
            {
                name: "Standardisation (z-score)",
                formula: "z_i = \\frac{x_i - \\mu}{\\sigma}",
            },
            {
                name: "Pearson correlation of standardised vectors",
                formula: "r_{ab} = \\frac{1}{n}\\sum_{i=1}^{n} z_{ai} z_{bi}",
            },
        ],
    },

    keyIdeas: {
        takeaways: [
            "A sample is a point; the measurements are the axes; the dataset is a cloud of points in a space with one dimension per measurement.",
            "The order of the measurements is arbitrary but must be identical across samples — that consistency is what makes the space meaningful.",
            "Distance is the computable form of similarity, and nearly every downstream method consumes it rather than the raw values.",
            "Distance has no notion of units, so scale differences between features become silent weightings of the result.",
            "After standardisation, Euclidean distance and Pearson correlation carry the same ranking information about a pair of samples.",
        ],
        equations: [
            {
                formula: "d(\\mathbf{a}, \\mathbf{b}) = \\sqrt{\\sum_{i=1}^{n} (a_i - b_i)^{2}}",
                meaning:
                    "The distance between two samples — the quantity clustering and nearest-neighbour methods actually operate on.",
            },
            {
                formula: "\\|\\mathbf{z}_a - \\mathbf{z}_b\\|^{2} = 2n\\left(1 - r_{ab}\\right)",
                meaning:
                    "On standardised data, distance and correlation are two readings of one relationship.",
            },
        ],
    },

    exercises: [
        {
            id: "units",
            kind: "conceptual",
            prompt:
                "A dataset records, for each patient, the expression of three genes (values in the hundreds) and their body temperature in degrees Celsius. Without standardising, what will the nearest-neighbour structure of this dataset be determined by, and why?",
            hint: "Write out the squared distance and compare the size of each term's contribution.",
            answer:
                "Almost entirely by the gene expression values. Differences in the hundreds contribute squared terms in the tens of thousands, while temperature differences of a degree or two contribute single digits. Temperature is present in the arithmetic and absent from the answer.",
        },
        {
            id: "permutation",
            kind: "thought",
            prompt:
                "You permute the order of the genes — the same permutation applied to every sample. Which of the following change: the coordinates of each point, the distance between any two points, the result of a clustering run on the data?",
            hint: "A permutation of the axes is a rigid motion of the space.",
            answer:
                "Only the coordinates change. Every pairwise distance is preserved, because the same set of squared differences is being summed in a different order, so any method that consumes only distances — clustering included — returns the same answer.",
        },
        {
            id: "one-feature",
            kind: "derivation",
            prompt:
                "Two samples agree exactly on 9,999 of 10,000 genes and differ by 4 units on the last one. Compute their Euclidean distance, and comment on what this says about how distance summarises agreement.",
            hint: "Every term but one is zero.",
            answer:
                "The distance is exactly 4. Distance carries no information about how many measurements agreed — the 9,999 matches contribute nothing. Two pairs of samples can be equidistant while being similar in completely different ways.",
        },
        {
            id: "correlation-limit",
            kind: "parameter",
            prompt:
                "Using the result derived above, what is the distance between two standardised samples that are perfectly correlated, and what is it for two that are perfectly anticorrelated? What does the anticorrelated case mean biologically?",
            hint: "Substitute r = 1 and r = −1 into the derived expression.",
            answer:
                "Perfectly correlated gives 0, and perfectly anticorrelated gives the maximum, sqrt(4n) = 2·sqrt(n). Biologically the anticorrelated case is two samples whose expression profiles are mirror images — every gene high in one is low in the other — which distance treats as maximally dissimilar even though the relationship between them is perfectly deterministic.",
        },
    ],
}
