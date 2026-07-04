import type { MathChapter } from "../../types"

export const calculusData: MathChapter[] = [
    {
        id: "single-variable",
        title: "Single-Variable Calculus",
        lectures: [
            { id: "l1", title: "Limits and continuity" },
            { id: "l2", title: "Derivatives and rates of change" },
            { id: "l3", title: "Integration and accumulation" },
            { id: "l4", title: "Taylor series" },
        ],
    },
    {
        id: "multivariable",
        title: "Multivariable Calculus",
        lectures: [
            { id: "l1", title: "Partial derivatives" },
            { id: "l2", title: "Gradients and directional derivatives" },
            { id: "l3", title: "The multivariable chain rule" },
            { id: "l4", title: "Multiple integrals" },
        ],
    },
    {
        id: "vector-calculus",
        title: "Vector Calculus",
        lectures: [
            { id: "l1", title: "Jacobians and Hessians" },
            { id: "l2", title: "Divergence and curl" },
            { id: "l3", title: "Line and surface integrals" },
        ],
    },
    {
        id: "differentiation-for-learning",
        title: "Differentiation for Learning",
        lectures: [
            { id: "l1", title: "Gradients of loss functions" },
            { id: "l2", title: "Backpropagation intuition" },
            { id: "l3", title: "Automatic differentiation" },
        ],
    },
]
