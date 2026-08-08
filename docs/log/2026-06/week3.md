# Week 3 — 15–21 June 2026

> **Reconstructed** on 8 August 2026 from git history and from documents
> committed at the time. No log was kept as the work happened.
>
> **Completed** is taken from commits and is reliable. **Decisions** are
> recovered from `docs/product-spec.md`, which was written this week and states
> them directly — they are quoted, not inferred. **Measurements** is empty
> because none were recorded.

**Status:** closed — the project's first week
**Commits:** 15, across Mon 15 – Fri 19 June
**PRs merged:** #1, #2 (`feature/landing-page`), #3 (`feature/landing-page-v2`)

---

## Objective

Start the platform: get a Next.js app standing, decide what the product *is* in
writing, and put a landing page in front of it that states the four frameworks
clearly enough to build against.

---

## To-do

- [x] Repository, README, `.gitignore`
- [x] Next.js app infrastructure
- [x] Write the product specification
- [x] Frontend architecture — shared types and the feature/component split
- [x] Landing page prototype
- [x] Rework the hero around the four frameworks

---

## Completed

**Mon 15 June — inception (6 commits)**

| Commit | What |
| --- | --- |
| `d933785` | Initial commit |
| `a2ecf1d` | README |
| `2872022` | `.gitignore` |
| `e6a8b3b` | **Next.js app infrastructure.** 18 files, +7064 (scaffold) |
| `55ffbb7` | First page of the platform |
| `b30ca32` | Default functions on `/app/about` and `/app/modules` to stop route errors |

**Tue 16 June — what the product is (2 commits)**

| Commit | What |
| --- | --- |
| `cbd02cc` | **`docs/product-spec.md`** — 85 lines. The founding document |
| `71cda42` | Frontend architecture — `types/common.ts`, the `features/` + `components/` split. 17 files |

**Wed 17 – Fri 19 June — the landing page (7 commits)**

| Commit | What |
| --- | --- |
| `f11210a` | First prototype: Navigation, Hero, Framework, Labs, Vision, Footer. 10 files, +349 |
| `14878b6` | Merge PR #1 (`feature/landing-page`) |
| `634fe47` | Syntax cleanup |
| `e09a7fb` | Merge PR #2 (`feature/landing-page`) |
| `0e263f5` | Hero rebuilt around **four CTA buttons**; `Labratories.tsx` moved to `components/landing/archive/` |
| `82a2535` | Framework sections named: math foundation, computational methods, research application, journal clubs. +236 |
| `cc43fc4` | Merge PR #3 (`feature/landing-page-v2`) |

---

## Decisions

These are quoted from `docs/product-spec.md` (effective 16 June 2026), not
reconstructed. They are the constraints everything since has been built against,
and two of them are still doing load-bearing work two months later.

**The three-stage framework: Understand → Build → Explore.** Stated as
"designed to mirror how scientists and engineers develop computational intuition
in real research environments" — Understand is theory, Build is implementing the
algorithm by hand, Explore is interactive parameter experimentation. *This is
the spine of every Coding Lab's 13 sections and every Math Class lecture's six,
and it is why an inert Explore stage is treated as a gap rather than a
nice-to-have.*

**"Interactive code execution with response time below 2 seconds for standard
computational tasks."** A performance criterion written before any code
execution existed. *It is the origin of the Coding Lab's Q1 — which found the
< 2 s target is really two budgets that one runtime cannot serve — and, through
that, of the August benchmark that capped the PCA widget's feature slider.*

**Python, in-browser, for scientific computing.** Named in the functional
requirements. Later constrained further: standard library only, no third-party
wheels.

**Six computational domains** — signal processing, biomedical image analysis,
machine learning, statistical modelling, bioinformatics, dynamical systems.
These became the Coding Lab's six domain routes essentially unchanged.

**Four frameworks on the landing page**, settled on 19 June after a first pass
that had a different shape: math foundation, computational methods, research
application, journal clubs.

---

## Measurements

—

*(None recorded. The < 2 s target above is a stated criterion rather than a
measurement — nothing was measured against it until August.)*

---

## Next

Page structures for the four frameworks, and the beginning of a content registry
so the curriculum is data rather than markup.

---

## Worth noting

**A landing section was cut in week one and kept, not deleted.**
`Labratories.tsx` was moved to `components/landing/archive/` on 19 June rather
than removed. The archive folder survived until 31 July, when it was finally
deleted in `d9b4814`. Six weeks is a long time to carry a dead file, and the
lesson is mild: archiving in-tree defers a decision rather than making one.

**The product spec was written on day two, before the landing page.** That
ordering is visible in everything after it — the framework names, the domain
list, and the routes all trace back to a document that predates the code.

---

## Comments

Five consecutive working days, 15 commits, three PRs — the densest and most
regular stretch in the project's history so far. Nothing since has looked like
this; from July onward the pattern is long gaps punctuated by very large single
days.

Worth stating plainly since this file is reconstructed: the commit messages from
this week are terse and contain several typos (`prtotype`, `platfome`,
`Labratories`). They were written as personal checkpoints, not as a record for
anyone else. That is precisely the gap this log exists to close.
