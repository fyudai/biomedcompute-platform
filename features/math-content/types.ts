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
    /** One line — the lead on the lecture page, and its meta description. */
    summary?: string;

    foundations?: LectureFoundations;
    intuition?: LectureIntuition;
    visual?: LectureVisual;
    derivation?: LectureDerivation;
    keyIdeas?: LectureKeyIdeas;
    exercises?: LectureExercise[];
}

/* ---- The lecture's sections -------------------------------------------------
   The teaching half of `mathClass.md`'s 13 — §3, §4, §5, §6, §9, and §10 — at
   the altitude of a single idea. The framing half lives on the unit hub; see
   the table in §2 of `mathClassDevelopment.md`.

   `formula` fields hold LaTeX, rendered to static HTML on the server by
   `components/ui/Formula.tsx`. */

/** §3 Mathematical Foundations — the definitions the rest of it rests on. */
export interface LectureFoundations {
    summary: string;
    definitions: { term: string; formula?: string; description: string }[];
    notation?: { symbol: string; meaning: string }[];
    assumptions?: string[];
}

/** §4 Mathematical Intuition — what the notation actually says. */
export interface LectureIntuition {
    summary: string;
    questions: { question: string; answer: string }[];
    /** The roadmap's "what happens under extreme cases". */
    edgeCases?: { scenario: string; behaviour: string }[];
}

/**
 * §5 Visual Understanding.
 *
 * Prose only for now. `FigureSpec` and its renderer are Phase 3, gated on the
 * open question about how figures are specified — so a lecture can describe
 * what to picture, and cannot yet draw it.
 */
export interface LectureVisual {
    summary: string;
    /** What to look at in the figure, and what it means. */
    readingGuide: string[];
}

/** §6 Mathematical Derivations — optional depth, never the main line. */
export interface LectureDerivation {
    summary: string;
    steps: { formula: string; justification: string }[];
    identities?: { name: string; formula: string }[];
}

/** §9 Summary, at lecture scale. */
export interface LectureKeyIdeas {
    takeaways: string[];
    equations?: { formula: string; meaning: string }[];
}

/** §10 Exercises — understanding over calculation, per the design principles. */
export interface LectureExercise {
    id: string;
    kind: "conceptual" | "derivation" | "visual" | "parameter" | "thought";
    prompt: string;
    hint?: string;
    /** Behind a disclosure, never in the open. */
    answer?: string;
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

export interface MathLink {
    label: string;
    href: string;
    description?: string;
}

/* ---- The unit hub's sections ------------------------------------------------
   `docs/roadmap/mathClass.md` defines 13 sections for a mathematical unit, but
   they are not all at the same altitude: six of them teach one idea and belong
   to a lecture, and the rest frame a whole topic and belong here. The split is
   the table in §2 of `mathClassDevelopment.md`; `UNIT_SECTIONS` in
   `./sections.ts` is the half of it that renders on this page.

   Every field is optional so a unit can be authored a section at a time — an
   empty-but-labeled section is a valid state, exactly as it is for a lab.

   Deliberately no `formula` fields yet. The notation question (KaTeX vs.
   Unicode vs. MathML — Q4 in the roadmap) is unresolved, and a hub page can
   say what a unit is about without setting an equation. Lectures cannot, which
   is why that decision gates Phase 2 and not this one. */

/** §1 Overview — what this unit is, and what you should be able to do after. */
export interface UnitOverview {
    motivation: string;
    objectives: string[];
    prerequisites?: MathLink[];
}

/** §2 Why This Mathematics — the scientific question that produced the topic. */
export interface UnitRationale {
    summary: string;
    questions: { question: string; answer: string }[];
}

/** §7 Connections to Computational Methods — "how does this become code?" */
export interface UnitConnections {
    summary: string;
    methods: { name: string; description: string; lab?: MathLink }[];
}

/** §8 Biomedical Motivation — where the mathematics earns its place. */
export interface UnitBiomedical {
    summary: string;
    applications: { area: string; description: string }[];
}

/** §9 Summary — the conceptual picture a learner should leave with. */
export interface UnitSummary {
    keyIdeas: string[];
    misconceptions?: { claim: string; correction: string }[];
}

/**
 * §11 Next Learning Paths.
 *
 * The two pillar-level links (`features/math-content/links.ts`) render on every
 * unit regardless; these are the unit-specific destinations that go beside
 * them, and they are what turns 17 identical cards into real onward routes.
 */
export interface UnitNextPaths {
    codingLabs?: MathLink[];
    relatedUnits?: MathLink[];
    applications?: MathLink[];
}

export interface MathUnit {
    id: string;
    unit: number;
    title: string;
    href: string;
    objective: string;
    chapters: MathChapter[];
    /** §12 Further Reading and §13 Supplementary Notes. */
    resources?: MathResources;

    overview?: UnitOverview;
    rationale?: UnitRationale;
    connections?: UnitConnections;
    biomedical?: UnitBiomedical;
    summary?: UnitSummary;
    nextPaths?: UnitNextPaths;
}

/**
 * The authored half of a unit hub — everything except the unit's identity, its
 * chapters, and its resources.
 *
 * It is authored in the unit's own directory next to its chapters, and spread
 * into the unit by the category's data file, so a long body of prose does not
 * sit inside the list that defines the category's shape.
 */
export type UnitHub = Pick<
    MathUnit,
    | "overview"
    | "rationale"
    | "connections"
    | "biomedical"
    | "summary"
    | "nextPaths"
>;

export interface MathCategory {
    id: string;
    title: string;
    description: string;
    objective: string;
    href: string;
    units: MathUnit[];
}
