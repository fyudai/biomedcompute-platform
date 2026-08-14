import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";

import katex from "katex";

import {
    allRoutes,
    codingDomainPath,
    codingLabPath,
    mathCategoryPath,
    mathLecturePath,
    mathUnitPath,
} from "@/features/navigation/routes";
import { mathClassData } from "@/features/math-content/data";
import {
    authoredLectureSections,
    authoredSections as authoredUnitSections,
    LECTURE_SECTIONS,
    UNIT_SECTIONS,
} from "@/features/math-content/sections";
import {
    allLectures,
    availableLectures,
} from "@/features/math-content/registry";
import { nextLearningPaths } from "@/features/math-content/links";
import { codingLabsData } from "@/features/coding-content/data";
import { EXPERIMENTS } from "@/features/coding-content/experiment";
import { defaultNextPaths } from "@/features/coding-content/links";
import {
    codingLabsPillar,
    journalClubPillar,
    researchApplicationsPillar,
} from "@/features/pillars/data";
import {
    footerSections,
    frameworks,
    liveLabs,
    navLinks,
} from "@/features/landing/data";
import { aboutPaths } from "@/features/about/data";
import { pillarApproaches } from "@/features/approach/data";
import { researchApplicationTopics } from "@/features/content/data/applicationData";

import type { CodingLab, CodeSample } from "@/features/coding-content/types";
import {
    FIGURE_KINDS,
    type FigurePoint,
    type FigureSpec,
} from "@/features/math-content/types";

/* ---------------------------------------------------------------------------
   The content model is plain TypeScript data, and the compiler already proves
   it is well *typed*. What it cannot prove is that the data is well *formed*:
   that a derived `href` matches the route it claims, that a `requires` id
   names a listing that exists, that an authored link lands somewhere real.

   Those are exactly the mistakes authoring produces, and there are 24 more
   labs and 19 math units to author. Hence a checker rather than a test suite —
   it reads the registries the way the app does and asserts the invariants the
   roadmap relies on.
   --------------------------------------------------------------------------- */

const ROOT = new URL("../", import.meta.url);
const ROUTES = allRoutes();
const ROUTE_PATHS = new Set(ROUTES.map((route) => route.path));

/** Every duplicate in `values`, so a failure names all of them at once. */
function duplicates(values: string[]): string[] {
    const seen = new Set<string>();
    const repeated = new Set<string>();
    for (const value of values) {
        if (seen.has(value)) repeated.add(value);
        seen.add(value);
    }
    return [...repeated];
}

/* ---- Route inventory ---------------------------------------------------- */

/**
 * The route patterns Next will actually serve, read off the filesystem:
 * every `page.tsx` under `app/`, with route-group segments dropped and
 * `[param]` turned into a wildcard.
 *
 * This is what keeps `allRoutes()` honest. It is hand-written URL shapes, and
 * without this check a sitemap could advertise a path that 404s — or miss a
 * whole route family — and nothing would notice.
 */
function routePatterns(): RegExp[] {
    const patterns: RegExp[] = [];

    function walk(directory: URL, segments: string[]) {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
            if (entry.isDirectory()) {
                // "(site)" is a route group: it organises files, not URLs.
                const isGroup = /^\(.*\)$/.test(entry.name);
                walk(new URL(`${entry.name}/`, directory), [
                    ...segments,
                    ...(isGroup ? [] : [entry.name]),
                ]);
            } else if (entry.name === "page.tsx") {
                const source = segments
                    .map((segment) =>
                        /^\[.*\]$/.test(segment) ? "[^/]+" : segment,
                    )
                    .join("/");
                patterns.push(new RegExp(`^/${source}$`));
            }
        }
    }

    walk(new URL("app/", ROOT), []);
    return patterns;
}

describe("route inventory", () => {
    const patterns = routePatterns();

    it("lists no route twice", () => {
        assert.deepEqual(duplicates(ROUTES.map((route) => route.path)), []);
    });

    it("only lists paths a page.tsx can serve", () => {
        for (const route of ROUTES) {
            assert.ok(
                patterns.some((pattern) => pattern.test(route.path)),
                `${route.path} matches no page.tsx under app/`,
            );
        }
    });

    it("covers every page.tsx in the app", () => {
        for (const pattern of patterns) {
            assert.ok(
                ROUTES.some((route) => pattern.test(route.path)),
                `no route in allRoutes() matches ${pattern} — a page exists that the sitemap never mentions`,
            );
        }
    });
});

/* ---- Math Class registry ------------------------------------------------ */

