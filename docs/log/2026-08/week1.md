# Week 1 — 1–7 August 2026

**Status:** closed
**Commits:** 9 (`766f515` … `3a606f3`), all on Friday 7 August

---

## Objective

Take the Math Class from a table of contents to something that teaches. That
means the whole of its structural work — Phases 0 through 3 of
`mathClassDevelopment.md` — and then proving the structure by authoring against
it rather than by admiring it.

The secondary objective, which turned out to be the more interesting one: make
the two pillars point at each other for real, instead of at each other's
category pages.

---

## To-do

- [x] Phase 0 — slug all 218 lecture ids; derive `status`, `lecture`, `href`
- [x] Phase 0 — lift the shared components out of `coding/lab` into `ui`
- [x] Phase 1 — rebuild the unit page as a page *about* the topic
- [x] Phase 2 — the lecture route, six section types, one reference lecture
- [x] Phase 3 — figures: two kinds and the chrome they share
- [x] 404 handling across the app
- [x] Author one lecture and one lab as a matched pair
- [ ] Author a second reference unit end to end — deferred to the authoring tail

---

## Completed

| Commit | What |
| --- | --- |
| `766f515` | Curriculum sidebar scrolls with the page in both pillars |
| `e5d11f6` | **Math Phase 0** — id migration. 218 lecture ids slugged, `withLectureRoutes()`, uniqueness and derivation checks. 25 files, +1023 |
| `a9b9c11` | **Math Phase 0** — shared lift. `LabSection` → `ContentSection`, `SectionNav`, `primitives`, `ResourceLink` into `components/ui/`. 22 files |
| `c283cbe` | **Math Phase 1** — unit hub. `UNIT_SECTIONS`, nine framing sections, two reference units. 21 files, +1158 |
| `526a3b8` | **Math Phase 2** — lecture route. `LECTURE_SECTIONS`, six section types, `LectureNav`, sidebar progressive disclosure, first reference lecture. 21 files, +1352 |
| `e819407` | **Math Phase 3** — figures. `lib/figure/{scale,samples}.ts`, `Figure`/`Axes`/`PlotFigure`/`ScatterFigure`, `--figure-1/2/3`. 13 files, +1050 |
| `165481e` | 404 pages across the app |
| `3a606f3` | **PCA lecture + PCA coding lab, authored in one change.** 7 files, +1620 |

Ends the week at **2 of 17 units** and **2 of 218 lectures** authored, with the
remaining 216 visible, unlinked, and routing to nothing.

---

## Decisions

**Altitude: the lecture is the leaf.** The 13 content sections split 9 / 6
between the unit hub and the lecture. Recorded as Q1 in
`mathClassDevelopment.md` §11. Rejected: making the *unit* the leaf, which would
have meant 218 lectures with nowhere to live.

**Reversed mid-phase: hub pages keep the curriculum navigator.** Phase 1
originally planned a unit-level `SectionNav` in the sidebar slot. Building it
showed the rule that replaced it — hub pages (category, domain, unit) carry the
curriculum; leaf pages (lab, lecture) carry `SectionNav`. A reader on a hub is
choosing where to go next, so cross-curriculum reach beats intra-page jumping,
and swapping it would have removed the any-unit-from-any-unit reach the sidebar
exists for. This is in the roadmap as a struck-through checkbox rather than a
deleted one, deliberately.

**`FigureSpec` is a small closed set of declarative kinds, not a figure
language.** Grown one kind at a time when a lecture demands one. Q2 in §11.
Rejected: an expression parser, `eval`, and a registry of named generators —
all unnecessary once `samples()` let an author write a TypeScript function and
get type-checked literal numbers.

**Two figure kinds, not one, and not four.** One kind cannot tell you whether
the chrome is shared or fused to its only caller; two can. Plot and scatter are
the largest families in the survey and the ones the authored units needed.

**The figure palette is not the syntax palette.** Reusing `--syntax-*` was tried
first and fails colourblind separation when two colours must be told apart by
colour alone — green vs orange at ΔE 5.5 (protan) in light, blue vs purple at
ΔE 12.1 under *normal* vision in dark. Fine in a code listing where position
disambiguates; not fine for two lines on a chart. Blue / orange / magenta is the
triad that survives.

**Deliberate deviation from the dataviz guidance, stated rather than silent.**
That skill requires a hover/tooltip layer on any HTML/SVG chart. These are
textbook figures inside prose, server-rendered with no client JavaScript. Direct
labels replace tooltips; identity is never carried by colour alone regardless.

**A lecture cannot carry a link, by design.** `LectureDefinition` has no `href`
field anywhere. §11 Next Learning Paths is a *unit*-level section, so the
math → coding edge lives on the unit hub. Pairing a lecture with its lab means
authoring the lecture and upgrading the hub's `connections.methods[].lab`.

---

## Measurements

**The figure survey — 218 lectures, each assigned the kind of picture it wants.**
Phase 3 was narrowed against this rather than designed in the abstract.

| Kind | ≈ lectures |
| --- | ---: |
| Function plot | 64 |
| Network | 28 |
| Geometric diagram | 24 |
| Scatter | 22 |
| Vector field / phase portrait | 16 |
| Matrix heatmap | 14 |
| Distribution bars | 10 |
| Area / Venn | 8 |

≈186 of 218 want a figure. Plot is three times the next-largest family, which is
why it was never in doubt; scatter jumped the queue because it is what the one
authored lecture needed.

Figure palette validated with the dataviz skill's `validate_palette.js` — all
six checks, on **all** pairs rather than only adjacent ones, against `#ffffff`
and the dark `--card`.

---

## Next

Coding Lab Phase 4a — replace the textarea-over-`<pre>` editor with Monaco. The
Math Class is structurally complete through Phase 3; what remains there is
authoring, which is months and does not block anything.

---

## Worth noting

**Three figure layout rules came from looking at output, not from the spec.**
The procedure's last step is "render it and look at it", and it keeps earning
its place:

- The first scatter drawn with this code put a point label straight through its
  neighbour. The fix for that put it through a segment — hence `labelSide()`
  (labels turn inward in the last quarter of the plot).
- `LABEL_HALO` (`paint-order: stroke` in the surface colour) is the text
  equivalent of the ring on overlapping dots.
- `labelAnchors()` came from the PCA lecture specifically: two principal axes
  drawn through the same centre have the *same midpoint*, and the segment label
  sat at the midpoint — so both labels rendered at identical coordinates, one
  exactly on top of the other. Invisible in the data, obvious in the output.

**The pairing rule the PCA commit established.** A lab's §3 and §11 want to link
the *lecture* that derives the method, but `tests/content.test.ts` only allows
links to routable pages — so linking a planned lecture fails `npm test`.
Authoring the lab and its lecture together is what makes the specific link
legal. Authoring a lab alone is still fine; it links the unit hub and upgrades
later.

---

## Comments

All nine commits landed on Friday 7 August. The week was one long session rather
than distributed work, and the phase boundaries in the roadmap are what made
that survivable — each phase was independently mergeable and left `/math-class`
working, so the session could stop at any of six points without leaving the app
broken.

Worth watching whether that pattern repeats. A week that is really one day is
fine occasionally and is not a schedule.
