import { CTA_ROUTES } from "@/features/navigation/route";

// How each pillar teaches — all four of them.
//
// This used to live on the pillar pages themselves, one "The approach" block
// per page, rendered once each. Collected here it reads as one story told in
// two places (the landing page's Vision section and /about), which is also the
// only place a reader can compare the four: the shared Understand → Build →
// Explore arc is the point, and it is invisible when each pillar states its
// own version on its own page.
//
// `ApproachStep` lived in features/pillars/types.ts while `Pillar.approach`
// existed. Nothing renders a per-pillar approach any more, so it belongs to
// the module that owns the concept.

export interface ApproachStep {
    title: string;
    description: string;
}

export interface PillarApproach {
    id: string;
    /** The pillar this describes, and where to go to start it. */
    pillar: string;
    href: string;
    summary: string;
    steps: ApproachStep[];
}

export const pillarApproaches: PillarApproach[] = [
    {
        id: "math-class",
        pillar: "Mathematical Foundation Class",
        href: CTA_ROUTES.mathClass,
        summary:
            "Motivation before formalism — every concept starts from the question that produced it.",
        steps: [
            {
                title: "Understand",
                description:
                    "Begin with the scientific question that motivated the mathematics, then its core concepts — motivation before equations.",
            },
            {
                title: "Intuit",
                description:
                    "Build intuition by seeing each idea geometrically and statistically, grasping what the equations mean rather than memorizing them.",
            },
            {
                title: "Connect",
                description:
                    "Bridge every concept to the algorithms it becomes and the biomedical problems it helps solve — from linear algebra to optimization.",
            },
        ],
    },
    {
        id: "coding-labs",
        pillar: "Computational Methods & Implementation Lab",
        href: CTA_ROUTES.codingLabs,
        summary:
            "Build the method before reaching for the library that hides it.",
        steps: [
            {
                title: "Implement",
                description:
                    "Build each algorithm from scratch in Python, so you understand its internal mechanics — not just the library call.",
            },
            {
                title: "Visualize",
                description:
                    "See the output as you go: spectra, filters, segmentations, and learning curves rendered in place.",
            },
            {
                title: "Experiment",
                description:
                    "Turn the knobs. Change parameters and datasets to develop intuition for how methods actually behave.",
            },
        ],
    },
    {
        id: "research-applications",
        pillar: "Research Applications & Case Studies",
        href: CTA_ROUTES.researchApplications,
        summary:
            "Reproduce the published result before trusting the method — or extending it.",
        steps: [
            {
                title: "Study",
                description:
                    "Read the method and the biology behind each case, and why the computation matters.",
            },
            {
                title: "Reproduce",
                description:
                    "Rebuild published results from real datasets, step by step.",
            },
            {
                title: "Extend",
                description:
                    "Apply the approach to new questions and datasets of your own.",
            },
        ],
    },
    {
        id: "journal-club",
        pillar: "Frontier Research Journal Club",
        href: CTA_ROUTES.journalClub,
        summary:
            "Read the frontier together — papers broken down, methods questioned, work shared in the open.",
        steps: [
            {
                title: "Discuss",
                description:
                    "Break down landmark and frontier papers together, section by section.",
            },
            {
                title: "Review",
                description:
                    "Evaluate methods, assumptions, and reproducibility with a critical eye.",
            },
            {
                title: "Present",
                description:
                    "Share your own work and findings, and get feedback from the community.",
            },
        ],
    },
];
