import type { MathChapter } from "../../types"

export const numericalMethodData: MathChapter[] = [
    {
        id: "representation-and-error",
        title: "Numerical Representation and Error",
        lectures: [
            { id: "l1", title: "Floating-point arithmetic" },
            { id: "l2", title: "Rounding error and conditioning" },
            { id: "l3", title: "Numerical stability" },
        ],
    },
    {
        id: "linear-systems",
        title: "Solving Linear Systems",
        lectures: [
            { id: "l1", title: "Gaussian elimination and LU decomposition" },
            { id: "l2", title: "Iterative solvers" },
            { id: "l3", title: "Least-squares problems" },
        ],
    },
    {
        id: "roots-and-interpolation",
        title: "Roots and Interpolation",
        lectures: [
            { id: "l1", title: "Root finding" },
            { id: "l2", title: "Polynomial and spline interpolation" },
            { id: "l3", title: "Numerical differentiation" },
        ],
    },
    {
        id: "integration-and-odes",
        title: "Integration and ODE Solvers",
        lectures: [
            { id: "l1", title: "Numerical quadrature" },
            { id: "l2", title: "Euler and Runge–Kutta methods" },
            { id: "l3", title: "Error control and adaptive steps" },
        ],
    },
]
