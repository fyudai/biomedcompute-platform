import type { ChapterDefinition } from "../../types"

export const manifoldLearningData: ChapterDefinition[] = [
    {
        id: "the-manifold-hypothesis",
        title: "The Manifold Hypothesis",
        lectures: [
            { id: "high-dimensional-data", title: "High-dimensional data" },
            { id: "intrinsic-dimension", title: "Intrinsic dimension" },
            { id: "the-curse-of-dimensionality", title: "The curse of dimensionality" },
        ],
    },
    {
        id: "linear-and-kernel-methods",
        title: "Linear and Kernel Methods",
        lectures: [
            { id: "pca-revisited", title: "PCA revisited" },
            { id: "kernel-pca", title: "Kernel PCA" },
            { id: "multidimensional-scaling", title: "Multidimensional scaling" },
        ],
    },
    {
        id: "nonlinear-embeddings",
        title: "Nonlinear Embeddings",
        lectures: [
            { id: "isomap", title: "Isomap" },
            { id: "locally-linear-embedding", title: "Locally linear embedding" },
            { id: "laplacian-eigenmaps", title: "Laplacian eigenmaps" },
        ],
    },
    {
        id: "modern-visualization",
        title: "Modern Visualization",
        lectures: [
            { id: "t-sne", title: "t-SNE" },
            { id: "umap", title: "UMAP" },
            { id: "application-single-cell-rna-seq-visualization", title: "Application: single-cell RNA-seq visualization" },
        ],
    },
]
