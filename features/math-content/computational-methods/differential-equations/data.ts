import type { ChapterDefinition } from "../../types"

export const differentialEquationsData: ChapterDefinition[] = [
    {
        id: "ordinary-differential-equations",
        title: "Ordinary Differential Equations",
        lectures: [
            { id: "first-order-odes", title: "First-order ODEs" },
            { id: "linear-systems-of-odes", title: "Linear systems of ODEs" },
            { id: "stability-of-equilibria", title: "Stability of equilibria" },
        ],
    },
    {
        id: "solution-methods",
        title: "Solution Methods",
        lectures: [
            { id: "separation-of-variables", title: "Separation of variables" },
            { id: "integrating-factors", title: "Integrating factors" },
            { id: "laplace-transforms", title: "Laplace transforms" },
        ],
    },
    {
        id: "partial-differential-equations",
        title: "Partial Differential Equations",
        lectures: [
            { id: "the-heat-diffusion-equation", title: "The heat / diffusion equation" },
            { id: "the-wave-equation", title: "The wave equation" },
            { id: "boundary-and-initial-conditions", title: "Boundary and initial conditions" },
        ],
    },
    {
        id: "biomedical-modeling",
        title: "Biomedical Modeling",
        lectures: [
            { id: "compartmental-pharmacokinetic-models", title: "Compartmental (pharmacokinetic) models" },
            { id: "reaction-diffusion-systems", title: "Reaction–diffusion systems" },
            { id: "numerical-simulation", title: "Numerical simulation" },
        ],
    },
]