describe("math registry", () => {
    it("has unique ids at every level", () => {
        assert.deepEqual(
            duplicates(mathClassData.map((category) => category.id)),
            [],
            "duplicate category id",
        );

        for (const category of mathClassData) {
            assert.deepEqual(
                duplicates(category.units.map((unit) => unit.id)),
                [],
                `duplicate unit id in ${category.id}`,
            );

            for (const unit of category.units) {
                assert.deepEqual(
                    duplicates(unit.chapters.map((chapter) => chapter.id)),
                    [],
                    `duplicate chapter id in ${unit.href}`,
                );

                // Unit-wide, not per chapter: a lecture id is the last
                // segment of its URL and chapters are not in the path, so two
                // chapters of the same unit cannot both hold an "overview".
                // This is what the Phase 0 id migration exists to satisfy —
                // before it, every chapter numbered its lectures l1..l4 and
                // the unit held four of each.
                assert.deepEqual(
                    duplicates(
                        unit.chapters.flatMap((chapter) =>
                            chapter.lectures.map((lecture) => lecture.id),
                        ),
                    ),
                    [],
                    `duplicate lecture id in ${unit.href}`,
                );
            }
        }
    });

    it("derives href from ids", () => {
        for (const category of mathClassData) {
            assert.equal(category.href, mathCategoryPath(category.id));
            for (const unit of category.units) {
                assert.equal(
                    unit.href,
                    mathUnitPath(category.id, unit.id),
                    `unit ${unit.id} in ${category.id}`,
                );

                // `withLectureRoutes` builds these by extending `unit.href`
                // rather than from the path shape, precisely so it does not
                // import this module. This is the check that keeps the two
                // honest.
                for (const chapter of unit.chapters) {
                    for (const lecture of chapter.lectures) {
                        assert.equal(
                            lecture.href,
                            mathLecturePath(category.id, unit.id, lecture.id),
                            `lecture ${lecture.id} in ${unit.href}`,
                        );
                    }
                }
            }
        }
    });

    it("numbers units sequentially from 1", () => {
        for (const category of mathClassData) {
            assert.deepEqual(
                category.units.map((unit) => unit.unit),
                category.units.map((_, index) => index + 1),
                `unit numbering in ${category.id}`,
            );
        }
    });

    it("numbers lectures sequentially across the whole unit", () => {
        for (const category of mathClassData) {
            for (const unit of category.units) {
                // Across chapters, not within them: the number is what
                // "Lecture 7 of 15" counts and what prev/next will walk, so a
                // chapter break must not restart it.
                const numbers = unit.chapters.flatMap((chapter) =>
                    chapter.lectures.map((lecture) => lecture.lecture),
                );

                assert.deepEqual(
                    numbers,
                    numbers.map((_, index) => index + 1),
                    `lecture numbering in ${unit.href}`,
                );
            }
        }
    });

    it("has unique section ids", () => {
        assert.deepEqual(
            duplicates(UNIT_SECTIONS.map((section) => section.id)),
            [],
            "duplicate unit section id — these are anchor targets",
        );
    });

    it("never authors an empty hub section", () => {
        // A section that exists but carries an empty list renders as a labeled
        // heading with nothing under it — strictly worse than omitting the
        // field, which renders the honest "Not yet authored." stand-in. This
        // catches the half-authored state where a field was added before its
        // content was written.
        for (const category of mathClassData) {
            for (const unit of category.units) {
                const lists: [string, unknown[] | undefined][] = [
                    ["overview.objectives", unit.overview?.objectives],
                    ["rationale.questions", unit.rationale?.questions],
                    ["connections.methods", unit.connections?.methods],
                    ["biomedical.applications", unit.biomedical?.applications],
                    ["summary.keyIdeas", unit.summary?.keyIdeas],
                ];

                for (const [name, list] of lists) {
                    if (list === undefined) continue;
                    assert.ok(
                        list.length > 0,
                        `${unit.href}: ${name} is authored but empty`,
                    );
                }
            }
        }
    });

    it("agrees with authoredSections about what is authored", () => {
        for (const category of mathClassData) {
            for (const unit of category.units) {
                const authored = authoredUnitSections(unit);

                assert.equal(
                    authored.has("overview"),
                    Boolean(unit.overview),
                    `${unit.href}: overview`,
                );
                // Always true for a unit with chapters, and every unit has
                // some — a syllabus is the one section that cannot be missing.
                assert.ok(authored.has("syllabus"), `${unit.href}: syllabus`);
                assert.ok(authored.has("next-paths"), `${unit.href}: next-paths`);
            }
        }
    });

    it("has unique lecture section ids", () => {
        assert.deepEqual(
            duplicates(LECTURE_SECTIONS.map((section) => section.id)),
            [],
            "duplicate lecture section id — these are anchor targets",
        );
    });

    it("gives every available lecture some content", () => {
        for (const category of mathClassData) {
            for (const unit of category.units) {
                for (const lecture of availableLectures(unit)) {
                    assert.ok(
                        authoredLectureSections(lecture).size > 0,
                        `${lecture.href} is available but has no authored section — it would render six empty cards`,
                    );
                }
            }
        }
    });

    it("gives every exercise a unique id within its lecture", () => {
        for (const category of mathClassData) {
            for (const unit of category.units) {
                for (const lecture of allLectures(unit)) {
                    assert.deepEqual(
                        duplicates(
                            (lecture.exercises ?? []).map(
                                (exercise) => exercise.id,
                            ),
                        ),
                        [],
                        // They are anchor targets on the lecture page.
                        `duplicate exercise id in ${lecture.href}`,
                    );
                }
            }
        }
    });

    it("gives every lecture a status", () => {
        for (const category of mathClassData) {
            for (const unit of category.units) {
                for (const chapter of unit.chapters) {
                    for (const lecture of chapter.lectures) {
                        // The authored shape leaves `status` optional and
                        // `withLectureRoutes` fills it in. A lecture that
                        // reached the registry without one means the helper
                        // was skipped for that unit.
                        assert.ok(
                            lecture.status === "available" ||
                                lecture.status === "planned",
                            `lecture ${lecture.id} in ${unit.href} has status ${lecture.status}`,
                        );
                    }
                }
            }
        }
    });
});

