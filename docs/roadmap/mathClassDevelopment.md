# Math Class — Development Workflow

> Companion to [`mathClass.md`](./mathClass.md). That document defines *what* a
> mathematical unit contains (the 13-section content contract) and why. This
> document defines *how* we build the teaching layer in the app — the altitude
> decision, the data/route architecture, and the repeatable workflow for
> shipping each lecture.
>
> It is the Math Class counterpart to
> [`codingLabDevelopment.md`](./codingLabDevelopment.md), and it deliberately
> reuses that document's conventions: `status: "available" | "planned"`, a
> section list as data, all sections always rendered, and a registry as the
> single source of truth for routes.

---

## 1. Where we are today

| Layer | Status |
| --- | --- |
| Landing entry (`components/landing/FrameworkSection.tsx`) | ✅ Live |
| Pillar page `/math-class` (`MathClassHero` + `MathCurriculumSection`) | ✅ Live |
| Category routes (`/math-class/[category]`) | ✅ All 3 prerendered |
| Unit routes (`/math-class/[category]/[unit]`) | ✅ All 17 prerendered |
| Content registry (`features/math-content/`) | ✅ Types, registry, 3 categories, 17 units |
| Curriculum sidebar (`components/math/Sidebar.tsx`) | ✅ Every unit reachable from every page |
| Unit page body | ✅ 9 sections; 2 of 17 units fully authored |
| Lecture routes (`…/[unit]/[lecture]`) | ✅ Live; 2 of 218 authored, 216 planned |
| Notation (`components/ui/Formula.tsx`) | ✅ KaTeX, server-rendered at build time |
| Figures (`components/ui/figure/`) | ✅ Plot + scatter, server-rendered SVG; 2 lectures have both |

**The problem this document was written to solve.** All three categories and
all 17 units were live, and every one of them bottomed out in a table of
contents:

```
3 categories → 17 units → 68 chapters → 218 lectures
                            ▲             ▲
                            │             └─ { id, title }  ← titles only
                            └─ { id, title, lectures[] }    ← titles only
```

`MathLecture` was `{ id: string; title: string }`. Nothing rendered below the
unit page, so those 218 lecture titles were list items that looked like a
curriculum and led nowhere — a learner who opened *Linear Algebra* got a
syllabus, not a class.

The Coding Lab had already solved the equivalent problem one level down: 25
labs declared, 1 authored, 24 marked `planned` — visible in the navigation,
never resolving to an empty page. Phases 0–2 gave the Math Class the same
convention, one level deeper.

---

## 2. The altitude decision

**This is the first thing to settle, and it changes everything downstream.**

`mathClass.md` §"Standard Structure of Every Mathematical Unit" defines a
13-section contract and attaches it to the **unit**. Its learning objectives
open with *"After completing a mathematical unit, learners should be able
to…"*. Read literally, the unit is the pedagogical atom and there should be no
lecture page at all — the unit page grows from 3 sections to 13, and chapters
and lectures stay an outline inside it.

But the 13 sections are not all at the same altitude. Six of them describe
*teaching a specific idea*; the other seven *frame a topic*. "Mathematical
Foundations", "Mathematical Intuition", and "Visual Understanding" are things
you do to **one concept at a time** — and "Vectors as data points" is exactly
one concept. Meanwhile "Overview", "Biomedical Motivation", and "Next Learning
Paths" are things you say **once per topic**; repeating them on 13 lectures
would be noise.

**Decision: split the 13 sections by altitude.** The unit page becomes the hub
that frames the topic; the lecture page becomes the leaf that teaches one idea.
Neither invents a contract — both are drawn from the 13 sections `mathClass.md`
already specifies.

| `mathClass.md` §  | Section | Altitude |
| --- | --- | --- |
| 1 | Overview | **Unit** |
| 2 | Why This Mathematics? | **Unit** |
| 3 | Mathematical Foundations | **Lecture** |
| 4 | Mathematical Intuition | **Lecture** |
| 5 | Visual Understanding | **Lecture** |
| 6 | Mathematical Derivations | **Lecture** |
| 7 | Connections to Computational Methods | **Unit** |
| 8 | Biomedical Motivation | **Unit** |
| 9 | Summary | **Both** — unit-wide recap; lecture "key ideas" |
| 10 | Exercises | **Lecture** |
| 11 | Next Learning Paths | **Unit** |
| 12 | Further Reading | **Unit** (optional per lecture) |
| 13 | Supplementary Notes | **Unit** (optional per lecture) |

