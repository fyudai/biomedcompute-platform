import type { MathChapter } from "../../types"

export const manifoldLearningData: MathChapter[] = [
    {
        id: "the-manifold-hypothesis",
        title: "The Manifold Hypothesis",
        lectures: [
            { id: "l1", title: "High-dimensional data" },
            { id: "l2", title: "Intrinsic dimension" },
            { id: "l3", title: "The curse of dimensionality" },
        ],
    },
    {
        id: "linear-and-kernel-methods",
        title: "Linear and Kernel Methods",
        lectures: [
            { id: "l1", title: "PCA revisited" },
            { id: "l2", title: "Kernel PCA" },
            { id: "l3", title: "Multidimensional scaling" },
        ],
    },
    {
        id: "nonlinear-embeddings",
        title: "Nonlinear Embeddings",
        lectures: [
            { id: "l1", title: "Isomap" },
            { id: "l2", title: "Locally linear embedding" },
            { id: "l3", title: "Laplacian eigenmaps" },
        ],
    },
    {
        id: "modern-visualization",
        title: "Modern Visualization",
        lectures: [
            { id: "l1", title: "t-SNE" },
            { id: "l2", title: "UMAP" },
            { id: "l3", title: "Application: single-cell RNA-seq visualization" },
        ],
    },
]
