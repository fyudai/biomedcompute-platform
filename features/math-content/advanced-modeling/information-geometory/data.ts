import type { MathChapter } from "../../types"

export const informationGeometoryData: MathChapter[] = [
    {
        id: "statistical-manifolds",
        title: "Statistical Manifolds",
        lectures: [
            { id: "l1", title: "Distributions as manifolds" },
            { id: "l2", title: "Coordinates and parameterization" },
            { id: "l3", title: "Tangent spaces" },
        ],
    },
    {
        id: "fisher-information-metric",
        title: "The Fisher Information Metric",
        lectures: [
            { id: "l1", title: "Fisher information" },
            { id: "l2", title: "The Riemannian metric" },
            { id: "l3", title: "The Cramér–Rao bound" },
        ],
    },
    {
        id: "divergences-and-geodesics",
        title: "Divergences and Geodesics",
        lectures: [
            { id: "l1", title: "Bregman divergences" },
            { id: "l2", title: "Dual connections" },
            { id: "l3", title: "Geodesics" },
        ],
    },
    {
        id: "natural-gradient",
        title: "The Natural Gradient",
        lectures: [
            { id: "l1", title: "Natural gradient descent" },
            { id: "l2", title: "Efficiency and invariance" },
            { id: "l3", title: "Application: robust model training" },
        ],
    },
]
