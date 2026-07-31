import type { CodingLab } from "./types";

// The 13 sections every Coding Lab renders, in order. Both the lab page and
// the in-page section nav read this list, so numbering, anchors, and labels
// can never drift apart. `key` maps to the optional field on CodingLab that
// fills the section.
export const LAB_SECTIONS = [
    { id: "overview", label: "Overview", key: "overview" },
    { id: "problem", label: "Computational Problem", key: "problem" },
    { id: "math-review", label: "Mathematical Review", key: "mathReview" },
    { id: "algorithm", label: "Algorithm Design", key: "algorithm" },
    { id: "implementation", label: "Implementation From Scratch", key: "implementation" },
    { id: "intuition", label: "Computational Intuition", key: "intuition" },
    { id: "experiment", label: "Interactive Experimentation", key: "experiment" },
    { id: "dataset", label: "Biomedical Dataset", key: "dataset" },
    { id: "assessment", label: "Strengths and Limitations", key: "assessment" },
    { id: "exercises", label: "Exercises", key: "exercises" },
    { id: "next-paths", label: "Next Learning Paths", key: "nextPaths" },
    { id: "reading", label: "Further Reading", key: "reading" },
    { id: "notes", label: "Supplementary Notes", key: "notes" },
] as const satisfies readonly {
    id: string;
    label: string;
    key: keyof CodingLab;
}[];

export type LabSectionId = (typeof LAB_SECTIONS)[number]["id"];

// Which sections actually carry content for a given lab — used to dim the
// not-yet-authored entries in the section nav.
export function authoredSections(lab: CodingLab): Set<string> {
    return new Set(
        LAB_SECTIONS.filter((section) => {
            const value = lab[section.key];
            return Array.isArray(value) ? value.length > 0 : Boolean(value);
        }).map((section) => section.id),
    );
}
