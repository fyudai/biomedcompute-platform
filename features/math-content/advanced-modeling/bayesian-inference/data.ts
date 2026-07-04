import type { MathChapter } from "../../types"

export const bayesianInferenceData: MathChapter[] = [
    {
        id: "bayesian-foundations",
        title: "Bayesian Foundations",
        lectures: [
            { id: "l1", title: "Priors, likelihood, and posterior" },
            { id: "l2", title: "Conjugate priors" },
            { id: "l3", title: "Predictive distributions" },
        ],
    },
    {
        id: "posterior-inference",
        title: "Posterior Inference",
        lectures: [
            { id: "l1", title: "MAP estimates and posterior means" },
            { id: "l2", title: "Credible intervals" },
            { id: "l3", title: "Model comparison and Bayes factors" },
        ],
    },
    {
        id: "markov-chain-monte-carlo",
        title: "Markov Chain Monte Carlo",
        lectures: [
            { id: "l1", title: "Metropolis–Hastings" },
            { id: "l2", title: "Gibbs sampling" },
            { id: "l3", title: "Hamiltonian Monte Carlo" },
        ],
    },
    {
        id: "hierarchical-and-applied-models",
        title: "Hierarchical and Applied Models",
        lectures: [
            { id: "l1", title: "Hierarchical models" },
            { id: "l2", title: "Bayesian regression" },
            { id: "l3", title: "Application: clinical trial modeling" },
        ],
    },
]
