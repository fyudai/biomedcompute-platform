import type { ChapterDefinition } from "../../types"

export const calculusData: ChapterDefinition[] = [
    {
        id: "single-variable",
        title: "Single-Variable Calculus",
        lectures: [
            { id: "limits-and-continuity", title: "Limits and continuity" },
            { id: "derivatives-and-rates-of-change", title: "Derivatives and rates of change" },
            { id: "integration-and-accumulation", title: "Integration and accumulation" },
            { id: "taylor-series", title: "Taylor series" },
        ],
    },
    {
        id: "multivariable",
        title: "Multivariable Calculus",
        lectures: [
            { id: "partial-derivatives", title: "Partial derivatives" },
            { id: "gradients-and-directional-derivatives", title: "Gradients and directional derivatives" },
            { id: "the-multivariable-chain-rule", title: "The multivariable chain rule" },
            { id: "multiple-integrals", title: "Multiple integrals" },
        ],
    },
    {
        id: "vector-calculus",
        title: "Vector Calculus",
        lectures: [
            { id: "jacobians-and-hessians", title: "Jacobians and Hessians" },
            { id: "divergence-and-curl", title: "Divergence and curl" },
            { id: "line-and-surface-integrals", title: "Line and surface integrals" },
        ],
    },
    {
        id: "differentiation-for-learning",
        title: "Differentiation for Learning",
        lectures: [
            { id: "gradients-of-loss-functions", title: "Gradients of loss functions" },
            { id: "backpropagation-intuition", title: "Backpropagation intuition" },
            { id: "automatic-differentiation", title: "Automatic differentiation" },
        ],
    },
]
