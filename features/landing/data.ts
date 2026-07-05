import { CTA_ROUTES } from "@/features/navigation/route";

// Primary navigation (navbar) — the four frameworks plus About.
export const navLinks = [
    { label: "Math Class", href: CTA_ROUTES.mathClass },
    { label: "Coding Labs", href: CTA_ROUTES.codingLabs },
    { label: "Research", href: CTA_ROUTES.researchApplications },
    { label: "Journal Club", href: CTA_ROUTES.journalClub },
    { label: "About", href: "/about" },
];

// Footer navigation — grouped into columns. `external` links open in a new tab.
// NOTE: replace the GitHub / Contact placeholders with real destinations.
export const footerSections = [
    {
        title: "Learn",
        links: [
            { label: "Mathematical Foundation Class", href: CTA_ROUTES.mathClass },
            { label: "Computational Methods & Implementation Lab", href: CTA_ROUTES.codingLabs },
            { label: "Research Applications & Case Studies", href: CTA_ROUTES.researchApplications },
            { label: "Frontier Research Journal Club", href: CTA_ROUTES.journalClub },
        ],
    },
    {
        title: "Platform",
        links: [
            { label: "About", href: "/about" },
            { label: "Our Vision", href: "/#vision" },
        ],
    },
    {
        title: "Connect",
        links: [
            { label: "GitHub", href: "https://github.com/yudai-fukae", external: true },
            { label: "Contact", href: "mailto:contact@biomedcompute.dev", external: true },
        ],
    },
]

// CTA Buttons — the four pillars, presented as a guided path (Learn → Discuss).
export const CTAButtons = [
    {
        id: "cta-math",
        kicker: "Learn",
        title: "Math Foundation Class",
        description: "Learn the mathematical knowledge for modern scientific computing.",
        href: CTA_ROUTES.mathClass
    },
    {
        id: "cta-code",
        kicker: "Implement",
        title: "Computational Methods & Implementation Lab",
        description: "Transform mathematical theory into practical computational tools.",
        href: CTA_ROUTES.codingLabs
    },
    {
        id: "cta-research",
        kicker: "Apply",
        title: "Research Applications & Case Studies",
        description: "Connect computational knowledge to real-world biomedical research.",
        href: CTA_ROUTES.researchApplications
    },
    {
        id: "cta-journal",
        kicker: "Discuss",
        title: "Frontier Research Journal Club",
        description: "A collaborative community for cutting-edge scientific developments.",
        href: CTA_ROUTES.journalClub
    }
]

// Learning Philosophy data
export const philosophy = [
    {
        title: "LEARN",
        description:
            "Build mathematical intuition and theoretical understanding.",
    },

    {
        title: "IMPLEMENT",
        description:
            "Develop computational methods from first principles through coding.",
    },

    {
        title: "DISCOVER",
        description:
            "Apply computational methods to modern biomedical research and emerging scientific problems.",
    },
];

// Math Foundation
export const mathFoundations = [
    {
        id: "timeseries",
        title: "Time-Series Analysis",
        description:
            "Signal processing, FFT, filtering, spectral analysis, and stochastic processes.",
        topics: ["FFT", "Filtering", "Spectral Analysis"],
    },

    {
        id: "image-analysis",
        title: "Image Analysis",
        description:
            "Segmentation, convolution, feature extraction, microscopy, and computer vision.",
        topics: ["Segmentation", "Convolution", "Morphology"],
    },
]

// Core framework data
export const frameworks = [
    {
        id: "math",
        title: "math",
        titles: ["Mathematical", "Foundation Class"],

        description:
            "Build the mathematical intuition necessary for modern computational biomedical science.",

        reverse: false,

        items: [
            "Linear Algebra",
            "Probability Theory",
            "Statistics",
            "Optimization",
            "Differential Equations",
        ],
    },

    {
        id: "implementation",

        title: "implementation",
        titles: ["Computational Methods", "and", "Implementation Lab"],

        description:
            "Transform mathematical concepts into executable algorithms through hands-on coding.",

        reverse: true,

        items: [
            "Signal Processing",
            "Machine Learning",
            "Image Computing",
            "Bioinformatics",
            "Statistical Modeling",
        ],
    },

    {
        id: "research",

        title: "research",
        titles: ["Research Applications", "and", "Case Studies"],


        description:
            "Apply computational methods to real biomedical research problems and reproduce published scientific work.",

        reverse: false,

        items: [
            "EEG Analysis",
            "Histopathology",
            "Medical Imaging",
            "Single Cell RNA-seq",
            "Computational Pathology",
        ],
    },

    {
        id: "journal",

        title: "journal",
        titles: ["Frontier Research", "Journal Club"],

        description:
            "A living community for exploring newly emerging computational methods shaping biomedical science.",

        reverse: true,

        items: [
            "Paper Discussions",
            "Method Reviews",
            "Research Presentations",
            "Emerging AI Methods",
            "Community Collaboration",
        ],
    },
];



export const laboratories = [
    {
        id: "timeseries",
        title: "Time-Series Analysis",
        description:
            "Signal processing, FFT, filtering, spectral analysis, and stochastic processes.",
        topics: ["FFT", "Filtering", "Spectral Analysis"],
    },

    {
        id: "image-analysis",
        title: "Image Analysis",
        description:
            "Segmentation, convolution, feature extraction, microscopy, and computer vision.",
        topics: ["Segmentation", "Convolution", "Morphology"],
    },

    {
        id: "machine-learning",
        title: "Machine Learning",
        description:
            "Classification, clustering, deep learning, and representation learning methods.",
    },

    {
        id: "statistics",
        title: "Statistical Modeling",
        description:
            "Regression, probability models, Bayesian inference, and uncertainty estimation.",
    },

    {
        id: "dynamical-systems",
        title: "Dynamical Systems",
        description:
            "Differential equations, phase space analysis, simulation, and neural dynamics.",
    },

    {
        id: "bioinformatics",
        title: "Bioinformatics",
        description:
            "Sequence analysis, genomics, gene expression modeling, and biological networks.",
    },
];