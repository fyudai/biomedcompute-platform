import type { ChapterDefinition, UnitHub } from "../../types"

import { pcaFromFirstPrinciples } from "./pca-from-first-principles/data"
import { vectorsAsDataPoints } from "./vectors-as-data-points/data"

export const linearAlgebraData: ChapterDefinition[] = [
    {
        id: "vectors-and-spaces",
        title: "Vectors and Vector Spaces",
        lectures: [
            vectorsAsDataPoints,
            { id: "linear-combinations-and-span", title: "Linear combinations and span" },
            { id: "norms-distance-and-similarity", title: "Norms, distance, and similarity" },
            { id: "inner-products-and-orthogonality", title: "Inner products and orthogonality" },
        ],
    },
    {
        id: "matrices-and-transformations",
        title: "Matrices and Linear Transformations",
        lectures: [
            { id: "matrix-vector-products-as-transformations", title: "Matrix–vector products as transformations" },
            { id: "matrix-multiplication-and-composition", title: "Matrix multiplication and composition" },
            { id: "rank-column-space-and-null-space", title: "Rank, column space, and null space" },
            { id: "solving-systems-of-linear-equations", title: "Solving systems of linear equations" },
        ],
    },
    {
        id: "eigenvalues-and-eigenvectors",
        title: "Eigenvalues and Eigenvectors",
        lectures: [
            { id: "the-eigenvalue-equation", title: "The eigenvalue equation" },
            { id: "diagonalization", title: "Diagonalization" },
            { id: "symmetric-matrices-and-the-spectral-theorem", title: "Symmetric matrices and the spectral theorem" },
        ],
    },
    {
        id: "svd-and-pca",
        title: "SVD and Principal Component Analysis",
        lectures: [
            { id: "singular-value-decomposition", title: "Singular value decomposition" },
            pcaFromFirstPrinciples,
            { id: "low-rank-approximation", title: "Low-rank approximation" },
            { id: "application-gene-expression-dimensionality-reduction", title: "Application: gene-expression dimensionality reduction" },
        ],
    },
]

