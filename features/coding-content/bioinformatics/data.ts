import type { CodingLab, LabDefinition } from "../types";

const DOMAIN = "bioinformatics";

const labs: LabDefinition[] = [
    {
        id: "sequence-alignment",
        title: "Sequence Alignment",
        status: "planned",
        level: "Introductory",
        language: "Python",
        summary:
            "Implement Needleman–Wunsch and Smith–Waterman from the dynamic-programming recurrence up.",
    },
    {
        id: "motif-finding",
        title: "Motif Finding",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Score binding sites with position-weight matrices, and use information content to build a sequence logo.",
    },
    {
        id: "rna-seq-normalization",
        title: "RNA-seq Normalization",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Work out why raw counts are not comparable across samples, and implement the corrections that make them so.",
    },
    {
        id: "phylogenetics",
        title: "Phylogenetic Tree Construction",
        status: "planned",
        level: "Advanced",
        language: "Python",
        summary:
            "Build distance matrices and reconstruct trees with UPGMA and neighbour-joining.",
    },
];

export const bioinformaticsLabs: CodingLab[] = labs.map((lab, index) => ({
    ...lab,
    lab: index + 1,
    href: `/coding-labs/${DOMAIN}/${lab.id}`,
}));
