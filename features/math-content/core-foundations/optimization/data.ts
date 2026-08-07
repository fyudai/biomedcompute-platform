import type { ChapterDefinition } from "../../types"

export const optimizationData: ChapterDefinition[] = [
    {
        id: "unconstrained-optimization",
        title: "Unconstrained Optimization",
        lectures: [
            { id: "optimality-conditions", title: "Optimality conditions" },
            { id: "gradient-descent", title: "Gradient descent" },
            { id: "newton-and-quasi-newton-methods", title: "Newton and quasi-Newton methods" },
            { id: "convergence-and-step-sizes", title: "Convergence and step sizes" },
        ],
    },
    {
        id: "convex-optimization",
        title: "Convex Optimization",
        lectures: [
            { id: "convex-sets-and-functions", title: "Convex sets and functions" },
            { id: "duality", title: "Duality" },
            { id: "kkt-conditions", title: "KKT conditions" },
        ],
    },
    {
        id: "constrained-optimization",
        title: "Constrained Optimization",
        lectures: [
            { id: "lagrange-multipliers", title: "Lagrange multipliers" },
            { id: "linear-and-quadratic-programming", title: "Linear and quadratic programming" },
            { id: "projected-gradient-methods", title: "Projected gradient methods" },
        ],
    },
    {
        id: "stochastic-optimization",
        title: "Stochastic and Large-Scale Optimization",
        lectures: [
            { id: "stochastic-gradient-descent", title: "Stochastic gradient descent" },
            { id: "momentum-and-adam", title: "Momentum and Adam" },
            { id: "regularization", title: "Regularization" },
        ],
    },
]
