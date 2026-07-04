import type { MathChapter } from "../../types"

export const variationalMethodsData: MathChapter[] = [
    {
        id: "calculus-of-variations",
        title: "Calculus of Variations",
        lectures: [
            { id: "l1", title: "Functionals" },
            { id: "l2", title: "The Euler–Lagrange equation" },
            { id: "l3", title: "Constraints" },
        ],
    },
    {
        id: "variational-inference",
        title: "Variational Inference",
        lectures: [
            { id: "l1", title: "The evidence lower bound (ELBO)" },
            { id: "l2", title: "Mean-field approximation" },
            { id: "l3", title: "KL minimization" },
        ],
    },
    {
        id: "variational-autoencoders",
        title: "Variational Autoencoders",
        lectures: [
            { id: "l1", title: "Latent-variable models" },
            { id: "l2", title: "The reparameterization trick" },
            { id: "l3", title: "Generative modeling" },
        ],
    },
    {
        id: "applications",
        title: "Applications",
        lectures: [
            { id: "l1", title: "Scalable inference" },
            { id: "l2", title: "Amortized inference" },
            { id: "l3", title: "Application: single-cell latent representations" },
        ],
    },
]