/* ---- Coding Lab registry ------------------------------------------------ */

describe("coding registry", () => {
    it("has unique domain and lab ids", () => {
        assert.deepEqual(
            duplicates(codingLabsData.map((domain) => domain.id)),
            [],
            "duplicate domain id",
        );

        for (const domain of codingLabsData) {
            assert.deepEqual(
                duplicates(domain.labs.map((lab) => lab.id)),
                [],
                `duplicate lab id in ${domain.id}`,
            );
        }
    });

    it("derives href from ids", () => {
        for (const domain of codingLabsData) {
            assert.equal(domain.href, codingDomainPath(domain.id));
            for (const lab of domain.labs) {
                assert.equal(
                    lab.href,
                    codingLabPath(domain.id, lab.id),
                    `lab ${lab.id} in ${domain.id}`,
                );
            }
        }
    });

    it("numbers labs sequentially from 1", () => {
        for (const domain of codingLabsData) {
            assert.deepEqual(
                domain.labs.map((lab) => lab.lab),
                domain.labs.map((_, index) => index + 1),
                `lab numbering in ${domain.id}`,
            );
        }
    });

    it("gives every available lab a route and some content", () => {
        for (const lab of everyLab()) {
            if (lab.status !== "available") continue;
            assert.ok(
                ROUTE_PATHS.has(lab.href),
                `${lab.href} is available but not routable`,
            );
            // "Empty but labeled" is a valid section state; an available lab
            // with no sections at all is not — it would render as thirteen
            // stand-ins.
            assert.ok(
                lab.overview,
                `${lab.href} is available but has no overview`,
            );
        }
    });

    it("has unique ids within each lab", () => {
        for (const lab of everyLab()) {
            assert.deepEqual(
                duplicates(
                    (lab.implementation?.samples ?? []).map(
                        (sample) => sample.id,
                    ),
                ),
                [],
                `duplicate code sample id in ${lab.href}`,
            );
            assert.deepEqual(
                duplicates((lab.exercises ?? []).map((item) => item.id)),
                [],
                `duplicate exercise id in ${lab.href}`,
            );
            assert.deepEqual(
                duplicates((lab.notes ?? []).map((note) => note.id)),
                [],
                `duplicate note id in ${lab.href}`,
            );
        }
    });
});

function everyLab(): CodingLab[] {
    return codingLabsData.flatMap((domain) => domain.labs);
}

/* ---- Runnable listings -------------------------------------------------- */

