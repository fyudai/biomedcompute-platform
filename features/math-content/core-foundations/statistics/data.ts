import type { ChapterDefinition } from "../../types"

export const statisticsData: ChapterDefinition[] = [
    {
        id: "estimation",
        title: "Estimation",
        lectures: [
            { id: "point-estimation", title: "Point estimation" },
            { id: "maximum-likelihood-estimation", title: "Maximum likelihood estimation" },
            { id: "bias-variance-and-mean-squared-error", title: "Bias, variance, and mean squared error" },
            { id: "confidence-intervals", title: "Confidence intervals" },
        ],
    },
    {
        id: "hypothesis-testing",
        title: "Hypothesis Testing",
        lectures: [
            { id: "null-and-alternative-hypotheses", title: "Null and alternative hypotheses" },
            { id: "p-values-and-significance", title: "p-values and significance" },
            { id: "t-tests-and-anova", title: "t-tests and ANOVA" },
            { id: "multiple-testing-correction", title: "Multiple testing correction" },
        ],
    },
    {
        id: "regression",
        title: "Regression",
        lectures: [
            { id: "simple-linear-regression", title: "Simple linear regression" },
            { id: "multiple-regression", title: "Multiple regression" },
            { id: "generalized-linear-models", title: "Generalized linear models" },
            { id: "model-diagnostics", title: "Model diagnostics" },
        ],
    },
    {
        id: "resampling",
        title: "Resampling and Nonparametrics",
        lectures: [
            { id: "the-bootstrap", title: "The bootstrap" },
            { id: "cross-validation", title: "Cross-validation" },
            { id: "permutation-tests", title: "Permutation tests" },
        ],
    },
]