Which yields two section lists, both expressed as data the way `LAB_SECTIONS`
is:

```
UNIT_SECTIONS (9)                     LECTURE_SECTIONS (6)
  1 Overview                            1 Mathematical Foundations
  2 Why This Mathematics                2 Mathematical Intuition
  3 Syllabus         ← the outline      3 Visual Understanding
  4 Connections to Computation          4 Derivation           (optional)
  5 Biomedical Motivation               5 Key Ideas
  6 Summary                             6 Exercises
  7 Next Learning Paths
  8 Further Reading
  9 Supplementary Notes
```

"Syllabus" is the one section with no §number: it is the hub's navigation —
the 4 chapters and their lectures, each a link once authored — and it replaces
today's `ChapterCard` grid.

### Why not the alternatives

| Option | Why not |
| --- | --- |
| **Unit as the only lesson** (13 sections, no new route) | Roadmap-faithful and the cheapest structure, but it puts a whole topic — 4 chapters, ~13 lectures — on one page. Linear Algebra would be one document covering vector spaces through PCA. The chapter/lecture outline that already exists is a statement that the author does not think of a unit as one lesson. |
| **Chapter as the leaf** (68 pages) | Chapters have no identity in `mathClass.md` — they are a grouping, not a pedagogical contract. A chapter page would be a lecture page with a fuzzier scope and 68 of them to author instead of 218. Splits the difference in the wrong direction: same structural work, less pedagogical clarity. |
| **Lecture as the leaf** (218 pages) ◀ chosen | The most authoring work by far, but the only altitude where "Visual Understanding" and "Exercises" mean something concrete. And the `status` convention means the 218 are declared, not owed — exactly as the 24 planned labs are. |

The 218 number is the honest cost and it should be stated plainly: **this
structure is authored over months, not weeks.** What Phase 1 buys is that the
structure stops lying — a planned lecture reads as planned instead of as a
broken link — and that the 17 unit hubs become real pages in their own right.

---

## 3. Target architecture

```
Pillar page   /math-class
      │  (3 categories)
      ▼
Category page /math-class/[category]
      │  (units within the category)
      ▼
Unit hub      /math-class/[category]/[unit]          ← 9 framing sections
      │  (chapters → lectures)
      ▼
Lecture page  /math-class/[category]/[unit]/[lecture] ← 6 teaching sections  ◇ NEW
```

Four levels, one deeper than the Coding Lab's three. That is the asymmetry the
altitude split creates and it is intentional: a lab *is* one method, a math unit
is a topic containing many ideas.

Target file layout (◇ = new):

```
features/math-content/
  types.ts                      ← + MathLecture content fields, ContentStatus
  sections.ts                 ◇ ← UNIT_SECTIONS, LECTURE_SECTIONS, authoredSections()
  registry.ts                   ← + getLecture / lectureParams / adjacentLectures
  links.ts                      ← unchanged
  data.ts                       ← unchanged
  <category>/data.ts            ← unchanged
  <category>/<unit>/data.ts     ← chapters gain slugged, status-carrying lectures
  <category>/<unit>/<lecture>/data.ts  ◇ ← per-lecture content
app/(site)/math-class/
  [category]/[unit]/page.tsx    ← rebuilt against UNIT_SECTIONS
  [category]/[unit]/[lecture]/page.tsx  ◇ ← generateStaticParams from lectureParams()
components/math/
  Sidebar.tsx                   ← progressive disclosure (see §6)
  unit/SyllabusCard.tsx       ◇ ← replaces ChapterCard; links available lectures
  unit/*.tsx                    ← existing cards folded into UNIT_SECTIONS
  lecture/FoundationsCard.tsx ◇
  lecture/IntuitionCard.tsx   ◇
  lecture/VisualCard.tsx      ◇
  lecture/DerivationCard.tsx  ◇
  lecture/KeyIdeasCard.tsx    ◇
  lecture/ExercisesCard.tsx   ◇
  lecture/LectureNav.tsx      ◇ ← prev / next / back to unit
components/ui/
  ContentSection.tsx          ◇ ← lifted from components/coding/lab/LabSection.tsx
  SectionNav.tsx              ◇ ← lifted from components/coding/lab/SectionNav.tsx
  primitives.tsx              ◇ ← lifted from components/coding/lab/primitives.tsx
  ResourceLink.tsx            ◇ ← unifies the math/ and coding/ copies
```

---

## 4. Content model

