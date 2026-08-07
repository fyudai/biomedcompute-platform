import type { MathLecture, MathUnit } from "./types";

/**
 * The 9 sections every unit hub renders, in order. The unit page and its
 * section numbering both read this list, so labels, anchors, and numbers
 * cannot drift apart — the same job `LAB_SECTIONS` does for a Coding Lab.
 *
 * Where `LAB_SECTIONS` maps each entry to a `key` on `CodingLab`, these carry
 * a predicate instead. Three of the nine are not a single optional field:
 * Syllabus is derived from `chapters`, Further Reading and Supplementary Notes
 * are two halves of `resources`, and Next Learning Paths always renders
 * because the pillar-level links apply to every unit. A `keyof MathUnit` could
 * not express any of those.
 *
 * The §numbers in the comments are `docs/roadmap/mathClass.md`'s, kept here so
 * the reordering (13 sections split across two altitudes) stays traceable to
 * the document that specified them.
 */
export const UNIT_SECTIONS = [
    {
        id: "overview",
        label: "Overview",
        authored: (unit: MathUnit) => Boolean(unit.overview),
    }, // §1
    {
        id: "rationale",
        label: "Why This Mathematics",
        authored: (unit: MathUnit) => Boolean(unit.rationale),
    }, // §2
    {
        id: "syllabus",
        label: "Syllabus",
        authored: (unit: MathUnit) => unit.chapters.length > 0,
    }, // the hub's own navigation — see mathClassDevelopment.md §2
    {
        id: "connections",
        label: "Connections to Computation",
        authored: (unit: MathUnit) => Boolean(unit.connections),
    }, // §7
    {
        id: "biomedical",
        label: "Biomedical Motivation",
        authored: (unit: MathUnit) => Boolean(unit.biomedical),
    }, // §8
    {
        id: "summary",
        label: "Summary",
        authored: (unit: MathUnit) => Boolean(unit.summary),
    }, // §9
    {
        id: "next-paths",
        label: "Next Learning Paths",
        authored: () => true,
    }, // §11
    {
        id: "reading",
        label: "Further Reading",
        authored: (unit: MathUnit) => Boolean(unit.resources?.reading?.length),
    }, // §12
    {
        id: "notes",
        label: "Supplementary Notes",
        authored: (unit: MathUnit) => Boolean(unit.resources?.notes?.length),
    }, // §13
] as const satisfies readonly {
    id: string;
    label: string;
    authored: (unit: MathUnit) => boolean;
}[];

export type UnitSectionId = (typeof UNIT_SECTIONS)[number]["id"];

/** Which sections actually carry content — used to dim the rest, and to
 *  report authoring progress on the category page. */
export function authoredSections(unit: MathUnit): Set<string> {
    return new Set(
        UNIT_SECTIONS.filter((section) => section.authored(unit)).map(
            (section) => section.id,
        ),
    );
}

/** Section id → its position, so the cards and the anchors agree. */
export const UNIT_SECTION_ORDER: Record<string, number> = Object.fromEntries(
    UNIT_SECTIONS.map((section, index) => [section.id, index]),
);

/**
 * The 6 sections a lecture renders, in order — the teaching half of the 13.
 *
 * Same contract as `UNIT_SECTIONS`: all six always render, and the ones with
 * no content say so rather than disappearing, because a reader should be able
 * to see that a lecture has no worked derivation yet rather than wonder
 * whether it needs one.
 */
export const LECTURE_SECTIONS = [
    {
        id: "foundations",
        label: "Mathematical Foundations",
        authored: (lecture: MathLecture) => Boolean(lecture.foundations),
    }, // §3
    {
        id: "intuition",
        label: "Mathematical Intuition",
        authored: (lecture: MathLecture) => Boolean(lecture.intuition),
    }, // §4
    {
        id: "visual",
        label: "Visual Understanding",
        authored: (lecture: MathLecture) => Boolean(lecture.visual),
    }, // §5
    {
        id: "derivation",
        label: "Derivation",
        authored: (lecture: MathLecture) => Boolean(lecture.derivation),
    }, // §6 — optional by design; a lecture may legitimately never author it
    {
        id: "key-ideas",
        label: "Key Ideas",
        authored: (lecture: MathLecture) => Boolean(lecture.keyIdeas),
    }, // §9
    {
        id: "exercises",
        label: "Exercises",
        authored: (lecture: MathLecture) => Boolean(lecture.exercises?.length),
    }, // §10
] as const satisfies readonly {
    id: string;
    label: string;
    authored: (lecture: MathLecture) => boolean;
}[];

export type LectureSectionId = (typeof LECTURE_SECTIONS)[number]["id"];

export function authoredLectureSections(lecture: MathLecture): Set<string> {
    return new Set(
        LECTURE_SECTIONS.filter((section) => section.authored(lecture)).map(
            (section) => section.id,
        ),
    );
}

export const LECTURE_SECTION_ORDER: Record<string, number> = Object.fromEntries(
    LECTURE_SECTIONS.map((section, index) => [section.id, index]),
);
