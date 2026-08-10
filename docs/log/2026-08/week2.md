# Week 2 — 8–14 August 2026

**Status:** in progress (written 8 August, extended 10 August)
**Commits so far:** 3 (`ee386e4`, `9f7b1b8`, `22491cc`), plus uncommitted work in
the tree

---

## Objective

Close Coding Lab Phase 4a — make a runnable listing a real editor rather than a
listing with a caret bolted on — and then get far enough into 4d that the
Explore stage stops being a description of a widget and starts being one.

**Met, and then some: Phase 4 is closed.** Both authored labs now run the whole
Understand → Build → Explore arc end to end.

---

## To-do

- [x] Phase 4a — Monaco, self-hosted, over the server-rendered `<pre>`
- [x] Settle Q7: what computes behind the experiment widget
- [x] `lib/experiment/` — the shared numeric core, with closed-form tests
- [x] Two new figure kinds: `bar` and `heatmap`
- [x] Commit the Q7 / `lib/experiment` / figure-kind work — `9f7b1b8`
- [x] The experiment contract and registry
- [x] `InteractiveWidget` — controls → `run()` → figures
- [x] Per-lab `experiment.ts` for entropy and PCA; flip `status` to `"live"`
- [x] Checker rules for live experiments; closed-form tests for both modules
- [x] Commit the 4d work — `22491cc`
- [x] Make `runnable.demo` a visible, editable pane (10 Aug)
- [x] Draft Q9 — what "from scratch" asks of the learner
- [ ] Run the Q9 experiment: blank a listing, fill it from §4's pseudocode alone
- [ ] Pose Q8 — how a bundled dataset reaches its three consumers
- [ ] Phase 5 — biomedical dataset integration

---

## Completed

| Commit | What |
| --- | --- |
| `ee386e4` | **Phase 4a — Monaco.** `lib/monaco/{editor,python,theme}.ts`, `scripts/sync-monaco.mjs`, `MonacoEditor.tsx`, `EditableSource.tsx`; `CodeEditor.tsx` deleted. 17 files, +1191 |
| `9f7b1b8` | Q7's spec and resolution, `lib/experiment/`, the `bar` and `heatmap` figure kinds, and the weekly log files |
| `22491cc` | **Phase 4d — the experiment widget.** `InteractiveWidget.tsx`, the experiment contract and registry, both per-lab `experiment.ts`, the `line` overlay and label deconfliction, 4 checker rules and 16 closed-form tests. 18 files, +1834 |

Uncommitted in the working tree — **the §5 demo pane** (10 Aug):

- **`RunnableCode.tsx`** — `runnable.demo` renders as a second editable pane
  under the listing, behind a "Try it" bar, instead of being concatenated at run
  time and never shown
- **`PythonRuntime.tsx`** — `demoKey()`, demos seeded into `authored`/`sources`
  so they get dirty-state and Revert, and `run()` composing from the edited demo
  rather than the authored string
- **`codingLabDevelopment.md`** — Q8 and Q9 opened in §6; Q9 written out in full
  as a new §9

What was committed as Phase 4d earlier in the week:

- **`features/coding-content/experiment.ts`** — the `run(params, seed)` contract
  and a registry of dynamic imports
- **`InteractiveWidget.tsx`** — controls, param state, seed, compute, figures,
  readouts, and the commit-mode budget
- **Per-lab `experiment.ts`** for entropy and PCA; both flipped to
  `status: "live"`, with machine-readable control bounds authored into `data.ts`
- **`tests/experiments.test.ts`** — 16 closed-form tests, plus four new checker
  rules in `content.test.ts` for live experiments
- **A `line` overlay on `BarFigure`**, and end-label deconfliction in
  `PlotFigure` — both forced by figures this phase produced

Ends the week's work so far at **107 tests**, `tsc` / `eslint` / `next build`
clean, and Phase 4 complete.

---

## Decisions

**`runnable.demo` is rendered, not hidden — and it is editable without pressing
Edit.** The demo was appended to the source at run time and shown nowhere, so a
learner read a table whose columns, sample sizes and `random.seed(7)` were
defined in code they could not see, and could edit the implementation but not
the call. Rejected: **merging the demo into the listing body** — `PythonRuntime`
runs a dependency for its definitions only and appends the demo of the listing
actually clicked, so merging would make running listing 3 replay listings 1 and
2's output; and **putting it behind a disclosure**, which is the same defect with
a chevron on it. Editable by default because reading is the right default for an
implementation and the wrong one for the learner's own question — gating it would
have kept half the problem.

