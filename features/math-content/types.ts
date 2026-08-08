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

/* ---- Figures ----------------------------------------------------------------
   A small closed set of declarative kinds, rendered to themed SVG on the
   server. Two of them so far — see §13 of `mathClassDevelopment.md` for the
   survey of all 218 lectures that chose which two, and the argument for
   growing the set one kind at a time rather than designing a figure language.

   Point data is literal numbers. Curves are produced by `lib/figure/samples.ts`
   at module load, so an author writes a function and never a parser. */

export interface FigurePoint {
    x: number;
    y: number;
    /** Drawn beside the point. Identity is never carried by colour alone. */
    label?: string;
}

/** One line on a plot, or one group of points on a scatter. */
export interface FigureSeries {
    label: string;
    points: FigurePoint[];
    /** A reference line, an asymptote, a bound — anything not measured. */
    dashed?: boolean;
}

interface FigureBase {
    /** Shown under the figure. */
    caption: string;
    /**
     * The text alternative, read by screen readers in place of the drawing.
     * Required, not optional: a figure nobody can read is worse than the
     * prose it replaced.
     */
    description: string;
    xLabel: string;
    yLabel: string;
}

/** Curves over a continuous domain. The largest family in the survey. */
export interface PlotFigure extends FigureBase {
    kind: "plot";
    series: FigureSeries[];
}

/** Point clouds — samples in a feature space, embeddings, residuals. */
export interface ScatterFigure extends FigureBase {
    kind: "scatter";
    groups: FigureSeries[];
    /** Straight lines drawn over the points: a distance, an axis, a fit. */
    segments?: {
        from: FigurePoint;
        to: FigurePoint;
        label?: string;
        dashed?: boolean;
    }[];
}

/**
 * Discrete magnitudes over named categories — a probability mass function, a
 * scree plot, a histogram whose bins are authored rather than computed.
 *
 * Categories are strings, not numbers, which is the whole difference from a
 * plot: the axis has no distance on it, so nothing may be interpolated between
 * two bars and the order is the author's rather than the data's.
 */
export interface BarFigure extends FigureBase {
    kind: "bar";
    /** One label per category, in display order. */
    categories: string[];
    /** One entry per measure; `values` runs parallel to `categories`. */
    series: { label: string; values: number[] }[];
    /**
     * A curve over the same categories and the same axis — a running total, a
     * ceiling, a fitted trend.
     *
     * A line and not a fourth bar, because it answers a different kind of
     * question. A bar's height is a magnitude *at* a category; a cumulative
     * share is a total *through* it, and drawing the two in the same form
     * invites reading them as comparable quantities. It shares the y axis, so
     * this is not a dual-axis chart — those are never correct.
     */
    line?: { label: string; values: number[] };
}

/**
 * A grid of cells — component loadings, an adjacency matrix, a confusion
 * matrix, a spectrogram.
 *
 * The third-largest deferred family in the §13 survey, and the one the Coding
 * Lab's PCA widget asked for first.
 */
export interface HeatmapFigure extends FigureBase {
    kind: "heatmap";
    rows: string[];
    columns: string[];
    /** `values[row][column]`, parallel to `rows` and `columns`. */
    values: number[][];
    /**
     * How the colour ramp is anchored.
     *
     * "diverging" (the default) centres it at zero and gives the two signs
     * opposing hues — right for loadings, correlations, residuals, anything
     * where the sign is a fact about the data rather than an artefact of where
     * the scale starts. "sequential" runs one hue from zero to the maximum,
     * for magnitudes that have no negative half.
     */
    scale?: "diverging" | "sequential";
}

export type FigureSpec = PlotFigure | ScatterFigure | BarFigure | HeatmapFigure;

/** Every kind a renderer exists for — the checker asserts nothing else. */
export const FIGURE_KINDS = ["plot", "scatter", "bar", "heatmap"] as const;

/**
 * §5 Visual Understanding.
 *
 * `readingGuide` is not redundant with the figures: it is what to look *for*,
 * and it stays useful when the figure is unavailable — which is why it also
 * carries the section when `figures` is empty.
 */
export interface LectureVisual {
    summary: string;
    /** What to look at in the figure, and what it means. */
    readingGuide: string[];
    figures?: FigureSpec[];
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
