import type { ChapterDefinition, MathChapter } from "./types";

/**
 * Fills in every lecture's derived fields — `status`, `lecture` number, and
 * `href` — from the unit that owns it.
 *
 * Called once per category, inside the same `.map()` that derives each unit's
 * own `href`, so a lecture URL is built by extending the unit URL rather than
 * from a second copy of the path shape. The Coding Lab derives its lab hrefs
 * the same way, from a `DOMAIN` constant in the domain's data file: neither
 * imports `features/navigation/routes.ts`, because that module reads both
 * registries and importing it from inside one would be a cycle.
 * `tests/content.test.ts` asserts the derived href matches `mathLecturePath()`
 * instead of trusting that the two agree.
 *
 * Numbering runs across the whole unit rather than restarting per chapter.
 * It is what "Lecture 7 of 15" counts and what prev/next will traverse, so a
 * chapter is a grouping label and not a numbering namespace — which is also
 * why this cannot be done chapter by chapter, and why it is one helper rather
 * than an inline map in each of the 17 unit files.
 */
export function withLectureRoutes(
    unitHref: string,
    chapters: ChapterDefinition[],
): MathChapter[] {
    let number = 0;

    return chapters.map((chapter) => ({
        ...chapter,
        lectures: chapter.lectures.map((lecture) => ({
            ...lecture,
            status: lecture.status ?? "planned",
            lecture: (number += 1),
            href: `${unitHref}/${lecture.id}`,
        })),
    }));
}
