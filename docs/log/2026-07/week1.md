# Week 1 — 1–7 July 2026

> **Reconstructed** on 8 August 2026 from git history and from the roadmaps
> committed this week. No log was kept as the work happened.
>
> **Completed** is from commits and is reliable. **Decisions** come partly from
> `docs/roadmap/*` — written on 4 July, so contemporaneous — and partly from
> reading a four-commit design search in the history, which is inference and is
> marked as such.

**Status:** closed
**Commits:** 15, **all on Saturday 4 July**
**PRs merged:** #4 (`feature/platform-navigation`), #5 (`feature/framework-card-redesign`)

---

## Objective

Make the Math Class navigable for real — dynamic routes over the actual
curriculum instead of prototypes — give the platform a visual identity it can
keep, and write down what the three pillars are actually going to be before
building any more of them.

---

## To-do

- [x] Dynamic routes for `/math-class`, driven by the real curriculum
- [x] A sidebar that navigates the whole curriculum, not just the active unit
- [x] Switchable colour themes, with dark variants
- [x] Rework navbar and footer into real navigation
- [x] Build the three pillar pages
- [x] Write the roadmaps

---

## Completed

All fifteen commits landed on Saturday 4 July.

**Navigation and curriculum (PR #4)**

| Commit | What |
| --- | --- |
| `4ea2520` | **Math Class navigation via dynamic routes with the real curriculum.** 29 files, +790 / −660 |
| `e3df55c` | Sidebar switched to `next/link` with active-unit highlight |
| `c4c079f` | Supporting Materials and Next Learning Path links wired |
| `ba10234` | Sidebar became a **full-curriculum navigator** |
| `d6ad0ae` | Always-expanded tree |
| `1b7320c` | Capped height; non-active module units dimmed |
| `f68679a` | Content container widened for large screens |
| `92b2182` | **Switchable colour themes with a navbar picker.** 20 files |
| `10cdba6` | Dark variants for every theme |
| `3e8c648` | Navbar and footer reworked into real navigation |
| `b10a821` | **The three pillar pages.** `features/pillars/types.ts` |
| `9f3b292` | Merge PR #4 |

**Planning and polish (PR #5)**

| Commit | What |
| --- | --- |
| `cdf6beb` | **The roadmaps** — math class, coding lab, research application. `docs/roadmap.md` → `docs/roadmap/`. +1332 |
| `23c76fc` | Framework cards redesigned; math class layout aligned. 15 files |
| `65195ca` | Merge PR #5 |

---

## Decisions

**Three pillars, written down before being built.** The 1332-line roadmap commit
is the week's most consequential artifact. It produced `mathClass.md`,
`codingLab.md` and `biomedApplication.md` — the design documents that every
later development roadmap defers to. Writing them before the Coding Lab existed
is why its 13-section structure arrived complete three weeks later rather than
being discovered incrementally.

**The sidebar carries the whole curriculum, not the active unit.** Reached by a
visible four-commit search on the same day: `next/link` with an active
highlight → full-curriculum navigator → always-expanded tree → capped height
with non-active units dimmed. *Inferred from the sequence, but the endpoint was
later restated as an explicit rule during Math Phase 1 — hub pages carry the
curriculum, leaf pages carry `SectionNav` — and a planned reversal of it in
August was rejected on those grounds.*

**Theme is an attribute swap on `<html>`, not a rebuild.** `data-theme` picks
the colour family and `data-mode` picks light/dark, both as attributes with the
palettes in CSS variables. *This is why, in August, Monaco needed a
`MutationObserver` to repaint itself — the editor takes literal hex and cannot
read a variable, so it is the one part of the app that does not get theming for
free.*

**Three themes × two modes, all generated from variables.** No hex written
twice. Held through every subsequent addition — figures, syntax highlighting,
the Monaco theme.

---

## Measurements

—

*(None recorded.)*

---

## Next

Nothing for three weeks — see `week2.md` and `week3.md`. Work resumes on 26 July
with the Coding Lab.

---

## Worth noting

**Fifteen commits in one day, and then nothing for three weeks.** This is the
first appearance of the pattern that has characterised the project since: long
dormant stretches broken by very large single sessions. See the Comments in
`2026-08/week1.md`, where the same shape recurs.

**The roadmaps were written at the end of the session, not the start.**
`cdf6beb` lands after the whole navigation PR was merged. The three pillar pages
were built first and documented second — which may explain why the pillar
structure survived unchanged and the Math Class's internal structure needed
Phase 0 and Phase 1 corrections in August.

---

## Comments

This week set the platform's visual and navigational identity, and it has barely
been touched since — the navbar, footer, theme picker, and sidebar built on 4
July are substantially what ships today, five weeks later. The parts that have
needed rework are all *content structure*, not chrome.
