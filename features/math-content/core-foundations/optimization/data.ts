import type { MathChapter } from "../../types"

export const optimizationData: MathChapter[] = [
    {
        id: "unconstrained-optimization",
        title: "Unconstrained Optimization",
        lectures: [
            { id: "l1", title: "Optimality conditions" },
            { id: "l2", title: "Gradient descent" },
            { id: "l3", title: "Newton and quasi-Newton methods" },
            { id: "l4", title: "Convergence and step sizes" },
        ],
    },
    {
        id: "convex-optimization",
        title: "Convex Optimization",
        lectures: [
            { id: "l1", title: "Convex sets and functions" },
            { id: "l2", title: "Duality" },
            { id: "l3", title: "KKT conditions" },
        ],
    },
    {
        id: "constrained-optimization",
        title: "Constrained Optimization",
        lectures: [
            { id: "l1", title: "Lagrange multipliers" },
            { id: "l2", title: "Linear and quadratic programming" },
            { id: "l3", title: "Projected gradient methods" },
        ],
    },
    {
        id: "stochastic-optimization",
        title: "Stochastic and Large-Scale Optimization",
        lectures: [
            { id: "l1", title: "Stochastic gradient descent" },
            { id: "l2", title: "Momentum and Adam" },
            { id: "l3", title: "Regularization" },
        ],
    },
]
