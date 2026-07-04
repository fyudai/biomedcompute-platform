import type { MathChapter } from "../../types"

export const dynamicalSystemsData: MathChapter[] = [
    {
        id: "phase-space-and-flows",
        title: "Phase Space and Flows",
        lectures: [
            { id: "l1", title: "State space and vector fields" },
            { id: "l2", title: "Trajectories and flows" },
            { id: "l3", title: "Conservative vs. dissipative systems" },
        ],
    },
    {
        id: "fixed-points-and-stability",
        title: "Fixed Points and Stability",
        lectures: [
            { id: "l1", title: "Linearization" },
            { id: "l2", title: "Eigenvalue analysis of equilibria" },
            { id: "l3", title: "Lyapunov stability" },
        ],
    },
    {
        id: "bifurcations-and-oscillations",
        title: "Bifurcations and Oscillations",
        lectures: [
            { id: "l1", title: "Bifurcation types" },
            { id: "l2", title: "Limit cycles" },
            { id: "l3", title: "The Hopf bifurcation" },
        ],
    },
    {
        id: "chaos-and-applications",
        title: "Chaos and Applications",
        lectures: [
            { id: "l1", title: "Sensitivity to initial conditions" },
            { id: "l2", title: "Strange attractors" },
            { id: "l3", title: "Application: neural and cardiac dynamics" },
        ],
    },
]