### 4.1 The id migration (do this first)

Lecture ids today are `"l1"`–`"l4"`, **restarting in every chapter**. That is
68 collisions of `"l1"` across the registry, and it is fine only because no
lecture has ever needed a URL.

A lecture route needs an id unique within its unit. Chapter is not part of the
path — five levels is too deep, and a lecture that moves between chapters
should not change its URL — so:

```ts
// before                          after
{ id: "l1", title: "Vectors as data points" }
{ id: "vectors-as-data-points", title: "Vectors as data points", status: "planned" }
```

218 ids across 17 files. Mechanical, but it is a prerequisite for everything
else and it should land as its own commit with the uniqueness test (§8) added
in the same change — the test is what proves the migration is complete.

### 4.2 Types

```ts
export type ContentStatus = "available" | "planned";

/** Authored per lecture; every field optional so a lecture ships in pieces. */
export interface LectureDefinition {
    id: string;
    title: string;
    status: ContentStatus;
    /** One line, shown in the syllabus outline and as the page lead. */
    summary?: string;

    foundations?: LectureFoundations;   // §3 — definitions, notation, assumptions
    intuition?: LectureIntuition;       // §4 — what the equation means
    visual?: LectureVisual;             // §5 — figure spec + reading guide
    derivation?: LectureDerivation;     // §6 — optional, steps + identities
    keyIdeas?: LectureKeyIdeas;         // §9 — takeaways + misconceptions
    exercises?: LectureExercise[];      // §10
    reading?: MathResource[];           // §12, optional per lecture
}

/** What the registry returns — derived fields added, never hand-written. */
export interface MathLecture extends LectureDefinition {
    /** Sequential within the *unit*, across chapters: "Lecture 7 of 15". */
    lecture: number;
    href: string;
}
```

`lecture` numbers across the whole unit rather than per chapter, because that
is what prev/next traverses and what a learner counts. The chapter stays a
grouping label shown on the page, not a numbering namespace.

Derivation happens in the unit's `data.ts`, exactly as
`informationTheoryLabs` does it — the same `.map()` that guarantees href and
number can never drift from the id:

```ts
export const linearAlgebraData: MathChapter[] = withLectureRoutes(
    "core-foundations", "linear-algebra", chapters,
);
```

A `withLectureRoutes()` helper is worth having here where the Coding Lab has an
inline `.map()`: numbering runs across chapters, so it cannot be done chapter by
chapter, and 17 copies of that logic would be 17 chances to get it wrong.

### 4.3 Section content shapes

Each follows the `coding-content/types.ts` house style — narrow, named fields
rather than free prose, so the renderer stays dumb and the checker can verify.

```ts
interface LectureFoundations {
    summary: string;
    definitions: { term: string; formula?: string; description: string }[];
    notation?: { symbol: string; meaning: string }[];
    assumptions?: string[];
}

interface LectureIntuition {
    summary: string;
    /** "What does this actually represent?" — one Q&A per idea. */
    questions: { question: string; answer: string }[];
    /** Behaviour at the boundaries — the roadmap's "extreme cases". */
    edgeCases?: { scenario: string; behaviour: string }[];
}

interface LectureVisual {
    summary: string;
    /** Declarative figure spec, rendered as themed SVG — never a raster. */
    figures: FigureSpec[];
    readingGuide?: string[];   // "what to look at, and what it means"
}

interface LectureDerivation {
    summary: string;
    steps: { statement: string; justification: string }[];
    identities?: { name: string; formula: string }[];
}

interface LectureKeyIdeas {
    takeaways: string[];
    equations?: { formula: string; meaning: string }[];
    misconceptions?: { claim: string; correction: string }[];
}

interface LectureExercise {
    id: string;
    kind: "conceptual" | "derivation" | "visual" | "parameter" | "thought";
    prompt: string;
    hint?: string;
    /** Kept out of the DOM until asked for — see Q4. */
    answer?: string;
}
```

**`FigureSpec` is the open problem.** `mathClass.md` calls visualization a
design principle ("learners should *see* the mathematics"), and it is the one
section with no precedent in the codebase. See Q2.

---

## 5. Routing and registry

```ts
// features/math-content/registry.ts — additions

export function getLecture(categoryId, unitId, lectureId):
    | { category: MathCategory; unit: MathUnit; chapter: MathChapter; lecture: MathLecture }
    | undefined;

export function availableLectures(unit: MathUnit): MathLecture[];

export function lectureParams(): { category: string; unit: string; lecture: string }[];

/** Prev/next within the unit, available lectures only, chapters ignored. */
export function adjacentLectures(unit: MathUnit, lectureId: string):
    { prev?: MathLecture; next?: MathLecture };
```