describe("runnable listings", () => {
    for (const lab of everyLab()) {
        const samples = lab.implementation?.samples ?? [];
        const runnable = samples.filter((sample) => sample.runnable);
        if (runnable.length === 0) continue;

        const byId = new Map(samples.map((sample) => [sample.id, sample]));
        const position = new Map(
            samples.map((sample, index) => [sample.id, index]),
        );

        describe(lab.href, () => {
            it("requires only listings that exist, earlier, and run", () => {
                for (const sample of runnable) {
                    for (const id of sample.runnable?.requires ?? []) {
                        assert.notEqual(
                            id,
                            sample.id,
                            `${sample.id} requires itself`,
                        );
                        const dependency = byId.get(id);
                        assert.ok(
                            dependency,
                            `${sample.id} requires "${id}", which is not a listing in this lab`,
                        );
                        assert.ok(
                            dependency.runnable,
                            `${sample.id} requires "${id}", which is not runnable`,
                        );
                        assert.ok(
                            position.get(id)! < position.get(sample.id)!,
                            `${sample.id} requires "${id}", which comes later in the lab`,
                        );
                    }
                }
            });

            /**
             * `PythonRuntime` resolves `requires` one level deep — it runs the
             * ids a listing names, and does not look at what *those* listings
             * require. So a listing has to name its whole transitive closure
             * or the learner gets a NameError on the first click.
             *
             * If the runtime is ever made to resolve dependencies
             * transitively, this check becomes optional rather than wrong.
             */
            it("names its transitive dependencies explicitly", () => {
                for (const sample of runnable) {
                    const declared = new Set(sample.runnable?.requires ?? []);
                    for (const id of declared) {
                        for (const inherited of byId.get(id)?.runnable
                            ?.requires ?? []) {
                            assert.ok(
                                declared.has(inherited),
                                `${sample.id} requires "${id}", which requires "${inherited}" — add "${inherited}" to ${sample.id}'s requires, the runtime does not resolve them transitively`,
                            );
                        }
                    }
                }
            });

            it("gives every runnable listing something to print", () => {
                for (const sample of runnable) {
                    assert.ok(
                        sample.runnable?.demo || runsOnItsOwn(sample),
                        `${sample.id} is runnable but has no demo — pressing Run would print nothing`,
                    );
                }
            });
        });
    }
});