**Q9 opened, not answered.** §5 hands over a finished implementation, so
"Implementation From Scratch" currently means reading one. Recommendation in
roadmap §9 is a Read / Build toggle with authored gaps and closed-form
assertions; rejected there are blank-by-default (dead-ends §6–§10, which all
treat §5 as the reference), mechanically generated gaps, and a separate workbook
route. **Deliberately left open** — its premise is that §4's pseudocode is a
sufficient scaffold, and that is an experiment, not an argument.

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
eigenvalues; a uniform distribution has entropy `log₂K` exactly; data built from
known directions has a known signal subspace, and the angle to it is a readout
the widget puts on screen. *Amended later the same day: the readout was
originally the angle to a single generating factor, which turned out to be
ill-posed — see Worth noting.*

**The Explore compute gets a commit button, not a Web Worker** — a deviation
from what 4d specified, decided on the measurement. ~85 ms at PCA's capped 120
features is enough to drop frames on a drag and nowhere near enough to justify a
worker, a serialization protocol, and a second build path for the experiment
modules. The widget **times its own `run()`** instead: under 50 ms it recomputes
as you drag, over it that lab waits for *Update*. The threshold is measured on
the learner's machine rather than guessed on ours, and no author has to set a
flag correctly. A `requestAnimationFrame` coalescer underneath means a fast drag
computes once per frame with the newest parameters rather than once per pixel.

**A control is authored twice: prose, and machine-readable.** `range` and
`description` stay as they are — 23 of 25 labs are `planned` and render as a
description, and "0 – 2 (standard deviations)" says more to a reader than a pair
of numbers. `min`/`max`/`step`/`options`/`initial` are optional alongside them,
and the checker demands them **only once `status` flips to `"live"`**. Writing a
spec stays cheap; making one move is where the cost lands.

**The experiment module is imported by the widget, never passed to it.** A lab
page is a Server Component and functions do not cross that boundary, so a `run`
on the content object would be unserializable. A registry of literal `import()`
calls keyed by `<domain>/<lab>` is the way across, and it keeps every lab's
compute out of every other lab's bundle.

**A cumulative total is a line, not a bar.** `BarFigure` gained an optional
`line` overlay — same y axis, so not a dual-axis chart, which is never correct.
A bar's height is a magnitude *at* a category; a running total is a total
*through* it, and drawing both as bars buried the scree plot's elbow, which is
the one thing that figure exists to show.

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

**The demo pane, verified in the served HTML** (dev server, scripts stripped):

| Lab | Listings | Demos | "Try it" panes rendered | `<pre>` blocks |
| --- | ---: | ---: | ---: | ---: |
| information-theory/entropy | 4 | 4 | 4 | 9 (4 + 4 + §4 pseudocode) |
| machine-learning/pca | 5 | 5 | 5 | 11 (5 + 5 + §4 pseudocode) |

Each demo appears exactly once, syntax-highlighted, server-rendered. Suite at
**107 tests**, `tsc` and `eslint` clean.

**Still unmeasured, and it is the one that matters:** this doubles the Monaco
instances on a lab page — 8 on entropy, 10 on PCA, against 4 and 5 before. Not
checked in a browser yet. If it costs anything, the fallback is a two-line
change (render the demo as a `SourceBox` and mount Monaco on Edit).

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

**Phase 4d, verified the same way.** Numbers the widgets actually put on screen:

| Check | Result |
| --- | --- |
| Uniform over K = 64 | 6.000 bits against a 6.000-bit ceiling, 100.0% efficiency |
| Estimating on, N = 200 | bias −0.311 bits (negative, as the theory requires) |
| PCA default | PC1 41.3%, PC1+PC2 61.9%, 6.9° off the signal subspace |
| *Center the data* unchecked | PC1 **41.3% → 97.8%**, subspace readout withheld |
| Feature slider 24 → 120 | commit mode engages, figures grey out, Update applies then disables |
| Console errors, both labs | none |

**The readout stability that forced a redesign.** "Angle to the true generating
factor", measured across eight seeds at identical parameters: **1.2° to 43.9°**.
After reframing it as the angle off the signal *subspace*: **0.6° to 1.2°**, and
identical to the unambiguous single-factor case.

**Compute budget.** 50 ms is the drag threshold. Nothing in the entropy lab
approaches it; PCA crosses it near the top of its feature range, which is the
only place commit mode engages.

