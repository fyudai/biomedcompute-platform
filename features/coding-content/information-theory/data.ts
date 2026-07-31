import type { CodingLab, LabDefinition } from "../types";

import { entropyLab } from "./entropy/data";

const DOMAIN = "information-theory";

const labs: LabDefinition[] = [
    entropyLab,
    {
        id: "mutual-information",
        title: "Mutual Information",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Measure how much one variable tells you about another, and use it to rank features without assuming linearity.",
    },
    {
        id: "kl-divergence",
        title: "Kullback–Leibler Divergence",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Quantify the cost of modeling one distribution with another — and derive cross-entropy loss from it.",
    },
    {
        id: "source-coding",
        title: "Source Coding and Compression",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Build a Huffman coder from scratch and watch the average code length approach the entropy bound.",
    },
];

// Derive `lab` numbering and `href` from ids so routes and links never drift.
export const informationTheoryLabs: CodingLab[] = labs.map((lab, index) => ({
    ...lab,
    lab: index + 1,
    href: `/coding-labs/${DOMAIN}/${lab.id}`,
}));
