import type { ChapterDefinition } from "../../types"

export const linearAlgebraData: ChapterDefinition[] = [
    {
        id: "vectors-and-spaces",
        title: "Vectors and Vector Spaces",
        lectures: [
            { id: "vectors-as-data-points", title: "Vectors as data points" },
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
            { id: "pca-from-first-principles", title: "PCA from first principles" },
            { id: "low-rank-approximation", title: "Low-rank approximation" },
            { id: "application-gene-expression-dimensionality-reduction", title: "Application: gene-expression dimensionality reduction" },
        ],
    },
]
