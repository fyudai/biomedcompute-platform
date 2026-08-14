# Dashboard architecture

The curriculum pages — how the four levels of hub and the two kinds of leaf are
composed, and the rules that keep them consistent.

"Dashboard" here means the index pages a learner navigates through, the sense
the term carries in `docs/log/2026-06/week4.md` where the first ones appear. It
does not mean a per-user progress dashboard; there is no user state on this
platform (see `platform-structure.md`).

## The ladder

| Level | Route | Renders |
| --- | --- | --- |
| Pillar | `/math-class`, `/coding-labs` | hero + category/domain cards |
| Category | `/math-class/[category]` | about card + `UnitCard` per unit |
| Domain | `/coding-labs/[domain]` | about card + `LabCard` per lab |
| Unit hub | `/math-class/[category]/[unit]` | 9 framing sections |
| Lecture | `…/[unit]/[lecture]` | 6 teaching sections |
| Lab | `/coding-labs/[domain]/[lab]` | 13 sections |

Math has one more rung than coding — a unit hub sits between the category page
and the leaf, and it is where a topic is framed. Coding goes domain → lab
directly, because a lab is already the whole treatment of one method.

## Hubs carry navigation; leaves carry the page

This is the rule that decides what goes in the left rail, and it is worth
stating because it is not obvious:

- **Hub pages** (category, domain, unit) put the **curriculum navigator** in
  the sidebar. A reader on a hub is choosing where to go next, so reach across
  the curriculum matters more than jumping within the page.
- **Leaf pages** (lecture, lab) put **`SectionNav`** there instead — the
  in-page table of contents. A reader on a leaf has already chosen; what they
  need is position within a long document.

Both use the same `SidebarLayout`. The sidebar's collapsed state lives on
`<html>` as `data-sidebar` and is applied by an inline script before first
paint, so the layout is correct on arrival rather than settling after
hydration — React does not own it, CSS keyed on the attribute does the work
(`lib/sidebar.ts`).

## Sections are a list, not a layout

Every hub and leaf renders from a declared section list rather than from
hand-numbered markup:

| List | Where | Entries |
| --- | --- | --- |
| `UNIT_SECTIONS` | `features/math-content/sections.ts` | 9 |
| lecture sections | same file | 6 |
| `LAB_SECTIONS` | `features/coding-content/sections.ts` | 13 |

The list owns the **order, the labels, the anchor ids, and the numbering**, and
the page reads its indices from it (`ORDER.overview`, `ORDER["next-paths"]`).
`SectionNav` reads the same list. So a section cannot be numbered one way in
the body and another in the nav, and reordering is a one-line change in data.

The two lists differ in how they decide whether a section is authored, and the
difference is instructive. `LAB_SECTIONS` maps each entry to a `key` on
`CodingLab` — one optional field, one section. `UNIT_SECTIONS` carries a
**predicate** instead, because three of its nine are not a single field:
Syllabus is derived from `chapters`, Further Reading and Supplementary Notes
are two halves of `resources`, and Next Learning Paths always renders since the
pillar-level links apply to every unit. A `keyof MathUnit` could not express
those.

### The 13 lab sections and the 13 unit sections are not the same 13

`docs/roadmap/codingLab.md` defines 13 sections for a lab, and all 13 render on
the lab page. `docs/roadmap/mathClass.md` also defines 13 for a mathematical
unit — but those are **split across two altitudes**. The unit hub takes §1, §2,
§7, §8, §9, §11, §12 and §13, plus a Syllabus section derived from `chapters`
that is not in the roadmap's 13 at all — nine. The lecture takes §3, §4, §5,
§6, §9 and §10 — six. §9 Summary is the one that exists at both scales, as
`UnitSummary` on the hub and `LectureKeyIdeas` on the lecture. The
split is the table in §2 of `docs/roadmap/mathClassDevelopment.md`, and the
`§n` comments in `sections.ts` keep each entry traceable back to the document
that specified it.

## Authored, planned, and empty

Three states, rendered three ways, and the distinction is enforced:

- **Authored** — the field is present and the card renders.
- **Empty but labelled** — a valid intermediate state. Every section field is
  optional so a unit or lab can be authored one section at a time; the heading
  stays so the shape of the page is visible.
- **Planned** — the whole item. It lists everywhere it belongs in the
  navigation and has no link.

`tests/content.test.ts` holds two invariants here: *never authors an empty hub
section* (an authored field must have content in it) and *agrees with
`authoredSections`* (the section list and the data must not disagree about what
counts as authored).

## 404 is a first-class page

Every dynamic route sets `dynamicParams = false` and enumerates its params from
the registry. That is not only a build optimisation — it changes what a wrong
URL does. A `notFound()` thrown from inside a route renders `app/not-found.tsx`
into an empty SSR shell and fills it in on the client; a routing-level 404
server-renders it in full.

With 216 planned lectures and 23 planned labs advertised in the navigation,
**this is the site's most-visited error path**, and it should not depend on
JavaScript.

## Interactive sections

Section 7 of a lab, `InteractiveSpec`, is the one place a "dashboard" becomes
live. It is authored twice over, deliberately: `range` and `description` are
prose that render as a preview while `status` is `"planned"` — which is 23 of
the 25 labs — and the machine-readable fields (`min`, `max`, `step`, `options`,
`initial`) are optional until `status` flips to `"live"`, at which point
`tests/content.test.ts` starts requiring them.

That is what lets a widget be specified long before it is built. "0 – 2
(standard deviations)" tells a reader more than a pair of numbers would, and
writing the spec stays cheap.

## What is not here

- **No progress state.** Nothing records which lectures a reader has finished,
  so no hub shows completion. Adding it means the first server-side user state
  on the platform.
- **No search.** The navbar affordance is disabled (`SearchButton.tsx`). With
  218 lectures listed and 2 readable, search would currently surface mostly
  dead ends — worth building after content, not before.
- **No Research Applications hub below the pillar page.** That pillar has no
  registry, so it has no category level and no leaf. See
  `docs/curriculum/research-applications.md`.