`getLecture` returns the chapter alongside the lecture because the page needs
it for context ("Chapter 2 · Matrices and Linear Transformations") even though
it is not in the URL.

`lectureParams()` filters on `status === "available"`, so a planned lecture is
listed everywhere and prerendered nowhere — the same contract `labParams()`
already has.

Route surface, once the first lecture is authored:

| | before Phase 2 | after Phase 2 | every lecture authored |
| --- | --- | --- | --- |
| Routes | 33 | 34 | 251 |
| Sitemap entries | 33 | 34 | 251 |

`features/navigation/routes.ts` gains `mathLecturePath()`, a `"lecture"`
`RouteKind`, and the `lectureParams()` spread in `allRoutes()`. `app/sitemap.ts`
gains `lecture: 0.6` — and because `PRIORITY` is a `Record<RouteKind, number>`,
forgetting it is a type error rather than a missing priority.

---

## 6. Navigation

Four levels breaks two things that work fine at three.

**The curriculum sidebar has to become progressive.** `components/math/Sidebar.tsx`
renders every unit of every category, always — its header comment states the
intent: *"every module and every unit is always visible, so any unit in any
module is one click away from anywhere in the math class."* That is 17 links
today. Adding lectures the same way makes it 235.

The change: keep every unit always visible, and expand **lectures only under
the active unit**. A learner deep in a lecture still sees the whole curriculum
and their position in it, and the sidebar stays roughly its current length.
This is a real revision of the component's stated design principle, so it
belongs in the comment, not just the code.

**The breadcrumb gains a fourth crumb.** `Breadcrumb` already wraps
(`flex-wrap`), so nothing breaks — but `Math Class / Core Foundations / Unit 1 /
Lecture 03` is long and the last two crumbs are the least informative. Prefer
titles over numbers at the leaf: `… / Linear Algebra / Vectors as data points`.

**The lecture page carries the in-page section nav**, reusing the lifted
`SectionNav` with its scroll-spy — six sections instead of thirteen.

**`LectureNav`** closes the loop at the bottom of each lecture: prev, next, and
back to the unit hub. This is also the fix for the generic `NextLearningCard`
problem — that card stays on the *unit* hub where a pillar-level pointer is
appropriate, and the lecture gets real sequential navigation instead.

---

## 7. The shared-component lift

Three components under `components/coding/lab/` are already generic and would
otherwise be copied:

| Today | Becomes | Why |
| --- | --- | --- |
| `lab/LabSection.tsx` | `ui/ContentSection.tsx` | Numbered section card + the empty-but-labeled state. Nothing in it is lab-specific. |
| `lab/SectionNav.tsx` | `ui/SectionNav.tsx` | Scroll-spy over anchors. Props generalize: `parent: { title, href }`, `title`, `sections`. |
| `lab/primitives.tsx` | `ui/primitives.tsx` | `MinorHeader`, `NumberedList`, `BulletList`, `NotAuthored` — house style, not lab chrome. |

And one already-duplicated file gets unified: `ResourceLink` exists in both
`components/math/unit/` and `components/coding/lab/`.

Do the lift **before** writing lecture components, not after. It is a pure move
with zero behaviour change while there is one consumer; it becomes a merge with
two divergent copies once the lecture cards exist.

---

## 8. Checker additions (`tests/content.test.ts`)

The existing suite is the model — extend it, do not start a new one. New
invariants, all mirroring assertions the coding registry already has:

- [ ] **Lecture ids are unique within their unit.** The one that fails today,
      and the one that proves §4.1 landed.
- [ ] **Lecture ids are unique within their chapter** — redundant given the
      above, but it names the smaller scope in the failure message.
- [ ] **Derived `href` matches `mathLecturePath(category, unit, lecture)`.**
- [ ] **`lecture` numbers run 1..N across the unit** with no gaps or repeats.
- [ ] **Every available lecture has at least one authored section** — the
      `authoredSections(lecture).size > 0` check `getLab` equivalents have.
- [ ] **Every unit has at least one available lecture, or none** — catch a unit
      that claims content it cannot serve.
- [ ] **Exercise ids are unique within a lecture** (they are anchor targets).
- [ ] **Authored links in lecture content resolve to real routes** — the
      existing `links` describe block, extended to the new content fields.

