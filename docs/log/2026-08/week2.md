# Week 2 — 8–14 August 2026

**Status:** in progress (written 8 August)
**Commits so far:** 1 (`ee386e4`), plus uncommitted work in the tree

---

## Objective

Close Coding Lab Phase 4a — make a runnable listing a real editor rather than a
listing with a caret bolted on — and then get far enough into 4d that the
Explore stage stops being a description of a widget and starts being one.

---

## To-do

- [x] Phase 4a — Monaco, self-hosted, over the server-rendered `<pre>`
- [x] Settle Q7: what computes behind the experiment widget
- [x] `lib/experiment/` — the shared numeric core, with closed-form tests
- [x] Two new figure kinds: `bar` and `heatmap`
- [ ] `InteractiveWidget` — controls → worker → `analyze` → figures
- [ ] Per-lab `experiment.ts` for entropy and PCA; flip `status` to `"live"`
- [ ] Commit the Q7 / `lib/experiment` / figure-kind work

---

## Completed

| Commit | What |
| --- | --- |
| `ee386e4` | **Phase 4a — Monaco.** `lib/monaco/{editor,python,theme}.ts`, `scripts/sync-monaco.mjs`, `MonacoEditor.tsx`, `EditableSource.tsx`; `CodeEditor.tsx` deleted. 17 files, +1191 |

Uncommitted in the working tree:

- **Q7 spec and resolution** — `codingLabDevelopment.md` §7, a new section
- **`lib/experiment/`** — `random.ts`, `matrix.ts`, `eigen.ts` + `tests/experiment.test.ts` (25 tests)
- **Figure kinds `bar` and `heatmap`** — plus `bandScale()`, an optional
  categorical x on `Axes`, and a `scale` slot on `Figure`

---

## Decisions

**Q7 — TypeScript per lab, on a shared numeric core.** The widget is a *second*
implementation of ground the labs' Python already covers, deliberately.
Rejected: driving the learner's own Python through Pyodide (the numbers below
kill it), a JS/Python hybrid (buys two implementations *and* the boot cost), and
narrowing the authored parameter ranges until Python could keep up (gives up the
`d > n` regime the PCA spec exists to show). Recorded as §7 with the full
argument; the framing that settled it is that section 5 asks *how PCA works* and
section 7 asks *how PCA behaves*, and an instrument and a derivation have
genuinely different requirements.

**Correctness is checked against closed forms, not against the Python.** A
cross-check would need `python3` in CI or Pyodide in the test process, and would
only prove the two agree — not that either is right. A diagonal matrix has known
eigenvalues; data built from a known factor has a known leading direction, and
the angle to it is a readout the widget already puts on screen.

**PCA's `features` control capped at 2–120, down from 2–200.** At `n = 80`,
`d = 100` already crosses into `d > n` — the regime the control exists to show —
at 49 ms instead of 488 ms. The round number was not the pedagogy.

**Monaco's `vs/editor` entry, not `vs/editor/editor.main`.** The documented entry
drags in the TypeScript, JSON, HTML and CSS language services and their four web
workers — ~8 MB of worker alone — none of which is reachable for a corpus that
is entirely Python with a grammar we register ourselves.

**The sync script computes its subset instead of listing it.** Monaco 0.56
content-hashes its chunk names, so a hard-coded whitelist would be stale on
arrival *and* would fail quietly — by copying a file that is no longer the one
being imported. It walks the `define(id, [deps])` headers from the entry, and
follows the `require.toUrl("./assets/…")` string the editor uses to find its own
worker, which no dependency header mentions.

**Keybindings via `instance.onKeyDown`, not `editor.addCommand`.** See Worth
noting — this was a bug before it was a decision.

**`bar` and `heatmap` went into the shared `FigureSpec` union, not a
widget-only path.** Both are already in the Math Class's §13 survey (10 and 14
lectures), so the Coding Lab's widget pulled forward two kinds the other pillar
had deferred. Lectures get them at no further cost.

**The diverging ramp reuses figure slots 1 and 2** — blue ↔ orange with `--card`
as the neutral midpoint, mixed in OKLab. Reusing already-validated brand hues
beat inventing a pair, and warm-against-cool is exactly the "poles that read as
opposite" criterion.

