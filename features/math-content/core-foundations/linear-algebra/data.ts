import type { MathChapter } from "../../types"

export const linearAlgebraData: MathChapter[] = [
    {
        id: "vectors-and-spaces",
        title: "Vectors and Vector Spaces",
        lectures: [
            { id: "l1", title: "Vectors as data points" },
            { id: "l2", title: "Linear combinations and span" },
            { id: "l3", title: "Norms, distance, and similarity" },
            { id: "l4", title: "Inner products and orthogonality" },
        ],
    },
    {
        id: "matrices-and-transformations",
        title: "Matrices and Linear Transformations",
        lectures: [
            { id: "l1", title: "Matrix–vector products as transformations" },
            { id: "l2", title: "Matrix multiplication and composition" },
            { id: "l3", title: "Rank, column space, and null space" },
            { id: "l4", title: "Solving systems of linear equations" },
        ],
    },
    {
        id: "eigenvalues-and-eigenvectors",
        title: "Eigenvalues and Eigenvectors",
        lectures: [
            { id: "l1", title: "The eigenvalue equation" },
            { id: "l2", title: "Diagonalization" },
            { id: "l3", title: "Symmetric matrices and the spectral theorem" },
        ],
    },
    {
        id: "svd-and-pca",
        title: "SVD and Principal Component Analysis",
        lectures: [
            { id: "l1", title: "Singular value decomposition" },
            { id: "l2", title: "PCA from first principles" },
            { id: "l3", title: "Low-rank approximation" },
            { id: "l4", title: "Application: gene-expression dimensionality reduction" },
        ],
    },
]