The route-inventory test needs no change and that is the point:
`routePatterns()` walks `app/` off the filesystem, so adding
`[lecture]/page.tsx` without teaching `allRoutes()` about it fails
*"covers every page.tsx in the app"* automatically.

---

## 9. Phases

Each phase is independently mergeable and leaves `/math-class` working.

### Phase 0 — Id migration and the shared lift ✅
- [x] Slug all 218 lecture ids. `status` was made optional defaulting to
      "planned" rather than written out 218 times — the same derive-don't-repeat
      rule the `href` and numbering already follow.
- [x] Add `withLectureRoutes()`; derive `status`, `lecture` and `href`.
- [x] Add the uniqueness + derivation checks to `tests/content.test.ts`.
- [x] Lift `LabSection` → `ContentSection`, `SectionNav`, `primitives`,
      `ResourceLink` into `components/ui/`; update coding-lab imports.
- **Exit:** no visible change, `npm test` green, every lecture has a stable
  identity and a URL it does not yet serve.

### Phase 1 — The unit hub ✅
- [x] `sections.ts` with `UNIT_SECTIONS` + `authoredSections()`. Entries carry
      an `authored` predicate rather than `LAB_SECTIONS`'s `key`: Syllabus is
      derived from `chapters`, Reading and Notes are two halves of `resources`,
      and Next Learning Paths always renders — no `keyof MathUnit` covers that.
- [x] Rebuild `[unit]/page.tsx` against `UNIT_SECTIONS`; fold `AboutCard`,
      `SupportCard`, `NextLearningCard` into it; replace the `ChapterCard` grid
      with `SyllabusCard`.
- [x] ~~Unit-level `SectionNav` in the sidebar slot.~~ **Reversed.** The unit
      keeps the curriculum navigator. The rule that replaced this: hub pages
      (category, domain, unit) carry the curriculum; leaf pages (lab, lecture)
      carry `SectionNav`. A reader on a hub is choosing where to go next, so
      cross-curriculum reach beats intra-page jumping — and swapping it would
      have removed the any-unit-from-any-unit reach the sidebar exists for.
- [x] Author the 9 framing sections for **2 reference units** (Linear Algebra
      and Information Theory — the two with existing Coding Lab counterparts).
- **Exit:** a unit page is a page about the topic, not a table of contents.
  The other 15 units render all 9 sections, empty-but-labeled.

### Phase 2 — The lecture route ✅
- [x] `LECTURE_SECTIONS`; the six section types in `types.ts`.
- [x] `getLecture` / `allLectures` / `availableLectures` / `lectureParams` /
      `adjacentLectures`.
- [x] `[lecture]/page.tsx` + `generateStaticParams` + `generateMetadata`.
- [x] The six lecture cards + `LectureNav` + `components/ui/Formula.tsx`.
- [x] `SyllabusCard` links available lectures, leaves planned ones as text.
- [x] Sidebar progressive disclosure (§6); breadcrumb fourth crumb.
- [x] `routes.ts` + `sitemap.ts` + checker additions (§8).
- [x] Author **one reference lecture** end to end:
      *Linear Algebra → Vectors and Vector Spaces → "Vectors as data points"*.
- **Exit:** one lecture renders all six sections; 217 planned lectures are
  visible, unlinked, and route to nothing.

### Phase 3 — Visualization ✅

Narrowed against the curriculum rather than designed in the abstract — see
§13 for the survey of what all 218 lectures actually need. **Two figure kinds,
plus the chrome they share. Everything else is deferred and added one kind at a
time, when a lecture being authored demands it.**

- [x] `lib/figure/scale.ts` — linear scale (domain → range) and nice-tick
      selection. ~40 lines, no dependency; it is the one thing every kind needs
      and nothing else provides.
