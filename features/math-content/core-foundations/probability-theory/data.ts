import type { MathChapter } from "../../types"

export const probabilityTheoryData: MathChapter[] = [
    {
        id: "probability-foundations",
        title: "Probability Foundations",
        lectures: [
            { id: "l1", title: "Sample spaces and events" },
            { id: "l2", title: "Axioms of probability" },
            { id: "l3", title: "Conditional probability" },
            { id: "l4", title: "Independence" },
        ],
    },
    {
        id: "random-variables",
        title: "Random Variables and Distributions",
        lectures: [
            { id: "l1", title: "Discrete and continuous random variables" },
            { id: "l2", title: "Expectation and variance" },
            { id: "l3", title: "Common distributions: Bernoulli, Binomial, Poisson, Normal" },
            { id: "l4", title: "Transformations of random variables" },
        ],
    },
    {
        id: "joint-distributions",
        title: "Joint and Conditional Distributions",
        lectures: [
            { id: "l1", title: "Joint and marginal distributions" },
            { id: "l2", title: "Covariance and correlation" },
            { id: "l3", title: "Bayes' theorem" },
            { id: "l4", title: "Conditional expectation" },
        ],
    },
    {
        id: "limit-theorems",
        title: "Limit Theorems",
        lectures: [
            { id: "l1", title: "Law of large numbers" },
            { id: "l2", title: "The central limit theorem" },
            { id: "l3", title: "Concentration and tail bounds" },
        ],
    },
]
