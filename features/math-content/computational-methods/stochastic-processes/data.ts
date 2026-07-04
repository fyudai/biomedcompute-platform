import type { MathChapter } from "../../types"

export const stochasticProcessesData: MathChapter[] = [
    {
        id: "markov-chains",
        title: "Markov Chains",
        lectures: [
            { id: "l1", title: "States and transitions" },
            { id: "l2", title: "Stationary distributions" },
            { id: "l3", title: "Hidden Markov models" },
        ],
    },
    {
        id: "poisson-and-point-processes",
        title: "Poisson and Point Processes",
        lectures: [
            { id: "l1", title: "The Poisson process" },
            { id: "l2", title: "Waiting times" },
            { id: "l3", title: "Application: spike-train modeling" },
        ],
    },
    {
        id: "brownian-motion-and-sdes",
        title: "Brownian Motion and SDEs",
        lectures: [
            { id: "l1", title: "Random walks" },
            { id: "l2", title: "Brownian motion" },
            { id: "l3", title: "Stochastic differential equations" },
        ],
    },
    {
        id: "applications",
        title: "Applications",
        lectures: [
            { id: "l1", title: "The Gillespie algorithm" },
            { id: "l2", title: "Diffusion in biology" },
            { id: "l3", title: "Queueing intuition" },
        ],
    },
]
