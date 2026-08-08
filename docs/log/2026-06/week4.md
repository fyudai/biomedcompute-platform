# Week 4 — 22–30 June 2026

> **Reconstructed** on 8 August 2026 from git history. No log was kept at the
> time.
>
> **Completed** is from commits and is reliable. **Decisions** are inferred from
> what the code did — they are marked as such, and are weaker evidence than
> week 3's, which came from a document written that week.

**Status:** closed
**Commits:** 6, across Wed 24 – Mon 29 June (9 calendar days, 4 working)

---

## Objective

Turn the landing page's four framework cards into somewhere to go: real page
structures, and the first content registry so the curriculum lives as data
rather than as markup.

---

## To-do

- [x] Page structures and folders for the four frameworks
- [x] Placeholder pages reachable from the landing CTAs
- [x] Base of the content registry
- [x] Math Class dashboard layout
- [x] Unit dashboard prototype
- [x] Supplementary materials and next-learning-path cards

---

## Completed

| Date | Commit | What |
| --- | --- | --- |
| Wed 24 | `db6026b` | Page structures and folders; `features/navigation/route.ts` |
| Wed 24 | `4940dd5` | Placeholder pages for all four frameworks, reachable from the CTAs |
| Fri 26 | `e903a89` | **Base of the content registry** — `features/content/types.ts`. +159 |
| Sun 28 | `0552d41` | Math Class dashboard layout |
| Sun 28 | `0c2125d` | **First prototypes of the math and unit dashboards.** `features/math-content/types.ts` appears. 37 files, +1122 |
| Mon 29 | `c6459ec` | `SupportCard` and `NextLearningCard` for the unit page |

---

## Decisions

*Inferred from the code, not from a document written at the time.*

**The curriculum is typed data, not markup.** `features/content/types.ts` on
26 June is the first version of a decision that has held ever since and was
later restated explicitly as Q3 in `codingLabDevelopment.md` — structured
TypeScript data objects, so cross-links are type-checked and the section
contract keeps every page uniform. Everything authored since, in both pillars,
depends on this.

**`features/` holds data and types; `components/` holds rendering.** Established
in week 3 and applied here for the first time at scale — the 28 June commit
touches 37 files across both trees without mixing them.

**A separate `math-content` registry, split from the generic `content` one.**
`features/math-content/types.ts` appears on 28 June alongside the existing
`features/content/`. The split anticipated per-pillar content models, which is
what the Coding Lab got in July.

---

## Measurements

—

---

## Next

Wire the math dashboards to dynamic routes with the real curriculum behind them,
rather than prototypes with placeholder data.

---

## Worth noting

**`features/navigation/route.ts` — singular.** Later `routes.ts`. Trivial, but
it is the file that became the single source of truth for every path in the app,
and it started as an afterthought in a commit about folders.

**The 28 June commit is the month's largest** (37 files, +1122) and is where the
Math Class stops being a placeholder. Everything in `mathClassDevelopment.md`'s
Phase 0 and 1 — the id migration, the unit hub rebuild — is a later correction to
structures first laid down here.

---

## Comments

Four working days spread across nine calendar days, with the work clustered on a
Wednesday, a Friday, a Sunday and a Monday. The month ends with both pillars
represented in the routing but only the Math Class having any real structure —
the Coding Lab would not get its content model for another four weeks.
