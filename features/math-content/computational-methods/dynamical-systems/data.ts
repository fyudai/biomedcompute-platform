import type { ChapterDefinition } from "../../types"

export const dynamicalSystemsData: ChapterDefinition[] = [
    {
        id: "phase-space-and-flows",
        title: "Phase Space and Flows",
        lectures: [
            { id: "state-space-and-vector-fields", title: "State space and vector fields" },
            { id: "trajectories-and-flows", title: "Trajectories and flows" },
            { id: "conservative-vs-dissipative-systems", title: "Conservative vs. dissipative systems" },
        ],
    },
    {
        id: "fixed-points-and-stability",
        title: "Fixed Points and Stability",
        lectures: [
            { id: "linearization", title: "Linearization" },
            { id: "eigenvalue-analysis-of-equilibria", title: "Eigenvalue analysis of equilibria" },
            { id: "lyapunov-stability", title: "Lyapunov stability" },
        ],
    },
    {
        id: "bifurcations-and-oscillations",
        title: "Bifurcations and Oscillations",
        lectures: [
            { id: "bifurcation-types", title: "Bifurcation types" },
            { id: "limit-cycles", title: "Limit cycles" },
            { id: "the-hopf-bifurcation", title: "The Hopf bifurcation" },
        ],
    },
    {
        id: "chaos-and-applications",
        title: "Chaos and Applications",
        lectures: [
            { id: "sensitivity-to-initial-conditions", title: "Sensitivity to initial conditions" },
            { id: "strange-attractors", title: "Strange attractors" },
            { id: "application-neural-and-cardiac-dynamics", title: "Application: neural and cardiac dynamics" },
        ],
    },
]
