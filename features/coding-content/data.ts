import type { CodingDomain } from "./types";

import { informationTheoryLabs } from "./information-theory/data";
import { signalProcessingLabs } from "./signal-processing/data";
import { machineLearningLabs } from "./machine-learning/data";
import { imageAnalysisLabs } from "./image-analysis/data";
import { bioinformaticsLabs } from "./bioinformatics/data";
import { dynamicalSystemsLabs } from "./dynamical-systems/data";

// The Coding Lab curriculum: six domains, each holding the labs that build
// its methods from first principles. The pillar page (/coding-labs), the
// domain pages, and the lab pages all read this one structure.
export const codingLabsData: CodingDomain[] = [
    {
        id: "information-theory",
        title: "Information Theory",
        description:
            "Implement entropy and mutual information from scratch in Python.",
        objective:
            "Learn to measure information itself — how much uncertainty a distribution holds, how much one variable reveals about another, and how far one model sits from the truth.",
        href: "/coding-labs/information-theory",
        labs: informationTheoryLabs,
    },
    {
        id: "signal-processing",
        title: "Signal Processing",
        description:
            "Filtering, Fourier transform, spectral analysis, and time-frequency methods.",
        objective:
            "Take a raw biomedical time series apart — into frequencies, into bands, into time-varying spectra — using transforms and filters you have written yourself.",
        href: "/coding-labs/signal-processing",
        labs: signalProcessingLabs,
    },
    {
        id: "machine-learning",
        title: "Machine Learning",
        description:
            "Supervised learning, unsupervised learning, and model evaluation.",
        objective:
            "Build the core learning algorithms from their objective functions up, and develop the evaluation discipline that decides whether a result is real.",
        href: "/coding-labs/machine-learning",
        labs: machineLearningLabs,
    },
    {
        id: "image-analysis",
        title: "Image Analysis",
        description:
            "Image segmentation, feature extraction, and computer vision methods.",
        objective:
            "Turn microscopy and radiology images into measurements: filter, detect, segment, and quantify — one pixel operation at a time.",
        href: "/coding-labs/image-analysis",
        labs: imageAnalysisLabs,
    },
    {
        id: "bioinformatics",
        title: "Bioinformatics",
        description:
            "Sequence analysis, genomics, transcriptomics, and biological computation.",
        objective:
            "Compute on biological sequences and expression data — alignment, motifs, normalization, and phylogeny — implemented rather than invoked.",
        href: "/coding-labs/bioinformatics",
        labs: bioinformaticsLabs,
    },
    {
        id: "dynamical-systems",
        title: "Dynamical Systems",
        description:
            "Simulation of biological systems and nonlinear dynamical models.",
        objective:
            "Simulate living systems as they evolve in time, from a single spiking neuron to the stability and chaos of whole networks.",
        href: "/coding-labs/dynamical-systems",
        labs: dynamicalSystemsLabs,
    },
];
