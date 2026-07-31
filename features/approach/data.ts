import { CTA_ROUTES } from "@/features/navigation/route";
import type { ApproachStep } from "@/features/pillars/types";

// How each pillar teaches.
//
// This used to live on the pillar pages themselves — `mathApproach` in
// math-content, and `codingLabsPillar.approach` — and was rendered once each.
// It now reads as one story in two places (the landing page's Vision section
// and /about), so it lives here rather than being duplicated or imported
// across feature boundaries.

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
];
