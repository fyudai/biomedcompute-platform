import type { ChapterDefinition } from "../../types"

export const informationGeometoryData: ChapterDefinition[] = [
    {
        id: "statistical-manifolds",
        title: "Statistical Manifolds",
        lectures: [
            { id: "distributions-as-manifolds", title: "Distributions as manifolds" },
            { id: "coordinates-and-parameterization", title: "Coordinates and parameterization" },
            { id: "tangent-spaces", title: "Tangent spaces" },
        ],
    },
    {
        id: "fisher-information-metric",
        title: "The Fisher Information Metric",
        lectures: [
            { id: "fisher-information", title: "Fisher information" },
            { id: "the-riemannian-metric", title: "The Riemannian metric" },
            { id: "the-cramer-rao-bound", title: "The Cramér–Rao bound" },
        ],
    },
    {
        id: "divergences-and-geodesics",
        title: "Divergences and Geodesics",
        lectures: [
            { id: "bregman-divergences", title: "Bregman divergences" },
            { id: "dual-connections", title: "Dual connections" },
            { id: "geodesics", title: "Geodesics" },
        ],
    },
    {
        id: "natural-gradient",
        title: "The Natural Gradient",
        lectures: [
            { id: "natural-gradient-descent", title: "Natural gradient descent" },
            { id: "efficiency-and-invariance", title: "Efficiency and invariance" },
            { id: "application-robust-model-training", title: "Application: robust model training" },
        ],
    },
]
