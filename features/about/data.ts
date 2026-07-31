import { CTA_ROUTES } from "@/features/navigation/route";

// Content for /about. Every statement here is drawn from docs/product-spec.md
// — the product description, the three-stage learning framework, and the
// design principles — so the page and the spec cannot drift into saying
// different things about what the platform is.

export const aboutIntro = {
    eyebrow: "About",
    title: "An integrated computational environment for biomedical science",
    lead: "BioMedCompute Lab is an interactive scientific computing platform for learning, implementing, and experimentally applying the computational methods used in biomedical research.",
    body: [
        "Modern biomedical research increasingly requires interdisciplinary computational expertise spanning machine learning, signal processing, image analysis, statistical modeling, dynamical systems, and scientific programming. Existing online resources tend to treat these as isolated technical domains, and rarely offer an environment built for the people who actually work with complex biological data.",
        "This platform combines theoretical instruction, hands-on coding exercises, interactive simulation, and real-world biomedical datasets, with the aim of closing the gap between knowing a computational method and being able to apply it in research.",
    ],
};

// The domains the platform is organized around (product-spec.md, §Technical
// Specification).
export const aboutDomains = [
    "Signal processing",
    "Biomedical image analysis",
    "Machine learning",
    "Statistical modeling",
    "Bioinformatics",
    "Dynamical systems modeling",
];

// The three-stage framework, written to mirror how scientists and engineers
// build computational intuition in a real research setting.
export const learningStages = [
    {
        id: "understand",
        title: "Understand",
        description:
            "Develop the theoretical grounding for each method — the mathematical principles, the algorithmic foundations, and the biomedical questions that motivate it.",
    },
    {
        id: "build",
        title: "Build",
        description:
            "Implement the algorithm yourself through guided programming exercises, so the internal mechanics of a widely used method stop being a black box.",
    },
    {
        id: "explore",
        title: "Explore",
        description:
            "Experiment with parameters, datasets, and simulations to see how a method actually behaves under real biomedical research conditions.",
    },
];

export const designPrinciples = [
    {
        title: "Exploration, not course delivery",
        description:
            "The interface is built around scientific exploration rather than the lecture-and-quiz shape of a traditional online course.",
    },
    {
        title: "Visualization at the center",
        description:
            "Learning is driven by interactive output — plots, signals, and image pipelines you can manipulate — rather than by static text.",
    },
    {
        title: "Structured progression",
        description:
            "Every lab moves through the same computational workflow, so the structure is predictable and the method is what changes.",
    },
    {
        title: "Minimal and technically clear",
        description:
            "A clean interface that stays legible for research use, with navigation that holds up across many computational domains.",
    },
];

// Where a first-time visitor should go next. The two pillars with live content.
export const aboutPaths = [
    {
        id: "math",
        kicker: "Start with the mathematics",
        title: "Mathematical Foundation Class",
        description:
            "The mathematical intuition underneath the methods — linear algebra, probability, optimization, and the rest.",
        href: CTA_ROUTES.mathClass,
    },
    {
        id: "coding",
        kicker: "Then build it",
        title: "Computational Methods & Implementation Lab",
        description:
            "Implement each method from scratch in Python, run it in the browser, and experiment with how it behaves.",
        href: CTA_ROUTES.codingLabs,
    },
];
