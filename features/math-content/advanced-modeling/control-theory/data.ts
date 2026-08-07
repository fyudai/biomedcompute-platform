import type { ChapterDefinition } from "../../types"

export const controlTheoryData: ChapterDefinition[] = [
    {
        id: "system-modeling",
        title: "System Modeling",
        lectures: [
            { id: "state-space-models", title: "State-space models" },
            { id: "linear-time-invariant-systems", title: "Linear time-invariant systems" },
            { id: "transfer-functions", title: "Transfer functions" },
        ],
    },
    {
        id: "stability-and-feedback",
        title: "Stability and Feedback",
        lectures: [
            { id: "controllability-and-observability", title: "Controllability and observability" },
            { id: "feedback-control", title: "Feedback control" },
            { id: "pid-controllers", title: "PID controllers" },
        ],
    },
    {
        id: "optimal-control",
        title: "Optimal Control",
        lectures: [
            { id: "cost-functionals", title: "Cost functionals" },
            { id: "the-linear-quadratic-regulator-lqr", title: "The linear quadratic regulator (LQR)" },
            { id: "pontryagins-maximum-principle", title: "Pontryagin's maximum principle" },
        ],
    },
    {
        id: "estimation-and-applications",
        title: "Estimation and Applications",
        lectures: [
            { id: "the-kalman-filter", title: "The Kalman filter" },
            { id: "state-estimation", title: "State estimation" },
            { id: "application-closed-loop-drug-delivery-and-neuroprosthetics", title: "Application: closed-loop drug delivery and neuroprosthetics" },
        ],
    },
]
