// The Coding Lab content contract — the 13 sections defined in
// docs/roadmap/codingLab.md, expressed as data. Every section beyond the
// identity fields is optional so a lab can be authored incrementally
// (an empty-but-labeled section is a valid intermediate state).

export interface LabLink {
    label: string;
    href: string;
    description?: string;
}

// External references may have no canonical URL (printed textbooks), so
// `href` is optional and the renderer falls back to plain text.
export interface LabResource {
    label: string;
    href?: string;
    note?: string;
}

/** 1. Overview */
export interface LabOverview {
    motivation: string;
    objectives: string[];
    prerequisites: LabLink[];
}

/** 2. Computational Problem */
export interface LabProblem {
    question: string;
    statement: string;
    difficulties: string[];
    naiveApproaches?: { approach: string; whyItFails: string }[];
    assumptions: string[];
}

/** 3. Mathematical Review */
export interface LabMathReview {
    summary: string;
    definitions: { term: string; formula: string; description: string }[];
    intuition: string[];
    inputs: string[];
    outputs: string[];
    assumptions: string[];
    mathClass?: LabLink;
}

/** 4. Algorithm Design */
export interface LabAlgorithm {
    summary: string;
    /** Flowchart stages, rendered top-to-bottom. */
    pipeline: string[];
    pseudocode: string;
    complexity: { time: string; space: string; note?: string };
}

/**
 * Makes a listing executable in the page (Pyodide, in a worker — see
 * `lib/pyodide/runtime.ts`).
 *
 * Every runnable listing in a lab shares one interpreter and one namespace,
 * because lab code is written to build on itself. `requires` is what makes that
 * dependency explicit: a learner who runs listing 3 first gets listings 1 and 2
 * executed for them, rather than a NameError.
 */
export interface RunnableSpec {
    /** ids of listings in this lab to execute first, in the order given. */
    requires?: string[];
    /**
     * Appended after the listing when run. Most listings only define
     * functions, so without this "Run" would produce no output at all.
     */
    demo?: string;
}

export interface CodeSample {
    id: string;
    caption: string;
    language: string;
    code: string;
    explanation?: string;
    runnable?: RunnableSpec;
}

/** 5. Implementation From Scratch */
export interface LabImplementation {
    summary: string;
    samples: CodeSample[];
    numericalNotes?: string[];
}

/** 6. Computational Intuition */
export interface LabIntuition {
    summary: string;
    /** Predict-then-check prompts: the question, and what actually happens. */
    probes: { question: string; expectation: string }[];
}

/* 7. Interactive Experimentation
   ------------------------------
   A control is authored twice over, and deliberately.

   `range` and `description` are prose: they are what the section renders while
   `status` is "planned", which is 23 of the 25 labs. A spec is written long
   before its widget exists, and "0 – 2 (standard deviations)" says more to a
   reader than a pair of numbers would.

   The fields below it are the machine-readable half, and they are optional
   here so that writing a spec stays cheap. `tests/content.test.ts` requires
   them once — and only once — `status` flips to "live", which is the point at
   which a control has to actually move. */
export interface InteractiveControl {
    id: string;
    label: string;
    kind: "slider" | "dropdown" | "checkbox" | "generator";
    /** Human-readable bounds, shown in the planned preview. */
    range?: string;
    description: string;

    /** Slider bounds. Required for a live slider. */
    min?: number;
    max?: number;
    step?: number;
    /**
     * A slider whose useful range spans orders of magnitude — entropy's sample
     * size runs 10 to 10,000, and a linear slider would spend nine tenths of
     * its travel above N = 1000 where nothing changes.
     */
    logarithmic?: boolean;

    /** Dropdown choices. Required for a live dropdown. */
    options?: { value: string; label: string }[];

    /**
     * Where the control starts. Required for every live control except a
     * generator, which has no state of its own.
     */
    initial?: number | string | boolean;
}

export interface InteractiveSpec {
    summary: string;
    controls: InteractiveControl[];
    visualizations: { title: string; description: string }[];
    readouts?: string[];
    /** "planned" renders the spec as a preview until the runtime ships. */
    status: "planned" | "live";
}

/** 8. Biomedical Dataset */
export interface LabDataset {
    name: string;
    modality: string;
    description: string;
    task: string;
    interpretation: string;
    sources?: LabResource[];
}

/** 9. Strengths and Limitations */
export interface LabAssessment {
    strengths: string[];
    limitations: string[];
    failureCases: { scenario: string; consequence: string }[];
}

/** 10. Exercises */
export type ExerciseKind =
    | "complete-the-code"
    | "modify"
    | "improve"
    | "compare"
    | "analyze"
    | "open-ended";

export interface LabExercise {
    id: string;
    kind: ExerciseKind;
    prompt: string;
    hint?: string;
}

/** 11. Next Learning Paths */
export interface LabNextPaths {
    mathClass: LabLink[];
    codingLabs: LabLink[];
    researchApplications: LabLink[];
}

/** 13. Supplementary Notes */
export interface LabNote {
    id: string;
    title: string;
    body: string[];
}

export interface CodingLab {
    id: string;
    /** Position within its domain — assigned in the domain's data.ts. */
    lab: number;
    title: string;
    href: string;
    summary: string;
    /** Only "available" labs get a route; "planned" ones list without a link. */
    status: "available" | "planned";
    level?: "Introductory" | "Intermediate" | "Advanced";
    language?: string;
    overview?: LabOverview;
    problem?: LabProblem;
    mathReview?: LabMathReview;
    algorithm?: LabAlgorithm;
    implementation?: LabImplementation;
    intuition?: LabIntuition;
    experiment?: InteractiveSpec;
    dataset?: LabDataset;
    assessment?: LabAssessment;
    exercises?: LabExercise[];
    nextPaths?: LabNextPaths;
    reading?: LabResource[];
    notes?: LabNote[];
}

// What a per-lab data file exports. `lab` numbering and `href` are derived
// from the domain's data.ts so routes and ordering can never drift.
export type LabDefinition = Omit<CodingLab, "lab" | "href">;

export interface CodingDomain {
    id: string;
    title: string;
    description: string;
    objective: string;
    href: string;
    labs: CodingLab[];
}