- [x] `lib/figure/samples.ts` — `samples(fn, { from, to, n })`, evaluated at
      module load. **This is what makes a curve authorable without an
      expression parser or a registry of named generators**: the content model
      is TypeScript (resolved decision #3 in the Coding Lab roadmap), so an
      author writes `samples(p => -Math.log2(p), { from: 0.01, to: 1, n: 120 })`
      and gets type-checked literal numbers. No parser, no `eval`, no DSL.
- [x] `components/ui/figure/Figure.tsx` — `<figure>`/`<figcaption>`, responsive
      `viewBox`, and the text alternative (below).
- [x] `components/ui/figure/Axes.tsx` — recessive grid and ticks on `--hairline`
      and `--faint`; axis labels on text tokens, never on a series colour.
- [x] `PlotFigure` (curves) and `ScatterFigure` (point clouds).
- [x] `--figure-1/2/3` in `globals.css`, one set per mode (Q2 below).
- [x] `FigureSpec` as a discriminated union on `kind`; `visual.figures?:
      FigureSpec[]` added to `LectureVisual`. The dispatcher's `never` binding
      makes a kind without a renderer a type error.
- [x] Checker: finite data, a renderer per kind, at most three series, a
      non-empty text alternative, and enough points to draw.
- [x] Backfill §5 for the reference lecture — a labelled scatter with a
      distance segment, plus a plot of the distance/correlation identity the
      derivation establishes. One figure of each kind, both earned by the
      lecture's own content.
- **Exit:** "Visual Understanding" is a figure on at least one lecture, and
  adding the third kind is additive rather than a redesign.

**Why two kinds and not one.** One kind cannot tell you whether the chrome is
shared or fused to its only caller. Two can, and these two are the largest
families in the survey (86 of 218 lectures between them) and the ones the two
authored units need first.

**Two more kinds landed later, and not from here.** `bar` and `heatmap` were
added by the Coding Lab's Phase 4d — its Explore widget needs a probability
mass function and a loading matrix — which makes the Coding Lab the first
caller of a kind no lecture had asked for yet. Worth noting because the rule
above says kinds arrive "when a lecture being authored demands it", and that is
now one of two ways in. The survey rows they satisfy (distribution bars, 10
lectures; matrix heatmap, 14) are available to lectures at no further cost:
authoring one is a `FigureSpec`, exactly as `plot` and `scatter` are.

The chrome held, which is the answer to the question two kinds were built to
ask. Three things had to be *added* rather than bent: `bandScale()` in
`lib/figure/scale.ts`, because a bar occupies an interval rather than sitting at
a point; an optional explicit tick list on `Axes`, because a categorical axis
has no distance to derive ticks from; and a `scale` slot on `Figure`, because a
heatmap spends colour on magnitude and a legend of swatches cannot name a value
between two of them. None of the three changed an existing caller.

**Deviation from the `dataviz` guidance, stated deliberately.** That skill
requires a hover/tooltip layer on any HTML/SVG chart. These are textbook
figures inside prose, server-rendered with no client JavaScript, and the
platform's interactive layer is the Coding Lab's Phase 4d. Direct labels
replace tooltips here; identity is never carried by colour alone regardless.

**Three layout rules came from looking at figures, not from the spec.** The
procedure's last step is "render it and look at it", and it keeps earning its
place. The first scatter drawn with this code put a point label straight
through its neighbour, and the fix for that put it through a segment — hence
`labelSide()` (labels turn inward in the last quarter of the plot) and
`LABEL_HALO` (`paint-order: stroke` in the surface colour, the text equivalent
of the ring on overlapping dots), both in `Figure.tsx` and applying to every
kind including the ones not built yet.

The third came from the PCA lecture: two principal axes drawn through the same
centre have the *same midpoint*, and the segment label sat at the midpoint, so
both labels rendered at identical coordinates — one exactly on top of the
other, invisible in the data and obvious in the output. `labelAnchors()` in
`ScatterFigure.tsx` now slides a label along its own segment when the midpoint
is already taken. It is a no-op for a single labelled segment, so the reference
lecture's distance label did not move.

### Phase 4 — Scale out ◀ current
- [x] **`linear-algebra/pca-from-first-principles`**, authored together with the
      Coding Lab it backs (`machine-learning/principal-component-analysis`) in
      one change. The unit hub's §7 and §11 now point at that specific lab
      rather than at the domain page, and the lab points back here — the first
      edge in the knowledge graph, live in both directions.
- [ ] Author lectures against the §10 loop, prioritizing units that back an
      authored Coding Lab, so the cross-links in both directions are live.
- **Exit:** the knowledge graph in `mathClass.md`'s long-term vision has edges.

**A lecture cannot carry a link, and that is by design.** `LectureDefinition`
has no `href` field anywhere in it — §11 Next Learning Paths is a *unit*-level
section in the §2 altitude table, so the math → coding edge lives on the unit
hub. Pairing a lecture with its lab therefore means authoring the lecture and
upgrading the hub's `connections.methods[].lab`, not adding a link to the
lecture. Worth knowing before reaching for a field that is not there.

---

## 10. Per-lecture authoring workflow (repeatable)

```
  ┌─ UNDERSTAND ────────────────────────────┐
  │ 1. Foundations   2. Intuition            │
  └────────────────┬────────────────────────┘
                   ▼
  ┌─ SEE ───────────────────────────────────┐
  │ 3. Visual Understanding                  │
  └────────────────┬────────────────────────┘
                   ▼
  ┌─ DEEPEN ────────────────────────────────┐
  │ 4. Derivation (optional)  5. Key Ideas   │
  └────────────────┬────────────────────────┘
                   ▼
  ┌─ PRACTISE ──────────────────────────────┐
  │ 6. Exercises                             │
  └─────────────────────────────────────────┘
```

1. Author `features/math-content/<category>/<unit>/<lecture>/data.ts` as a
   `LectureDefinition`; swap it in for the planned stub in the unit's chapter
   list. Never hand-write `lecture` or `href`.
2. Sections 1–2 (Understand) — intuition before formalism, per the design
   principles.
3. Section 3 (See) — a `FigureSpec`, not a paragraph about a figure.
4. Sections 4–5 (Deepen) — derivation optional; key ideas never.
5. Section 6 (Practise) — at least two exercises, at least one conceptual.
6. Set `status: "available"` — that alone prerenders the route and turns the
   lecture into a link in the syllabus and the sidebar.
7. `npm test`.
8. QA against the `mathClass.md` design principles.

**Definition of done, per lecture** — from `mathClass.md`:

- **Intuition Before Formalism** — §2 can be read before §1 and still make sense.
- **Motivation Before Equations** — the lead answers "why care" before notation.
- **Visualization Whenever Possible** — §3 authored, or an explicit note on why
  this idea has no useful picture.
- **Computation-Oriented** — links the Coding Lab listing that implements it.
- **Biomedical Context** — inherited from the unit hub; a lecture need not
  repeat it, but must not contradict it.

---

## 11. Open questions / decisions needed

1. **Altitude** — ✅ **resolved: lecture is the leaf; the 13 sections split
   9 / 6 between hub and leaf.** See §2.
2. **`FigureSpec`** — ✅ **resolved: a small closed set of declarative kinds,
   server-rendered to themed SVG, grown one kind at a time.** Rejected: a
   general figure language (over-built for a set this size), hand-authored SVG
   (does not track the palette), and a charting dependency (fails the standard
   that rejected Shiki — and unlike KaTeX, there is no "it is a mathematics
   curriculum" argument, because we need a dozen figure kinds and no library
   supplies phase portraits or information diagrams anyway).

   **Figure colours — validated, not eyeballed.** Three categorical slots, one
   set per mode, following the `--syntax-*` precedent exactly: figures sit on
   `--card`, which is near-white in all three light themes and near-black in
   all three dark ones, so one pair of sets covers all six combinations.

   | Slot | Light (on `#ffffff`) | Dark (on `--card`) |
   | --- | --- | --- |
   | `--figure-1` | `#0550ae` blue | `#3d8fd4` |
   | `--figure-2` | `#b45309` orange | `#c8842f` |
   | `--figure-3` | `#b0177a` magenta | `#d15c92` |

   Both sets pass all six checks of `dataviz/scripts/validate_palette.js` on
   **all pairs**, not just adjacent ones. Two findings from running it:

   - **The `--syntax-*` colours cannot be reused for figures.** The light set
     fails on green↔orange (protan ΔE 5.5), and the dark set fails harder —
     blue↔purple at ΔE 12.1 under *normal* vision, below the 15 floor. They are
     correct for code, where position and token context disambiguate; two lines
     on a chart have neither.
   - **Green is out and magenta is in.** Green↔orange is the classic
     protanopia collision, and blue↔purple fails deutan. Blue / orange /
     magenta is the triad that survives.

   A fourth series is not a generated hue: it folds into a facet or a second
   figure. `--brand` stays available for *emphasis* — the one highlighted
   element — the same role it plays for declared names in code listings.
3. **Exercise answers** — how much is revealed, and when? A `<details>` keeps
   the answer in the static HTML (findable by a determined learner, which may be
   fine for conceptual questions). Proposed: `hint` always visible, `answer`
   behind a disclosure, no grading, no persistence.
4. **Math notation rendering** — ✅ **resolved: KaTeX, rendered to static HTML
   on the server.** `components/ui/Formula.tsx` calls `renderToString` at build
   time, so a lecture ships no JavaScript for its mathematics — only the
   stylesheet and font subsets, and the CSS import is colocated in that
   component so pages with no notation request neither. Verified: the
   prerendered lecture contains all 17 rendered formulas and no KaTeX appears
   in any client chunk.

   `throwOnError` is on, so malformed LaTeX fails the build rather than
   rendering red error text mid-lecture — and the `notation` block in
   `tests/content.test.ts` renders every formula in the registry, so it fails
   `npm test` first, with a message naming the offending source.

   The dependency was weighed against the same standard that rejected Shiki:
   the deciding difference is that this is a mathematics curriculum, and the
   payload is CSS and fonts rather than a wasm runtime and a grammar.
5. **Do planned lectures get a stub route?** Currently no, matching planned labs
   (open question 6 in `codingLabDevelopment.md`). At 217 planned lectures the
   pressure is higher than at 24 planned labs. Proposed: no — the syllabus card
   already shows the title and status, and a stub page adds 217 routes that say
   nothing.
6. **Does the unit hub need `status` too?** All 17 units are routable today and
   would stay so. Once `UNIT_SECTIONS` exists, `authoredSections(unit)` gives
   the same "3 / 9 sections" progress signal `LabCard` shows, without a status
   field. Proposed: no status on units; derive the signal.

---

## 12. Critical path

```
Phase 0 (ids + shared lift)          ✅ done
   ├─▶ Phase 1 (unit hub)            ✅ done — 2 of 17 units authored
   └─▶ Phase 2 (lecture route)       ✅ done — 2 of 218 lectures authored
          ├─▶ Phase 3 (figures)      ✅ done — plot + scatter; 6 kinds deferred
          └─▶ Phase 4 (author)       ◀ current; the long tail
```

Phase 1 and Phase 2 are independent after Phase 0 and could land in either
order. Phase 1 first is the recommendation: it makes all 17 existing pages
better immediately, and it is the half of the split that does not depend on
resolving the figure and notation questions.

**Where the time actually goes.** Phases 0–2 are a few focused sessions of
structural work. Phase 4 is months. The structure is not the expensive part and
never was — which is the argument for building it in a way that lets content
arrive one lecture at a time, and against any design that requires a unit to be
finished before it can be shipped.

---

## 13. Figure survey — what 218 lectures actually need

Phase 3 was narrowed against this rather than designed in the abstract. Every
lecture title in the registry was read and assigned the kind of picture it
would want. Counts are a judgement call and approximate; the *ordering* is the
part that matters, and it is not close.

| Figure kind | ≈ lectures | Where it concentrates |
| --- | ---: | --- |
| **Function plot** — curves on axes, optional shaded region | **64** | Calculus, Numerical Methods, Statistics, Optimization, Fourier, Information Theory |
| **Network** — nodes and edges; trees and block diagrams too | 28 | Graph Theory (all 12), Control Theory (block diagrams), Markov chains, Huffman trees |
| **Geometric diagram** — arrows, spans, projections, regions | 24 | Linear Algebra, Optimization, Information Geometry, Variational Methods |
| **Scatter** — point cloud, optional fit line or principal axes | **22** | Manifold Learning (11 of 12), Linear Algebra, regression in Statistics |
| **Vector field / phase portrait** — arrow grid plus trajectories | 16 | Dynamical Systems (10 of 12), Differential Equations |
| **Matrix heatmap** — grid of cells, optional highlighted row/block | 14 | Linear Algebra, LU, adjacency matrices, spectrograms |
| **Distribution bars** — discrete pmf over outcomes | 10 | Information Theory, Probability |
| **Area / Venn** — information diagrams, probability events | 8 | Information Theory (joint/conditional entropy, MI), Probability |

≈186 of 218 lectures want a figure; the remainder are `Application:` lectures
and a few that are genuinely prose.

**What this settles.** Function plot is three times the next-largest family and
was never in doubt. Scatter is the fourth-largest but jumps the queue because
it is what the one authored lecture needs — *Vectors as data points* asks for a
labelled point cloud with a distance segment, and Manifold Learning is almost
entirely scatter.

**What it defers, and why that is safe.** Network is the second-largest family
but concentrates in Graph Theory and Control Theory, neither of which is near
the front of the authoring queue. Geometric diagram is third and is what most
of Linear Algebra wants — it is the most likely third kind, and it is also the
least standardisable, since each diagram is closer to bespoke than the others.
Better to build it once there are three or four real cases to generalise from
than to guess at the abstraction now.
