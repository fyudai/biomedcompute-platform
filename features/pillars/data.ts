import { codingLabTopics } from "@/features/content/data/codingData";
import { researchApplicationTopics } from "@/features/content/data/applicationData";
import { journalClubTopics } from "@/features/content/data/journalData";
import type { Pillar } from "./types";

export const codingLabsPillar: Pillar = {
    slug: "coding-labs",
    eyebrow: "Computational Methods & Implementation Lab",
    title: "From theory to running code",
    description:
        "Transform mathematical concepts into executable algorithms. Implement the methods behind modern biomedical computing from first principles, then experiment with parameters, datasets, and real signals to see how they behave.",
    topicsHeading: "Labs",
    topics: codingLabTopics,
};

export const researchApplicationsPillar: Pillar = {
    slug: "research-applications",
    eyebrow: "Research Applications & Case Studies",
    title: "Methods, meet real data",
    description:
        "Connect computational methods to real biomedical research. Work through case studies drawn from published science — EEG, histopathology, medical imaging, and genomics — and reproduce their results end to end.",
    topicsHeading: "Case studies",
    topics: researchApplicationTopics,
};

export const journalClubPillar: Pillar = {
    slug: "journal-club",
    eyebrow: "Frontier Research Journal Club",
    title: "Read the frontier together",
    description:
        "A living community for the computational methods shaping biomedical science. We break down frontier papers, review new methods, and share our own work — collaboratively and in the open.",
    topicsHeading: "What we do",
    topics: journalClubTopics,
};
