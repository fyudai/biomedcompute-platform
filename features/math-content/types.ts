/**
 * Whether a piece of content is authored and routable.
 *
 * The same contract the Coding Lab uses (`features/coding-content/types.ts`):
 * a "planned" lecture is listed everywhere it belongs in the curriculum but
 * never resolves to a page, so the navigation can describe the whole syllabus
 * without any of it 404ing.
 */
export type ContentStatus = "available" | "planned";

/**
 * A lecture as an author writes it.
 *
 * `status` is optional and defaults to "planned" (see `withLectureRoutes`)
 * because that is what all 218 lectures currently are, and what most of them
 * will be for a long time. Spelling it out on each one would trade a field
 * that never varies against the id, which always does. Authoring a lecture
 * means adding `status: "available"` — the case worth seeing in a diff.
 */
export interface LectureDefinition {
    /**
     * Unique within the *unit*, because it is the last segment of the
     * lecture's URL. Chapters group lectures on the page but do not appear in
     * the path — a lecture that moves to another chapter keeps its URL.
     */
    id: string;
    title: string;
    status?: ContentStatus;
}

/** A lecture as the registry serves it — `withLectureRoutes` adds the rest. */
export interface MathLecture extends LectureDefinition {
    status: ContentStatus;
    /** Sequential within the unit, across chapters. See `withLectureRoutes`. */
    lecture: number;
    href: string;
}

export interface ChapterDefinition {
    id: string;
    title: string;
    lectures: LectureDefinition[];
}

export interface MathChapter extends ChapterDefinition {
    lectures: MathLecture[];
}

export interface MathResource {
    label: string;
    href: string;
}

export interface MathResources {
    reading?: MathResource[];
    notes?: MathResource[];
}

export interface MathUnit {
    id: string;
    unit: number;
    title: string;
    href: string;
    objective: string;
    chapters: MathChapter[];
    resources?: MathResources;
}

export interface MathCategory {
    id: string;
    title: string;
    description: string;
    objective: string;
    href: string;
    units: MathUnit[];
}
