import type { CodingLab, LabDefinition } from "../types";

const DOMAIN = "machine-learning";

const labs: LabDefinition[] = [
    {
        id: "linear-regression",
        title: "Linear Regression by Gradient Descent",
        status: "planned",
        level: "Introductory",
        language: "Python",
        summary:
            "Derive the least-squares objective, solve it in closed form, then again by gradient descent — and compare.",
    },
    {
        id: "logistic-regression",
        title: "Logistic Regression and Classification",
        status: "planned",
        level: "Introductory",
        language: "Python",
        summary:
            "Build a classifier from the log-likelihood up, and connect its loss back to cross-entropy.",
    },
    {
        id: "principal-component-analysis",
        title: "Principal Component Analysis",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Implement PCA through the covariance eigendecomposition and the SVD, and reduce high-dimensional expression data.",
    },
    {
        id: "clustering",
        title: "Clustering — k-Means and Hierarchical",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Write both algorithms from scratch and study how initialization and distance metric decide the answer.",
    },
    {
        id: "model-evaluation",
        title: "Cross-Validation and Model Evaluation",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Build the validation machinery itself: folds, leakage, ROC and precision–recall curves on imbalanced clinical data.",
    },
];

export const machineLearningLabs: CodingLab[] = labs.map((lab, index) => ({
    ...lab,
    lab: index + 1,
    href: `/coding-labs/${DOMAIN}/${lab.id}`,
}));
