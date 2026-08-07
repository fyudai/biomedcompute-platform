import type { ChapterDefinition } from "../../types"

export const probabilityTheoryData: ChapterDefinition[] = [
    {
        id: "probability-foundations",
        title: "Probability Foundations",
        lectures: [
            { id: "sample-spaces-and-events", title: "Sample spaces and events" },
            { id: "axioms-of-probability", title: "Axioms of probability" },
            { id: "conditional-probability", title: "Conditional probability" },
            { id: "independence", title: "Independence" },
        ],
    },
    {
        id: "random-variables",
        title: "Random Variables and Distributions",
        lectures: [
            { id: "discrete-and-continuous-random-variables", title: "Discrete and continuous random variables" },
            { id: "expectation-and-variance", title: "Expectation and variance" },
            { id: "common-distributions-bernoulli-binomial-poisson-normal", title: "Common distributions: Bernoulli, Binomial, Poisson, Normal" },
            { id: "transformations-of-random-variables", title: "Transformations of random variables" },
        ],
    },
    {
        id: "joint-distributions",
        title: "Joint and Conditional Distributions",
        lectures: [
            { id: "joint-and-marginal-distributions", title: "Joint and marginal distributions" },
            { id: "covariance-and-correlation", title: "Covariance and correlation" },
            { id: "bayes-theorem", title: "Bayes' theorem" },
            { id: "conditional-expectation", title: "Conditional expectation" },
        ],
    },
    {
        id: "limit-theorems",
        title: "Limit Theorems",
        lectures: [
            { id: "law-of-large-numbers", title: "Law of large numbers" },
            { id: "the-central-limit-theorem", title: "The central limit theorem" },
            { id: "concentration-and-tail-bounds", title: "Concentration and tail bounds" },
        ],
    },
]
