import type { ChapterDefinition } from "../../types"

export const variationalMethodsData: ChapterDefinition[] = [
    {
        id: "calculus-of-variations",
        title: "Calculus of Variations",
        lectures: [
            { id: "functionals", title: "Functionals" },
            { id: "the-euler-lagrange-equation", title: "The Euler–Lagrange equation" },
            { id: "constraints", title: "Constraints" },
        ],
    },
    {
        id: "variational-inference",
        title: "Variational Inference",
        lectures: [
            { id: "the-evidence-lower-bound-elbo", title: "The evidence lower bound (ELBO)" },
            { id: "mean-field-approximation", title: "Mean-field approximation" },
            { id: "kl-minimization", title: "KL minimization" },
        ],
    },
    {
        id: "variational-autoencoders",
        title: "Variational Autoencoders",
        lectures: [
            { id: "latent-variable-models", title: "Latent-variable models" },
            { id: "the-reparameterization-trick", title: "The reparameterization trick" },
            { id: "generative-modeling", title: "Generative modeling" },
        ],
    },
    {
        id: "applications",
        title: "Applications",
        lectures: [
            { id: "scalable-inference", title: "Scalable inference" },
            { id: "amortized-inference", title: "Amortized inference" },
            { id: "application-single-cell-latent-representations", title: "Application: single-cell latent representations" },
        ],
    },
]
