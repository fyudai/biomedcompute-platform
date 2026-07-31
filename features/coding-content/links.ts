import { CTA_ROUTES } from "@/features/navigation/route";

// Fallback "Next Learning Path" targets for a lab that has not yet authored
// its own section 11 — the two other platform frameworks a learner moves on
// to after building the method.
export const defaultNextPaths = [
    {
        label: "Math Class",
        href: CTA_ROUTES.mathClass,
        description: "Review the mathematics each of these algorithms comes from.",
    },
    {
        label: "Research applications",
        href: CTA_ROUTES.researchApplications,
        description: "See these methods applied to real biomedical research.",
    },
];
