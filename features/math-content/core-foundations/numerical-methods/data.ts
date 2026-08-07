import type { ChapterDefinition } from "../../types"

export const numericalMethodData: ChapterDefinition[] = [
    {
        id: "representation-and-error",
        title: "Numerical Representation and Error",
        lectures: [
            { id: "floating-point-arithmetic", title: "Floating-point arithmetic" },
            { id: "rounding-error-and-conditioning", title: "Rounding error and conditioning" },
            { id: "numerical-stability", title: "Numerical stability" },
        ],
    },
    {
        id: "linear-systems",
        title: "Solving Linear Systems",
        lectures: [
            { id: "gaussian-elimination-and-lu-decomposition", title: "Gaussian elimination and LU decomposition" },
            { id: "iterative-solvers", title: "Iterative solvers" },
            { id: "least-squares-problems", title: "Least-squares problems" },
        ],
    },
    {
        id: "roots-and-interpolation",
        title: "Roots and Interpolation",
        lectures: [
            { id: "root-finding", title: "Root finding" },
            { id: "polynomial-and-spline-interpolation", title: "Polynomial and spline interpolation" },
            { id: "numerical-differentiation", title: "Numerical differentiation" },
        ],
    },
    {
        id: "integration-and-odes",
        title: "Integration and ODE Solvers",
        lectures: [
            { id: "numerical-quadrature", title: "Numerical quadrature" },
            { id: "euler-and-runge-kutta-methods", title: "Euler and Runge–Kutta methods" },
            { id: "error-control-and-adaptive-steps", title: "Error control and adaptive steps" },
        ],
    },
]
