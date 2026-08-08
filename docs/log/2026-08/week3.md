# Week 3 — 15–21 August 2026

> **Not started.** Written 8 August as a scaffold. Everything below the Objective
> is provisional — the objective is drawn from the roadmap's critical path, not
> from work that has happened. Nothing here records an accomplishment.

---

## Objective

*(Provisional. Rewritten 8 August — the original plan for this week was to
finish Phase 4d, and week 2 closed the whole of Phase 4 instead, so everything
this file used to list is already done.)*

**Phase 5 — biomedical dataset integration.** The reference lab's section 8
describes its data without loading any, which makes it the last section in the
13 that is inert on an otherwise complete lab. It is also the section that
connects a method to the platform's actual subject, so it is worth more than its
position in the list suggests.

The constraint that shapes it: the Pyodide runtime ships `python_stdlib.zip` and
no third-party wheels, and `public/pyodide.worker.js` never calls `loadPackage`.
A dataset therefore has to be small, plain, and parseable without numpy or
pandas — which is a real design constraint on *which* dataset, not just on how
it loads.

Revise at the start of the week.

---

## To-do

*(Provisional, from `codingLabDevelopment.md` §3.)*

- [ ] Choose a bundled sample — small EEG or genomics, stdlib-parseable
- [ ] Decide how it is served and cached: alongside `public/pyodide/`, or as
      authored TypeScript data like every other content type
- [ ] `DatasetCard` loads and previews it rather than describing it
- [ ] The reference lab demonstrates its method on real biomedical data
- [ ] Checker rules for a live dataset, mirroring the live-experiment ones

---

## Completed

—

## Decisions

—

## Measurements

—

## Next

—

## Worth noting

—

## Comments

—
