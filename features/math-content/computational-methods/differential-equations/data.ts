import type { MathChapter } from "../../types"

export const differentialEquationsData: MathChapter[] = [
    {
        id: "ordinary-differential-equations",
        title: "Ordinary Differential Equations",
        lectures: [
            { id: "l1", title: "First-order ODEs" },
            { id: "l2", title: "Linear systems of ODEs" },
            { id: "l3", title: "Stability of equilibria" },
        ],
    },
    {
        id: "solution-methods",
        title: "Solution Methods",
        lectures: [
            { id: "l1", title: "Separation of variables" },
            { id: "l2", title: "Integrating factors" },
            { id: "l3", title: "Laplace transforms" },
        ],
    },
    {
        id: "partial-differential-equations",
        title: "Partial Differential Equations",
        lectures: [
            { id: "l1", title: "The heat / diffusion equation" },
            { id: "l2", title: "The wave equation" },
            { id: "l3", title: "Boundary and initial conditions" },
        ],
    },
    {
        id: "biomedical-modeling",
        title: "Biomedical Modeling",
        lectures: [
            { id: "l1", title: "Compartmental (pharmacokinetic) models" },
            { id: "l2", title: "Reaction–diffusion systems" },
            { id: "l3", title: "Numerical simulation" },
        ],
    },
]
