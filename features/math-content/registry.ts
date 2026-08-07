import { mathClassData } from "./data";
import type {
    MathCategory,
    MathChapter,
    MathLecture,
    MathUnit,
} from "./types";

// Single source of truth for resolving math-class routes from the content
// registry. Dynamic routes ([category] and [category]/[unit]) and every
// generated <Link href> read from here, so URLs and data can never drift.

export function getCategory(categoryId: string): MathCategory | undefined {
    return mathClassData.find((category) => category.id === categoryId);
}

export function getUnit(
    categoryId: string,
    unitId: string,
): { category: MathCategory; unit: MathUnit } | undefined {
    const category = getCategory(categoryId);
    const unit = category?.units.find((u) => u.id === unitId);
    return category && unit ? { category, unit } : undefined;
}

// Params for generateStaticParams — prerender every category and unit page.
export function categoryParams(): { category: string }[] {
    return mathClassData.map((category) => ({ category: category.id }));
}

export function unitParams(): { category: string; unit: string }[] {
    return mathClassData.flatMap((category) =>
        category.units.map((unit) => ({ category: category.id, unit: unit.id })),
    );
}

/** Every lecture of a unit, in reading order, chapter boundaries flattened. */
export function allLectures(unit: MathUnit): MathLecture[] {
    return unit.chapters.flatMap((chapter) => chapter.lectures);
}

/** Only the ones with content — the routable ones. */
export function availableLectures(unit: MathUnit): MathLecture[] {
    return allLectures(unit).filter(
        (lecture) => lecture.status === "available",
    );
}

/**
 * Resolves a lecture URL.
 *
 * Returns the chapter alongside it: the chapter is not in the path, but the
 * page shows it for context ("Chapter 2 · Matrices and Linear
 * Transformations"), and nothing else can recover it from the lecture alone.
 *
 * Planned lectures do not resolve, so the route 404s rather than rendering an
 * empty page — the same rule `getLab` applies.
 */
export function getLecture(
    categoryId: string,
    unitId: string,
    lectureId: string,
):
    | {
          category: MathCategory;
          unit: MathUnit;
          chapter: MathChapter;
          lecture: MathLecture;
      }
    | undefined {
    const found = getUnit(categoryId, unitId);
    if (!found) return undefined;

    for (const chapter of found.unit.chapters) {
        const lecture = chapter.lectures.find(
            (candidate) =>
                candidate.id === lectureId && candidate.status === "available",
        );
        if (lecture) {
            return { category: found.category, unit: found.unit, chapter, lecture };
        }
    }
    return undefined;
}

/**
 * The previous and next *available* lectures in the unit.
 *
 * Planned ones are skipped rather than rendered as dead ends, so while the
 * unit is being authored the chain runs between the lectures that exist. It
 * walks the unit rather than the chapter, matching how `lecture` is numbered.
 */
export function adjacentLectures(
    unit: MathUnit,
    lectureId: string,
): { prev?: MathLecture; next?: MathLecture } {
    const lectures = availableLectures(unit);
    const index = lectures.findIndex((lecture) => lecture.id === lectureId);
    if (index === -1) return {};

    return { prev: lectures[index - 1], next: lectures[index + 1] };
}

// Only lectures that actually have content get prerendered.
export function lectureParams(): {
    category: string;
    unit: string;
    lecture: string;
}[] {
    return mathClassData.flatMap((category) =>
        category.units.flatMap((unit) =>
            availableLectures(unit).map((lecture) => ({
                category: category.id,
                unit: unit.id,
                lecture: lecture.id,
            })),
        ),
    );
}