---

## Next

**Two contract questions before Phase 6 authoring resumes**, for the same
reason in both cases: 23 labs authored against a contract that then changes is
23 rewrites.

- **Q8 — how a bundled dataset reaches its three consumers.** Phase 5's real
  question, not yet posed. §8 renders prose, §5's Python has the stdlib and no
  route for a file, §7's widget computes in JS off a synthetic generator.
  Delivery format, size cap, worker-protocol change and provenance fields all
  fall out of it.
- **Q9 — run the experiment before deciding.** Blank `entropy()`'s summation
  loop and try to fill it from §4's pseudocode alone. If the pseudocode is not a
  sufficient scaffold, the recommendation in roadmap §9 fails on its premise.

**Phase 5 itself is gated on neither** and stays the current phase. Start with a
small bundled EEG or genomics sample on the reference lab — entropy's binned
spike train is stdlib-parseable; PCA's expression matrix is the right second
target, not the first.

Blocking nothing. The demo-pane work needs a browser pass and a commit.

---

## Worth noting

**Grepping the served HTML for source text does not work, and fails as a false
negative.** `CodeSource` wraps every token in its own `<span>`, so `random.seed`
is split across three of them and `grep` reports zero occurrences of code that is
plainly on the page. Two minutes were spent believing the demo pane had not
rendered. Strip the tags before matching, or match a single token.

**A hidden `demo` was hiding teaching, not just plumbing.** The entropy lab's
fourth listing ends its demo with `# Try breaking one: drop the max(nats, 0.0)
clamp in entropy() and rerun.` — an instruction addressed to the learner, in a
pane the learner could not open. Four demos, and the two most interesting things
in the section (that comment, and the experiment design in the estimator table)
were both in them.

**The centring control was inert, and the test caught it.** The PCA widget's
generator produced zero-mean data, so switching *Center the data* off changed
almost nothing — 58.1% against 57.5% — and the lab's headline demonstration did
nothing at all. Section 5's own Python offsets every feature by 5.0; the widget's
generator did not. The offset is not decoration in either place: with the cloud
on the origin there is no mean for PC1 to swing to. Fixed, and now 41.3% → 97.8%.

**A readout that was measuring an ill-posed quantity.** The spec asks for "the
angle between the recovered PC1 and the true generating factor". Measured across
seeds at identical parameters, that number ran 1° to 44°. It is not an
eigensolver bug — it is the near-degenerate eigenvector problem: when two factors
have comparable variance the *plane* they span is pinned down firmly and the
split within it is not, so PC1 rotates freely inside it and is still a perfectly
correct answer.

Shipping that as a headline readout would have taught that PCA is unreliable,
when the truth is subtler and more useful — PCA recovers the signal *subspace*
reliably, and the individual axes inside it only when their variances separate.
The readout now measures the angle off the subspace: well-posed at any factor
count, identical to the spec's question when there is one factor, and still
degrading with noise. The within-subspace instability is not hidden — it is what
"Draw new sample" exposes in the loading heatmap, which is where the lab's own
spec says to look for it.

**Two figure defects that only a computed figure could produce.** A cumulative
curve's first point always equals the first bar, so it landed exactly on that
bar's value label every time; and three estimators converging on the same value
stacked all three end labels on one pixel. Neither was reachable from the
authored lecture figures — they need data that a control produces.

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
*how* — three times now. The Monaco whitelist could not be a list, the widget's
compute could not be the learner's Python, and 4d's Web Worker was solving a
problem the measurements say does not exist at this scale. Every one was caught
by doing the thing rather than by re-reading the plan, and every one is in the
roadmap as a stated amendment rather than a quiet edit.

**The sharper pattern, though, is that running it beat reading it every single
time.** Six defects this week — the page-global keybinding, the vacuous
orientation test, the heatmap seams, the clipped column labels, the inert
centring control, the ill-posed readout — and not one was visible to `tsc`,
`eslint`, or a careful re-read. Two were found only by deliberately breaking
something (a mutation test; a constant-value heatmap drawn purely as a seam
detector). The build being green means very little about whether the thing
works.

The Jacobi benchmark and the readout-stability numbers are the pieces most
likely to be wanted again and hardest to re-derive, which is the whole argument
for the Measurements section existing.

Worth flagging for next week: Phase 4 took two sessions against a roadmap that
had budgeted 4a alone for one. The estimates are holding better than the *how*
is.
