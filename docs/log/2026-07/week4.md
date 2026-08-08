# Week 4 — 22–31 July 2026

> **Reconstructed** on 8 August 2026 from git history and from the roadmap as it
> stood in each commit. No log was kept as the work happened.
>
> **Completed** is from commits and is reliable. **Decisions** are unusually well
> evidenced for a reconstructed week: `codingLabDevelopment.md` was edited inside
> these commits, so the open questions can be seen changing state — Q1 is open on
> 26 July and resolved on 27 July, in the diff.

**Status:** closed
**Commits:** 10, across Sun 26 – Fri 31 July (3 working days in a 10-day week)
**PRs merged:** #6 (`feature/coding-lab`)

---

## Objective

Build the Coding Lab: a content model, real lab routes, and — the part that had
been deferred since the product spec — an actual Python runtime in the browser.
Then bring the rest of the platform up to the standard the two pillars now set.

---

## To-do

- [x] Write the Coding Lab's development roadmap
- [x] Resolve Q1 — the code execution model
- [x] Coding Lab content model and lab routes (Phases 0–2)
- [x] Python runtime in a worker (Phase 4b)
- [x] A checker for the content model
- [x] Bring the landing page and framework pages up to date
- [ ] Make the navbar search functional — shipped deliberately inert

---

## Completed

**Sun 26 July — planning**

| Commit | What |
| --- | --- |
| `45b0a5c` | `codingLabDevelopment.md`, +222. Q1 posed as *"the biggest architectural decision"*, explicitly unresolved; the critical path reads `Phase 4 ◀── needs Q1 resolved` |

**Mon 27 July — the Coding Lab**

| Commit | What |
| --- | --- |
| `74698e5` | **Content model, lab routes, and the Python runtime.** 53 files, +4494. `scripts/sync-pyodide.mjs`, `public/pyodide.worker.js`, the 13-section lab structure, the reference lab. Q1 marked resolved in the same commit |

**Fri 31 July — bringing the rest up to standard (8 commits)**

| Commit | What |
| --- | --- |
| `d9b4814` | Approach sections moved from the pillars to the landing page; `components/landing/archive/` finally deleted |
| `e359ec5` | Merge PR #6 (`feature/coding-lab`) |
| `8ac68c3` | Design pass — navbar, mobile layouts, `SidebarPanel`. 42 files |
| `c0301f3` | **"Improved data integrity" — `tests/content.test.ts`, +446.** The checker is born. 18 files |
| `28a91e7` | Fixed auto-scroll landing under the fixed navbar |
| `ea00eb7` | Landing page rewritten against what the two pillars actually do now |
| `b5e1be4` | Improvements across all four framework pages |
| `645ac82` | Navbar and footer upgraded; search input added, **non-functional** |

---

## Decisions

**Q1 — code execution model. Posed 26 July, resolved 27 July.** In-browser
Pyodide in a module worker, loaded lazily, with JS for the interactive loop. The
reasoning, quoted from the roadmap as it was written that day: the product
spec's *"< 2 s"* target is really **two budgets, and one runtime cannot serve
both** — 16 ms for dragging a slider, versus a one-time boot for running the
from-scratch listing. "Entropy over 64 bins is a few lines of JS that run on
every pointer-move; shipping ~12 MB of WASM to compute it would be worse on
every axis."

*This is the single most consequential decision in the project's history so far,
and it traces in a straight line from a performance criterion written on 16 June
to a benchmark run on 8 August — which then amended it. See
`2026-08/week2.md`: the 16 ms half of this table was measured against entropy
and does not generalise to PCA.*

**No backend, no server sandbox.** A corollary of Q1, and the reason the
platform is still a static export.

**Standard library only — no third-party wheels.** `sync-pyodide.mjs` ships
`python_stdlib.zip` and nothing else, and the worker never calls `loadPackage`.
*Inferred from the code on 27 July; confirmed as a real standard in August, when
the PCA lab needed an eigensolver and wrote one by hand rather than reaching for
numpy.*

**Cancellation is `worker.terminate()`, not a message.** Python holds the
worker's only thread, so a runaway loop would never read one.

**Domain → lab, three levels** (Q2), **structured TypeScript data objects
rather than MDX** (Q3), and **Information Theory / entropy as the reference
lab** (Q4) — all settled in the 26–27 July pair.

**A checker, not a test suite.** `tests/content.test.ts` arrives at 446 lines
under the message "improved data integrity". The distinction it draws: the
compiler proves the content is well *typed*, and cannot prove it is well
*formed* — that a derived `href` matches its route, that a `requires` id names a
listing that exists, that an authored link lands somewhere real. Those are
exactly the mistakes authoring produces, and there were 24 labs and 19 units
still to author.

---

## Measurements

**Pyodide runtime: ~12 MB** of wasm and zipped stdlib. Booted on first Run, never
on page load — so the cost is paid only by learners who execute something.

---

## Next

The Math Class's structural work — Phases 0 through 3 — which had been deferred
while the Coding Lab caught up. See `2026-08/week1.md`.

---

## Worth noting

**Q1 was posed and resolved one day apart, and the answer shipped in the same
commit as the question's resolution.** The roadmap edit and the working runtime
are the same diff. Fast, and it worked — but it means the alternatives were never
written down as rejected options, only the chosen one as a resolution. The
August decisions (Q5, Q7) were recorded with their rejected alternatives in
tables, which is the better pattern and probably a reaction to this.

**The search input shipped deliberately non-functional** and still is — it wears
a `SOON` badge in the navbar. Worth tracking so it does not quietly become
permanent.

**`components/landing/archive/` was deleted after six weeks**, having been
created on 19 June to avoid deleting a landing section. The deferred decision
cost nothing, but it took a whole-platform cleanup pass to finally make it.

**The 27 July commit is the largest in the project's history** — 53 files, +4494
— and contains three phases plus a runtime. Large enough that its individual
decisions are not separable in the history, which is part of why this week's
entry leans on the roadmap diff rather than on the commits.

---

## Comments

Three working days, ten commits, and the Coding Lab went from a roadmap to a
pillar with a working Python interpreter in it. The Friday session is a
recognisable shape: after the big feature lands, a sweep that brings everything
*else* up to the standard the new thing set — landing page, framework pages,
navbar, mobile, and the checker that would keep it all honest afterwards.

The month's rhythm was 15 commits on 4 July, nothing for three weeks, then 10
commits across three days at the end. Two very productive days separated by a
long gap.
