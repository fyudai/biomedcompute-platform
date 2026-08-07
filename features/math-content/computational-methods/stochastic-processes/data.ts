import type { ChapterDefinition } from "../../types"

export const stochasticProcessesData: ChapterDefinition[] = [
    {
        id: "markov-chains",
        title: "Markov Chains",
        lectures: [
            { id: "states-and-transitions", title: "States and transitions" },
            { id: "stationary-distributions", title: "Stationary distributions" },
            { id: "hidden-markov-models", title: "Hidden Markov models" },
        ],
    },
    {
        id: "poisson-and-point-processes",
        title: "Poisson and Point Processes",
        lectures: [
            { id: "the-poisson-process", title: "The Poisson process" },
            { id: "waiting-times", title: "Waiting times" },
            { id: "application-spike-train-modeling", title: "Application: spike-train modeling" },
        ],
    },
    {
        id: "brownian-motion-and-sdes",
        title: "Brownian Motion and SDEs",
        lectures: [
            { id: "random-walks", title: "Random walks" },
            { id: "brownian-motion", title: "Brownian motion" },
            { id: "stochastic-differential-equations", title: "Stochastic differential equations" },
        ],
    },
    {
        id: "applications",
        title: "Applications",
        lectures: [
            { id: "the-gillespie-algorithm", title: "The Gillespie algorithm" },
            { id: "diffusion-in-biology", title: "Diffusion in biology" },
            { id: "queueing-intuition", title: "Queueing intuition" },
        ],
    },
]
