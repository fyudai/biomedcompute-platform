import type { ChapterDefinition } from "../../types"

export const bayesianInferenceData: ChapterDefinition[] = [
    {
        id: "bayesian-foundations",
        title: "Bayesian Foundations",
        lectures: [
            { id: "priors-likelihood-and-posterior", title: "Priors, likelihood, and posterior" },
            { id: "conjugate-priors", title: "Conjugate priors" },
            { id: "predictive-distributions", title: "Predictive distributions" },
        ],
    },
    {
        id: "posterior-inference",
        title: "Posterior Inference",
        lectures: [
            { id: "map-estimates-and-posterior-means", title: "MAP estimates and posterior means" },
            { id: "credible-intervals", title: "Credible intervals" },
            { id: "model-comparison-and-bayes-factors", title: "Model comparison and Bayes factors" },
        ],
    },
    {
        id: "markov-chain-monte-carlo",
        title: "Markov Chain Monte Carlo",
        lectures: [
            { id: "metropolis-hastings", title: "Metropolis–Hastings" },
            { id: "gibbs-sampling", title: "Gibbs sampling" },
            { id: "hamiltonian-monte-carlo", title: "Hamiltonian Monte Carlo" },
        ],
    },
    {
        id: "hierarchical-and-applied-models",
        title: "Hierarchical and Applied Models",
        lectures: [
            { id: "hierarchical-models", title: "Hierarchical models" },
            { id: "bayesian-regression", title: "Bayesian regression" },
            { id: "application-clinical-trial-modeling", title: "Application: clinical trial modeling" },
        ],
    },
]
