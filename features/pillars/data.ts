import { codingLabTopics } from "@/features/content/data/codingData";
import { researchApplicationTopics } from "@/features/content/data/applicationData";
import { journalClubTopics } from "@/features/content/data/journalData";
import { Pillar } from "./types";

export const codingLabsPillar: Pillar = {
    slug: "coding-labs",
    eyebrow: "Computational Methods & Implementation Lab",
    title: "From theory to running code",
    description:
        "Transform mathematical concepts into executable algorithms. Implement the methods behind modern biomedical computing from first principles, then experiment with parameters, datasets, and real signals to see how they behave.",
    approach: [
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
    topicsHeading: "Labs",
    topics: codingLabTopics,
};

export const researchApplicationsPillar: Pillar = {
    slug: "research-applications",
    eyebrow: "Research Applications & Case Studies",
    title: "Methods, meet real data",
    description:
        "Connect computational methods to real biomedical research. Work through case studies drawn from published science — EEG, histopathology, medical imaging, and genomics — and reproduce their results end to end.",
    approach: [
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
    topicsHeading: "Case studies",
    topics: researchApplicationTopics,
};

export const journalClubPillar: Pillar = {
    slug: "journal-club",
    eyebrow: "Frontier Research Journal Club",
    title: "Read the frontier together",
    description:
        "A living community for the computational methods shaping biomedical science. We break down frontier papers, review new methods, and share our own work — collaboratively and in the open.",
    approach: [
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
    topicsHeading: "What we do",
    topics: journalClubTopics,
};
