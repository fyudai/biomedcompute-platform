import { CTA_ROUTES } from "@/features/navigation/route";

// Shared "Next Learning Path" targets for every math unit — the two other
// platform frameworks a learner moves on to after the theory.
export const nextLearningPaths = [
    {
        label: "Coding lab",
        href: CTA_ROUTES.codingLabs,
        description: "Implement these methods from scratch in the computational labs.",
    },
    {
        label: "Biomedical applications",
        href: CTA_ROUTES.researchApplications,
        description: "See these methods applied to real biomedical research.",
    },
];
