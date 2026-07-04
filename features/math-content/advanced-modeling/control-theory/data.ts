import type { MathChapter } from "../../types"

export const controlTheoryData: MathChapter[] = [
    {
        id: "system-modeling",
        title: "System Modeling",
        lectures: [
            { id: "l1", title: "State-space models" },
            { id: "l2", title: "Linear time-invariant systems" },
            { id: "l3", title: "Transfer functions" },
        ],
    },
    {
        id: "stability-and-feedback",
        title: "Stability and Feedback",
        lectures: [
            { id: "l1", title: "Controllability and observability" },
            { id: "l2", title: "Feedback control" },
            { id: "l3", title: "PID controllers" },
        ],
    },
    {
        id: "optimal-control",
        title: "Optimal Control",
        lectures: [
            { id: "l1", title: "Cost functionals" },
            { id: "l2", title: "The linear quadratic regulator (LQR)" },
            { id: "l3", title: "Pontryagin's maximum principle" },
        ],
    },
    {
        id: "estimation-and-applications",
        title: "Estimation and Applications",
        lectures: [
            { id: "l1", title: "The Kalman filter" },
            { id: "l2", title: "State estimation" },
            { id: "l3", title: "Application: closed-loop drug delivery and neuroprosthetics" },
        ],
    },
]