export const linearAlgebraHub: UnitHub = {
    overview: {
        motivation:
            "Almost every biomedical dataset arrives as a rectangle of numbers: genes by samples, electrodes by timepoints, voxels by scans. Linear algebra is the language for describing what those rectangles are and what you are allowed to do to them. It is the reason a gene-expression matrix and a stack of MRI slices can be handled by the same tools — and the reason a method that works on one usually transfers to the other.",
        objectives: [
            "Read a dataset as a matrix, and each measurement in it as a vector in a space you can reason about geometrically.",
            "Interpret a matrix–vector product as a transformation of space rather than as a table of arithmetic.",
            "Use rank, column space, and null space to say what information a measurement process keeps and what it destroys.",
            "Explain eigenvectors and singular vectors as the directions a transformation treats simply.",
            "Derive principal component analysis from the SVD, and state what it assumes about the data.",
            "Recognise when a biomedical problem is a linear one, and when treating it as linear will mislead you.",
        ],
    },

    rationale: {
        summary:
            "Linear algebra became the working language of quantitative science because linear questions are the ones we can actually answer, and a surprising number of real problems are linear enough to be worth asking that way first.",
        questions: [
            {
                question: "Why was this mathematics developed?",
                answer: "It grew out of solving systems of equations — many unknowns constrained by many measurements. That is still the shape of most experimental science: you observe a set of numbers, you believe they were produced by some smaller set of underlying quantities, and you want to recover those quantities.",
            },
            {
                question: "What scientific problem does it solve?",
                answer: "It tells you what a measurement process preserves and what it discards. A scanner, a microarray, or an electrode montage each maps some underlying biological state to numbers, and linear algebra is how you characterise that map: what it can distinguish, what it collapses, and whether it can be inverted at all.",
            },
            {
                question: "Why is a non-geometric treatment insufficient?",
                answer: "Treated as arithmetic on grids of numbers, matrix methods are a set of procedures to memorise. Treated geometrically — as transformations that stretch, rotate, project, and flatten — the same methods become predictable. You can anticipate what PCA will do to a dataset before running it, which is what makes the result interpretable rather than merely produced.",
            },
            {
                question: "Why does it matter in biomedical science?",
                answer: "Biomedical data is high-dimensional and heavily correlated: 20,000 genes that vary together in a few dozen ways, or 128 EEG channels recording a handful of underlying sources. Linear algebra is what turns that redundancy from a problem into structure you can find and use.",
            },
        ],
    },

    connections: {
        summary:
            "Nearly every algorithm in the Coding Labs is, at its core, a matrix operation chosen for what it does to the geometry of the data.",
        methods: [
            {
                name: "Principal component analysis",
                description:
                    "The SVD of a centred data matrix, read as a change of basis. The singular values say how much variance each direction carries, which is what makes 'the first two components' a defensible summary instead of an arbitrary one.",
                lab: {
                    label: "Principal Component Analysis",
                    href: "/coding-labs/machine-learning/principal-component-analysis",
                },
            },
            {
                name: "Least squares and linear regression",
                description:
                    "Fitting a model is projecting the observed data onto the column space of the design matrix. The residual is what lives in the orthogonal complement — which is why regression diagnostics are geometric statements.",
                lab: {
                    label: "Machine Learning labs",
                    href: "/coding-labs/machine-learning",
                },
            },
            {
                name: "Image transformation and reconstruction",
                description:
                    "Registration, resampling, and tomographic reconstruction are all linear operators applied to an image treated as a vector. Whether a scan can be reconstructed at all is a question about the rank of that operator.",
                lab: {
                    label: "Image Analysis labs",
                    href: "/coding-labs/image-analysis",
                },
            },
            {
                name: "Spectral methods on networks",
                description:
                    "The eigenvectors of a graph Laplacian partition a network into communities. Protein interaction maps and structural connectomes are both analysed this way.",
                lab: {
                    label: "Bioinformatics labs",
                    href: "/coding-labs/bioinformatics",
                },
            },
        ],
    },

    biomedical: {
        summary:
            "Where the geometry of high-dimensional data becomes a research result rather than a technique.",
        applications: [
            {
                area: "Single-cell transcriptomics",
                description:
                    "Thousands of cells measured across thousands of genes, reduced to a handful of components before any clustering happens. The reduction is not cosmetic — distances in the full space are dominated by noise, and PCA is what makes cell-type structure visible at all.",
            },
            {
                area: "Medical image reconstruction",
                description:
                    "CT and MRI do not measure images; they measure projections and frequency samples. Recovering the image is solving a large linear system, and how badly conditioned that system is determines how much dose or scan time you need.",
            },
            {
                area: "EEG and MEG source separation",
                description:
                    "Scalp electrodes record mixtures of underlying neural sources. Separating them is a matrix factorisation problem, and the number of sources you can recover is bounded by the rank of the mixing.",
            },
            {
                area: "Population structure in genomics",
                description:
                    "Projecting genotype matrices onto their leading components recovers ancestry structure — a result that has to be accounted for in association studies, or it produces confounded hits.",
            },
        ],
    },

    summary: {
        keyIdeas: [
            "A dataset is a matrix; a measurement is a vector; a method is a transformation applied to them.",
            "Rank is the honest count of how many independent things a dataset actually contains, regardless of how many columns it has.",
            "Eigenvectors and singular vectors are the directions a transformation acts on simply — scaling them rather than rotating them.",
            "The SVD exists for every matrix, which is why it, rather than the eigendecomposition, underlies methods that must work on real data.",
            "Projection is the geometric content of fitting: the model is what fits in the span, the residual is what does not.",
        ],
        misconceptions: [
            {
                claim: "PCA finds the biologically meaningful axes of variation.",
                correction:
                    "It finds the directions of greatest variance. Those coincide only when the dominant variation is the biology of interest — batch effects and technical noise are frequently larger, and will be picked up first.",
            },
            {
                claim: "A matrix with more rows than columns has full rank.",
                correction:
                    "Shape says nothing about rank. Correlated measurements — the norm in biology — produce matrices whose rank is far below either dimension, which is exactly what dimensionality reduction exploits.",
            },
            {
                claim: "If a linear system has no exact solution, the model has failed.",
                correction:
                    "Real measurements are noisy, so an overdetermined system almost never has an exact solution. Least squares is not a fallback; it is the correct answer to the question of which model point is nearest the data.",
            },
        ],
    },

    nextPaths: {
        codingLabs: [
            {
                label: "Principal Component Analysis",
                href: "/coding-labs/machine-learning/principal-component-analysis",
                description:
                    "Implement everything this unit derives — including the eigensolver — in plain Python.",
            },
            {
                label: "Image Analysis labs",
                href: "/coding-labs/image-analysis",
                description:
                    "Apply linear transformations to biomedical images and see what each one preserves.",
            },
        ],
        relatedUnits: [
            {
                label: "Optimization",
                href: "/math-class/core-foundations/optimization",
                description:
                    "What to do when the system you want to solve has no closed form.",
            },
            {
                label: "Statistics",
                href: "/math-class/core-foundations/statistics",
                description:
                    "Regression, resting on the projection geometry from this unit.",
            },
            {
                label: "Graph Theory",
                href: "/math-class/computational-mathematics/graph-theory",
                description:
                    "Networks as matrices, and what their eigenvectors reveal.",
            },
        ],
    },
}
