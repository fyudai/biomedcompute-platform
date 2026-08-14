# Curriculum

The syllabus, written down. Four files: one per pillar, plus the map that
connects them.

```
docs/curriculum/
  README.md                  ← this file: the convention
  math-class.md              ← 3 categories · 17 units · 68 chapters
  coding-labs.md             ← 6 domains · 25 labs
  research-applications.md   ← 6 domains · applications
  subject-map.md             ← the cross-pillar links, one row per math unit
```

## What these files are for

`features/math-content/` and `features/coding-content/` already hold the
curriculum as data, and the site renders from them. So these files are not the
syllabus — they are the two things the data cannot hold:

1. **The shape at a readable altitude.** 218 lectures spread across 21
   directories cannot be read as a curriculum. A reader who wants to know what
   the platform teaches should not have to open 21 files.
2. **The links between pillars.** A math unit's `nextPaths` names its labs and
   applications, but only for the two units authored so far. `subject-map.md`
   holds the whole intended web, including the parts no unit hub has been
   written for yet.

**The registry is the source of truth for what exists. These files are the
source of truth for what is planned, and for how the three pillars connect.**
Where a file and the registry disagree about something that exists, the file is
wrong.

## Rules

1. **Every entry carries its registry id**, in backticks, next to its title.
   The id is what makes a line checkable against `features/*/data.ts` and what
   the URL is built from. A title can be reworded freely; an id cannot.
2. **Stop at the documented altitude.** Math goes category → unit → chapter and
   stops; the 218 lecture titles live in the data and are not copied here.
   Coding goes domain → lab. Applications go domain → application. Going deeper
   would duplicate the registry, and a duplicate drifts.
3. **Status mirrors the registry**, never anticipates it. A lab is `available`
   here only when it is `available` there. Everything else is `planned`, which
   is nearly all of it, and saying so plainly is the point.
4. **Do not invent citations.** A research application without its paper
   identified says `—`, not a plausible-looking reference. An empty field is
   information; a wrong one is a trap.
5. **Record a decision where it is made, and link.** Curriculum decisions with
   a home in `docs/roadmap/` get a pointer here, not a copy. Ones made here get
   a line in that week's `docs/log/` file.

## Where the counts stand

As of **14 August 2026**, read from the registry:

| Pillar | Structure | Authored |
| --- | --- | --- |
| Math Class | 3 categories, 17 units, 68 chapters, 218 lectures | **2 lectures**, 2 unit hubs |
| Coding Lab | 6 domains, 25 labs | **2 labs** |
| Research Applications | 6 domains, 0 applications | **0** |

Research Applications has no registry of its own yet — only six topic cards in
`features/content/data/applicationData.ts`, all `planned`, with no dynamic
route behind them. So `research-applications.md` is the one file here that runs
*ahead* of the code rather than behind it: it is the authoring queue, not a
description.

## Keeping this honest

These files drift the moment someone adds a unit and forgets one of them. The
fix is not diligence, it is `tests/content.test.ts`, which already asserts that
ids are unique and that every authored `href` resolves. The same test should
parse the id in every backtick here and assert both directions:

- every id named in these files exists in the registry, and
- every unit, chapter, lab and domain in the registry is named here.

Until that check exists, treat the counts above as of their date and re-derive
them before trusting them.

## Open decisions

Two questions these files surfaced and cannot answer on their own. Both belong
in a `docs/log/` entry once decided, with the rejected option recorded.

**Q — Is there a scientific-computing on-ramp domain?**
An earlier draft of `coding-labs.md` opened with a "Scientific Computing &
Numerical Methods" domain — Python fundamentals, NumPy, broadcasting,
floating-point. No such domain exists in `features/coding-content/data.ts`, and
the six that do exist all assume Python and NumPy on day one. The Coding Lab's
"Build Before Libraries" principle (`docs/roadmap/codingLab.md`) implies the
on-ramp is wanted somewhere. Either it becomes a seventh domain or the
prerequisite is stated explicitly on every domain hub. Currently neither.
*This file documents the six domains that exist; the proposal is recorded here
and nowhere else.*

**Q — Where does Numerical Methods belong?**
An earlier draft placed it under Computational Mathematics. The registry places
it in Core Foundations (unit 6). The registry wins for now and this file
follows it, but the argument was never written down: numerical error is a
prerequisite for the Fourier and ODE units, which sit in Computational
Mathematics, so the placement is not obvious either way.