// A listing made only of `def`/`class`/`import` produces no output on its own,
// which is what `demo` exists for. One that already executes a statement at
// module level does not need one.
function runsOnItsOwn(sample: CodeSample): boolean {
    return sample.code
        .split("\n")
        .some(
            (line) =>
                /^\S/.test(line) &&
                !/^(def |class |import |from |#|@)/.test(line),
        );
}

/* ---- Links -------------------------------------------------------------- */

/**
 * Every `href` reachable from a content tree, with one exclusion: anything
 * under an object marked `status: "planned"`.
 *
 * That exclusion is the roadmap's rule, not a convenience. A planned lab or
 * topic carries an `href` for a route that deliberately does not exist yet —
 * it is listed *without* a link precisely so it cannot dead-end a visitor.
 * What is available has to resolve.
 *
 * The rule is keyed on the value, so it also skips a planned `InteractiveSpec`.
 * That is harmless while the spec carries no links; if it ever gains any, this
 * is the place that has to learn the difference.
 */
function* hrefsIn(value: unknown): Generator<string> {
    if (Array.isArray(value)) {
        for (const item of value) yield* hrefsIn(item);
        return;
    }
    if (value === null || typeof value !== "object") return;

    const record = value as Record<string, unknown>;
    if (record.status === "planned") return;

    for (const [key, child] of Object.entries(record)) {
        if (key === "href" && typeof child === "string") {
            yield child;
        } else {
            yield* hrefsIn(child);
        }
    }
}

const CONTENT_SOURCES: Record<string, unknown> = {
    "math registry": mathClassData,
    "coding registry": codingLabsData,
    "math next-learning links": nextLearningPaths,
    "coding next-path fallbacks": defaultNextPaths,
    "coding labs pillar": codingLabsPillar,
    "research applications pillar": researchApplicationsPillar,
    "journal club pillar": journalClubPillar,
    "primary nav": navLinks,
    footer: footerSections,
    "landing frameworks": frameworks,
    "landing live labs": liveLabs,
    "about paths": aboutPaths,
    "pillar approaches": pillarApproaches,
};

/* ---- Notation ------------------------------------------------------------ */

/** Every `formula` string anywhere in `value`, at any depth. */
function* formulasIn(value: unknown): Generator<string> {
    if (Array.isArray(value)) {
        for (const item of value) yield* formulasIn(item);
        return;
    }
    if (value === null || typeof value !== "object") return;

    for (const [key, child] of Object.entries(value)) {
        if (
            (key === "formula" || key === "symbol") &&
            typeof child === "string"
        ) {
            yield child;
        } else {
            yield* formulasIn(child);
        }
    }
}

describe("live experiments", () => {
    /* A spec is prose until `status` flips to "live", at which point its
       controls have to actually move. These are the fields the widget reads and
       cannot invent: without them a slider has no bounds, a dropdown has no
       choices, and nothing has a starting value. The checker asks for them only
       once they are needed, so authoring a planned spec stays cheap. */
    const live = codingLabsData.flatMap((domain) =>
        domain.labs
            .filter((lab) => lab.experiment?.status === "live")
            .map((lab) => ({ href: lab.href, experiment: lab.experiment! })),
    );

    it("gives every live control a starting value", () => {
        for (const { href, experiment } of live) {
            for (const control of experiment.controls) {
                // A generator has no state of its own — it bumps the seed.
                if (control.kind === "generator") continue;
                assert.notEqual(
                    control.initial,
                    undefined,
                    `${href}: control "${control.id}" is live with no initial value`,
                );
            }
        }
    });

    it("gives every live slider numeric bounds it can move between", () => {
        for (const { href, experiment } of live) {
            for (const control of experiment.controls) {
                if (control.kind !== "slider") continue;
                const { min, max, initial } = control;

                assert.ok(
                    typeof min === "number" && typeof max === "number",
                    `${href}: slider "${control.id}" has no min/max`,
                );
                assert.ok(
                    min < max,
                    `${href}: slider "${control.id}" has min ${min} ≥ max ${max}`,
                );
                assert.ok(
                    typeof initial === "number" && initial >= min && initial <= max,
                    `${href}: slider "${control.id}" starts at ${initial}, outside [${min}, ${max}]`,
                );
                // A log slider maps through log10, which is undefined at zero
                // and imaginary below it.
                if (control.logarithmic) {
                    assert.ok(
                        min > 0,
                        `${href}: logarithmic slider "${control.id}" starts at ${min}`,
                    );
                }
            }
        }
    });

    it("gives every live dropdown choices, including the one it starts on", () => {
        for (const { href, experiment } of live) {
            for (const control of experiment.controls) {
                if (control.kind !== "dropdown") continue;
                const options = control.options ?? [];

                assert.ok(
                    options.length >= 2,
                    `${href}: dropdown "${control.id}" has ${options.length} options`,
                );
                assert.ok(
                    options.some((option) => option.value === control.initial),
                    `${href}: dropdown "${control.id}" starts on "${control.initial}", which is not one of its options`,
                );
            }
        }
    });

    it("has a module registered for every live experiment", () => {
        // The widget looks its lab up by `<domain>/<lab>`; a live spec with no
        // entry renders an error where the figures should be.
        for (const domain of codingLabsData) {
            for (const lab of domain.labs) {
                if (lab.experiment?.status !== "live") continue;
                assert.ok(
                    EXPERIMENTS[`${domain.id}/${lab.id}`],
                    `${lab.href}: live, but no entry in EXPERIMENTS`,
                );
            }
        }
    });
});

describe("notation", () => {
    // `components/ui/Formula.tsx` renders with `throwOnError`, so malformed
    // LaTeX fails the build rather than printing red error text mid-lecture.
    // This is the same check, run earlier and with a message that names the
    // offending source — a failing `npm test` is cheaper than a failing build.
    it("renders every formula in the registry", () => {
        const formulas = [...formulasIn(mathClassData)];

        assert.ok(
            formulas.length > 0,
            "found no formulas at all — the walker is not reaching the content",
        );

        for (const tex of formulas) {
            assert.doesNotThrow(
                () => katex.renderToString(tex, { throwOnError: true }),
                `KaTeX cannot parse: ${tex}`,
            );
        }
    });
});

/* ---- Figures ------------------------------------------------------------- */

/** Every `FigureSpec` in the registry, with the lecture it belongs to. */
function figures(): { lecture: string; figure: FigureSpec }[] {
    const found: { lecture: string; figure: FigureSpec }[] = [];
    for (const category of mathClassData) {
        for (const unit of category.units) {
            for (const lecture of allLectures(unit)) {
                for (const figure of lecture.visual?.figures ?? []) {
                    found.push({ lecture: lecture.href, figure });
                }
            }
        }
    }
    return found;
}

/**
 * Every number a figure will try to put on screen, whatever its kind.
 *
 * The exhaustive switch is deliberate: a new kind whose data this does not know
 * how to reach is a type error here, so it cannot quietly skip the finiteness
 * check below by being unrecognised.
 */
function numbersOf(figure: FigureSpec): number[] {
    switch (figure.kind) {
        case "plot":
        case "scatter": {
            const series = figure.kind === "plot" ? figure.series : figure.groups;
            const points: FigurePoint[] = [
                ...series.flatMap((s) => s.points),
                ...(figure.kind === "scatter"
                    ? (figure.segments ?? []).flatMap((s) => [s.from, s.to])
                    : []),
            ];
            return points.flatMap((point) => [point.x, point.y]);
        }
        case "bar":
            return [
                ...figure.series.flatMap((s) => s.values),
                ...(figure.line?.values ?? []),
            ];
        case "heatmap":
            return figure.values.flat();
        default: {
            const exhaustive: never = figure;
            return exhaustive;
        }
    }
}

/**
 * How many colour slots a figure consumes.
 *
 * `null` for kinds that do not encode identity with colour at all — a heatmap
 * spends colour on magnitude and has a ramp instead of a palette, so the
 * three-slot rule simply does not apply to it.
 */
function seriesCount(figure: FigureSpec): number | null {
    switch (figure.kind) {
        case "plot":
            return figure.series.length;
        case "scatter":
            return figure.groups.length;
        case "bar":
            // The overlaid curve takes a colour slot like any other series.
            return figure.series.length + (figure.line ? 1 : 0);
        case "heatmap":
            return null;
    }
}

describe("figures", () => {
    it("only uses kinds a renderer exists for", () => {
        for (const { lecture, figure } of figures()) {
            assert.ok(
                (FIGURE_KINDS as readonly string[]).includes(figure.kind),
                `${lecture}: figure kind "${figure.kind}" has no renderer`,
            );
        }
    });

    it("plots only finite numbers", () => {
        // `samples()` already throws on a non-finite result, but a figure can
        // also be authored point by point, and NaN would silently produce a
        // path with "NaN" in its `d` attribute — an invisible curve rather
        // than an error.
        for (const { lecture, figure } of figures()) {
            for (const value of numbersOf(figure)) {
                assert.ok(
                    Number.isFinite(value),
                    `${lecture}: non-finite value ${value} in "${figure.caption}"`,
                );
            }
        }
    });

    it("stays within the three series slots", () => {
        // There are three `--figure-*` vars. A fourth series would index past
        // the end of SERIES_COLOR and render with no stroke at all.
        for (const { lecture, figure } of figures()) {
            const count = seriesCount(figure);
            if (count === null) continue;
            assert.ok(
                count >= 1 && count <= 3,
                `${lecture}: "${figure.caption}" has ${count} series; the palette has 3 slots — facet it or split the figure`,
            );
        }
    });

    it("keeps categorical data parallel to its labels", () => {
        // Bars and cells are addressed by index against a separate list of
        // names, so a mismatch is not a type error — it is a bar with no label
        // or a label with no bar, and it renders without complaint.
        for (const { lecture, figure } of figures()) {
            if (figure.kind === "bar") {
                const bands = [
                    ...figure.series,
                    ...(figure.line ? [figure.line] : []),
                ];
                for (const series of bands) {
                    assert.equal(
                        series.values.length,
                        figure.categories.length,
                        `${lecture}: "${figure.caption}" series "${series.label}" has ${series.values.length} values for ${figure.categories.length} categories`,
                    );
                }
            }

            if (figure.kind === "heatmap") {
                assert.equal(
                    figure.values.length,
                    figure.rows.length,
                    `${lecture}: "${figure.caption}" has ${figure.values.length} value rows for ${figure.rows.length} row labels`,
                );
                figure.values.forEach((row, index) => {
                    assert.equal(
                        row.length,
                        figure.columns.length,
                        `${lecture}: "${figure.caption}" row ${index} has ${row.length} cells for ${figure.columns.length} column labels`,
                    );
                });
            }
        }
    });

    it("gives every figure a text alternative and a caption", () => {
        for (const { lecture, figure } of figures()) {
            assert.ok(
                figure.caption.trim().length > 0,
                `${lecture}: a figure has an empty caption`,
            );
            // This is what a screen reader gets instead of the drawing, so an
            // empty one is a figure that is simply missing for some readers.
            assert.ok(
                figure.description.trim().length > 20,
                `${lecture}: "${figure.caption}" has no usable description`,
            );
        }
    });

    it("has enough points to draw", () => {
        for (const { lecture, figure } of figures()) {
            if (figure.kind === "plot" || figure.kind === "scatter") {
                const series =
                    figure.kind === "plot" ? figure.series : figure.groups;
                for (const entry of series) {
                    assert.ok(
                        entry.points.length >= (figure.kind === "plot" ? 2 : 1),
                        `${lecture}: series "${entry.label}" in "${figure.caption}" has ${entry.points.length} points`,
                    );
                }
            }

            if (figure.kind === "bar") {
                assert.ok(
                    figure.categories.length >= 1 && figure.series.length >= 1,
                    `${lecture}: "${figure.caption}" has no bars to draw`,
                );
            }

            if (figure.kind === "heatmap") {
                assert.ok(
                    figure.rows.length >= 1 && figure.columns.length >= 1,
                    `${lecture}: "${figure.caption}" has no cells to draw`,
                );
            }
        }
    });
});

describe("links", () => {
    for (const [name, source] of Object.entries(CONTENT_SOURCES)) {
        const hrefs = [...hrefsIn(source)];

        it(`${name}: internal links resolve to real routes`, () => {
            for (const href of hrefs) {
                if (!href.startsWith("/") && !href.startsWith("#")) continue;
                // "/#vision" and "/about#team" are a route plus a fragment.
                const path = href.split("#")[0] || "/";
                assert.ok(
                    ROUTE_PATHS.has(path),
                    `${name}: "${href}" points at ${path}, which is not a route`,
                );
            }
        });

        it(`${name}: external links are absolute URLs`, () => {
            for (const href of hrefs) {
                if (href.startsWith("/") || href.startsWith("#")) continue;
                assert.doesNotThrow(
                    () => new URL(href),
                    `${name}: "${href}" is neither a site path nor an absolute URL`,
                );
            }
        });
    }

    // `ApproachGroups` keys its cards on this id, on both the landing page
    // and /about.
    it("gives every approach a unique id", () => {
        assert.deepEqual(
            duplicates(pillarApproaches.map((entry) => entry.id)),
            [],
            "duplicate approach id",
        );
    });

    it("links every available topic card to a real route", () => {
        const pillars = [
            codingLabsPillar,
            researchApplicationsPillar,
            journalClubPillar,
        ];
        for (const pillar of pillars) {
            for (const topic of pillar.topics) {
                if (topic.status !== "available") continue;
                assert.ok(
                    ROUTE_PATHS.has(topic.href),
                    `${pillar.slug}: topic "${topic.id}" is available but ${topic.href} is not a route`,
                );
            }
        }
    });
});

/* ---- Curriculum documents ------------------------------------------------
   `docs/curriculum/` states the syllabus at an altitude the data cannot be read
   at — 218 lectures across 21 directories are not a curriculum anyone can see
   the shape of — and holds the cross-pillar map that only two authored unit
   hubs have committed to data so far.

   That makes it a second description of the same thing, and a second
   description drifts: a unit gets added, a lab gets renamed, and the document
   quietly becomes fiction. Rule 1 of `docs/curriculum/README.md` is what makes
   the drift detectable — every entry carries its registry id in backticks —
   and this is the half that makes it fail loudly.

   Both directions matter, and they catch different mistakes. A document citing
   an id the registry does not have is a typo or a rename nobody followed
   through. A registry id no document mentions is a piece of curriculum that
   was added to the data and never planned — no chapter, no cross-links, no
   place in the map.
   -------------------------------------------------------------------------- */

const CURRICULUM_DIR = new URL("docs/curriculum/", ROOT);

/**
 * Ids `docs/curriculum/` must name, each mapped to what it is so a failure can
 * say which piece of curriculum went undocumented.
 *
 * **Lecture ids are deliberately absent.** Rule 2 of
 * `docs/curriculum/README.md` stops the documents at chapter for math and at
 * lab for coding: copying 218 lecture titles into markdown would duplicate the
 * registry, and the duplicate is exactly what drifts. Adding them here would
 * force the documents to grow tenfold — change the rule first, or not at all.
 *
 * A few ids collide across pillars (`information-theory` and
 * `dynamical-systems` are each both a math unit and a coding domain, and
 * `applications` is a chapter in two units). The map keeps the last
 * description, which is fine: this is an existence check, and naming the id
 * once satisfies every claim on it.
 */
function documentedIds(): Map<string, string> {
    const ids = new Map<string, string>();

    for (const category of mathClassData) {
        ids.set(category.id, `math category ${category.href}`);
        for (const unit of category.units) {
            ids.set(unit.id, `math unit ${unit.href}`);
            for (const chapter of unit.chapters) {
                ids.set(
                    chapter.id,
                    `chapter "${chapter.title}" of ${unit.href}`,
                );
            }
        }
    }

    for (const domain of codingLabsData) {
        ids.set(domain.id, `coding domain ${domain.href}`);
        for (const lab of domain.labs) ids.set(lab.id, `lab ${lab.href}`);
    }

    // The one pillar with no registry behind it — six topic cards and no
    // dynamic route. The documents are ahead of the code here rather than
    // behind it, so this is the direction that matters: an application domain
    // must still appear in the authoring queue.
    for (const topic of researchApplicationTopics) {
        ids.set(topic.id, `research application domain "${topic.title}"`);
    }

    return ids;
}

/**
 * Ids the documents propose that the registry does not have.
 *
 * Every entry is an open decision recorded in prose, not a mistake: a document
 * proposing new curriculum has to be able to name it. Delete the entry when the
 * proposal is adopted — the id becomes real — or when it is dropped.
 *
 * `cardiac-signals` — the seventh research-application domain that ECG work
 * would need. See *Unplaced* in `research-applications.md`.
 */
const PROPOSED_IDS = new Set(["cardiac-signals"]);

/**
 * Every backticked token in a document that is making a claim about the
 * registry.
 *
 * Three things are filtered out, and each for a reason:
 *
 *   - **Anything with a dot** is a filename or a property path —
 *     `subject-map.md`, `CodingLab.lab`, `features/*​/data.ts`.
 *   - **Slashed tokens** are `domain/lab` if the prefix is a real domain, and
 *     a directory otherwise (`features/math-content/`, `docs/log/`). Checking
 *     the prefix is what tells the two apart, and it keeps
 *     `signal-processing/wrong-lab` in scope rather than skipping it as a path.
 *   - **Single words** are as likely to be vocabulary (`planned`, `available`,
 *     `id`) as ids, and the reverse check already proves every one-word id is
 *     named. So only hyphenated tokens are checked forward — which is where a
 *     typo actually hides. `information-geometory` is the mistake this catches,
 *     and the directory of that name in `features/` is the proof it happens.
 */
function citedIds(text: string): string[] {
    const cited: string[] = [];

    for (const [, token] of text.matchAll(/`([^`\n]+)`/g)) {
        if (token.includes(".")) continue;

        if (token.includes("/")) {
            const [prefix] = token.split("/");
            if (codingLabsData.some((domain) => domain.id === prefix)) {
                cited.push(token);
            }
            continue;
        }

        if (/^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(token)) cited.push(token);
    }

    return cited;
}

describe("curriculum documents", () => {
    const documents = readdirSync(CURRICULUM_DIR)
        .filter((name) => name.endsWith(".md"))
        .map((name) => ({
            name,
            text: readFileSync(new URL(name, CURRICULUM_DIR), "utf8"),
        }));

    const required = documentedIds();

    // What a document is *allowed* to name: everything it must name, plus the
    // `domain/lab` form, plus the open proposals. Lab paths are permitted but
    // never required — the subject map cites a whole domain where all four of
    // its labs apply, and spelling them out would say less.
    const permitted = new Set([
        ...required.keys(),
        ...codingLabsData.flatMap((domain) =>
            domain.labs.map((lab) => `${domain.id}/${lab.id}`),
        ),
        ...PROPOSED_IDS,
    ]);

    it("reads documents that actually cite ids", () => {
        // Both checks below pass vacuously if the directory moves or the
        // backtick convention is abandoned wholesale. This is the guard that
        // notices, the same job the formula walker's own count check does.
        assert.ok(documents.length > 0, `no .md files in ${CURRICULUM_DIR}`);
        assert.ok(
            documents.flatMap((doc) => citedIds(doc.text)).length > 50,
            "the documents cite almost no ids — the backtick convention has lapsed, or citedIds() stopped matching",
        );
    });

    it("cites no id the registry does not have", () => {
        for (const { name, text } of documents) {
            for (const id of citedIds(text)) {
                assert.ok(
                    permitted.has(id),
                    `${name}: cites \`${id}\`, which is not in the registry — fix the id, or add it to PROPOSED_IDS if the document is proposing it`,
                );
            }
        }
    });

    it("names every category, unit, chapter, domain, lab and application", () => {
        const cited = new Set(
            documents.flatMap(({ text }) => [
                ...citedIds(text),
                // One-word ids skip the forward check but still have to be
                // named, so match them literally here.
                ...[...text.matchAll(/`([a-z0-9-]+)`/g)].map(([, id]) => id),
            ]),
        );

        for (const [id, what] of required) {
            assert.ok(
                cited.has(id) ||
                    // A lab named only in its `domain/lab` form still counts.
                    [...cited].some((token) => token.endsWith(`/${id}`)),
                `${what} is in the registry but no document in docs/curriculum/ names \`${id}\``,
            );
        }
    });
});
