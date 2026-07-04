import type { MathChapter } from "../../types"

export const statisticsData: MathChapter[] = [
    {
        id: "estimation",
        title: "Estimation",
        lectures: [
            { id: "l1", title: "Point estimation" },
            { id: "l2", title: "Maximum likelihood estimation" },
            { id: "l3", title: "Bias, variance, and mean squared error" },
            { id: "l4", title: "Confidence intervals" },
        ],
    },
    {
        id: "hypothesis-testing",
        title: "Hypothesis Testing",
        lectures: [
            { id: "l1", title: "Null and alternative hypotheses" },
            { id: "l2", title: "p-values and significance" },
            { id: "l3", title: "t-tests and ANOVA" },
            { id: "l4", title: "Multiple testing correction" },
        ],
    },
    {
        id: "regression",
        title: "Regression",
        lectures: [
            { id: "l1", title: "Simple linear regression" },
            { id: "l2", title: "Multiple regression" },
            { id: "l3", title: "Generalized linear models" },
            { id: "l4", title: "Model diagnostics" },
        ],
    },
    {
        id: "resampling",
        title: "Resampling and Nonparametrics",
        lectures: [
            { id: "l1", title: "The bootstrap" },
            { id: "l2", title: "Cross-validation" },
            { id: "l3", title: "Permutation tests" },
        ],
    },
]