---

## Measurements

**Monaco payload.** 6 files, **3.3 MB**, out of a `min/vs` that is ~40 MB.

**Cyclic Jacobi — the measurement that decided Q7.** The lab's own eigensolver,
ported verbatim to JS and run as authored in CPython, over the covariance of `d`
features. Frame budget is 16.7 ms; Pyodide is slower than CPython, so the right
column is a floor.

| n | d | JS | CPython |
| ---: | ---: | ---: | ---: |
| 80 | 6 | 0.5 ms | 1.2 ms |
| 200 | 20 | 2.5 ms | 37.9 ms |
| 200 | 50 | 11.1 ms | 572 ms |
| 200 | 100 | 49.1 ms | 4 513 ms |
| 200 | 200 | 487.5 ms | ~40 s (extrapolated) |

This also disproved a premise the project was carrying: Q1's implied "JS ⇒ 60
fps" was measured against entropy over 64 bins and does not generalise. Q1 now
carries an amendment saying so.

**Diverging poles, validated in both modes** with `validate_palette.js`: all
checks pass, worst CVD pair ΔE **25.2** protan light / **22.9** dark, against
the ≥ 8 target.

**Phase 4a, verified in Chrome** rather than only in the type checker: `<pre>`
and editor both paint `from` at `#8250df` and both measure `13px/21px`; listing
height 1250 px before and after the handover.

---

## Next

`InteractiveWidget` — controls → worker → `analyze` → the new figure kinds, with
cheap controls on the drag path and expensive ones behind a commit button. Then
the per-lab `experiment.ts` for entropy and PCA, which is what flips each
`experiment.status` to `"live"` and closes Phase 4.

Nothing is blocking. The uncommitted work should land as a commit before the
widget starts on top of it.

---

## Worth noting

**`addCommand` is page-global, not per-editor.** Standalone Monaco editors on
one page share a keybinding service, so five listings each registering ⌘↵ leave
five indistinguishable rules and the resolver picks one — pressing ⌘↵ in listing
1 ran whichever listing registered last. Invisible with one editor on a page and
wrong with two, which is the kind of bug that only appears in the running app.

**A test that passed for the wrong reason.** The first eigenvector-orientation
test resampled a single fixed structure whose sign Jacobi happened to get right
every time, so it passed with the orientation code removed. Found by mutation
testing, not by reading. Replaced with a direct postcondition check over 60
random symmetric matrices — raw Jacobi violates it on 82 of 360 eigenvectors.
**Worth generalising: after writing a test for a subtle property, break the
implementation and confirm the test fails.**

**`getComputedStyle` returns `--card` as `#fff`** even though `globals.css`
writes `#ffffff`. A theme reader that only accepts 6-digit hex drops it silently,
Monaco substitutes its own near-white, and the listing shifts by one part in 255
when the editor mounts. Silent, cosmetic, and exactly the sort of thing that is
never found later.

**Heatmap seams.** 120 columns across 520 px is 4.33 px each; two abutting rects
at fractional coordinates leave an antialiased seam, which tiles a solid field
with white pinstripes that read as *data*. Caught by rendering a constant-value
heatmap as a deliberate seam detector.

**Rendering the figures found four defects the type checker could not**, all in
one pass: negative bars rounding the baseline end instead of the data end, their
labels rendering inside the bar, the seams above, and long column labels running
off the left of the viewBox (`IGHV3-23-variant` → `-23-variant`, which looks
like a different gene rather than a truncation).

**Next.js leaves stale route types in `.next/dev/types/`** after a route is
deleted, and `tsc` reports them as source errors. `rm -rf .next/dev` clears it.

---

## Comments

The week's pattern was that the plan was right about *what* and wrong about
*how*, twice — the Monaco whitelist could not be a list, and the widget's
compute could not be the learner's Python. Both were caught by doing the thing
rather than by re-reading the plan, and both are now written into the roadmap as
amendments rather than as quiet edits.

The Jacobi benchmark is the piece of this week most likely to be wanted again
and hardest to re-derive, which is the argument for the Measurements section
existing at all.
