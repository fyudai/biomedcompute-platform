# Coding Lab — Development Workflow

> Companion to [`codingLab.md`](./codingLab.md). That document defines *what* a
> Coding Lab contains (the 13-section content contract). This document defines
> *how* we build the Coding Lab feature in the app — the engineering phases, the
> data/route architecture, and the repeatable workflow for shipping each lab.

---

## 1. Where we are today

| Layer | Status |
| --- | --- |
| Landing entry (`components/landing/FrameworkSection.tsx`, from `features/landing/data.ts` → `frameworks`) | ✅ Live |
| Pillar page `/coding-labs` (`app/coding-labs/page.tsx` → `PillarPage`) | ✅ Live, cards link to domain pages |
| Pillar data (`features/pillars/data.ts` → `codingLabsPillar`) | ✅ Approach + topics defined |
| Topic list (`features/content/data/codingData.ts`) | ✅ Derived from the coding-content registry |
| Lab content model / registry (`features/coding-content/`) | ✅ Types, registry, 6 domains, 25 labs |
| Domain routes (`/coding-labs/[domain]`) | ✅ All 6 prerendered |
| Lab routes (`/coding-labs/[domain]/[lab]`) | ✅ Shell live; 2 of 25 authored |
| Reference lab (Information Theory / entropy) | ✅ All 13 sections |
| Machine Learning / principal-component-analysis | ✅ All 13 sections — the first lab outside the reference domain |
| Syntax highlighting, read-only listings | ✅ Phase 3 — own Python tokenizer, server-rendered |
| **Code editor** for runnable listings (Monaco) | ✅ Phase 4a — Monaco, self-hosted, over a server-rendered `<pre>` |
| **Python runtime** (Pyodide, in a worker) | ✅ Phase 4b — Implementation listings run |
| **Output** panel (stdout/stderr + traceback) | ✅ Phase 4c — per listing, under the editor |
| Interactive experiment widget | ✅ Phase 4d — live on both authored labs; a preview on the other 23 |
| Biomedical dataset loading | ❌ Phase 5 — section 8 describes the data, does not load it |

**Where we are:** Phases 0–4 are done and Phase 6 has started. Both authored
labs now run the full Understand → Build → Explore arc end to end: a runnable
listing is a real editor (Monaco, served from `public/monaco/`, over the
server-rendered `<pre>` it replaces), it executes in Pyodide, and section 7's
controls drive live figures. The pillar's six
cards reach live domain pages, and two fully authored labs —
`/coding-labs/information-theory/entropy` and
`/coding-labs/machine-learning/principal-component-analysis` — render all 13
sections end to end. The remaining 23 labs are declared with
`status: "planned"`: they appear in the navigation and on their domain page,
but are deliberately not routable, so there are no empty pages and no dead
links anywhere in the pillar.

**What the second lab settled.** The reference lab is pure `math`-module
arithmetic, which left open whether "no scientific libraries" was a real
standard or an artefact of entropy being a one-line sum. PCA needs an
eigensolver, so the lab writes one — cyclic Jacobi, about forty lines — and the
constraint held without straining. This matters because
`scripts/sync-pyodide.mjs` ships `python_stdlib.zip` and no third-party wheels,
and `public/pyodide.worker.js` never calls `loadPackage`: a lab that wanted
numpy would be an infrastructure change, not an authoring decision. Two labs in,
nothing has needed one.

### Reference architecture (Math Class, already built)

```
features/math-content/
  registry.ts     ← getCategory / getUnit / *Params  (single source of truth)
  data.ts         ← categories → units → chapters → lectures
  types.ts
app/math-class/
  page.tsx
  [category]/page.tsx
  [category]/[unit]/page.tsx        ← generateStaticParams() from registry
components/math/unit/
  AboutCard · ChapterCard · SupportCard · NextLearningCard · ...
```

The Coding Lab will follow the same shape, one level re-labeled:
**domain → lab → section** (vs. Math Class's category → unit → chapter).

---

## 2. Target architecture

```
Pillar page  /coding-labs
      │  (6 domains: information-theory, signal-processing, ...)
      ▼
Domain page  /coding-labs/[domain]
      │  (list of labs within the domain)
      ▼
Lab page     /coding-labs/[domain]/[lab]
      │  (the 13 sections from codingLab.md)
      ▼
Sections: Overview · Problem · Math Review · Algorithm ·
          Implementation · Intuition · Experiment · Dataset ·
          Limitations · Exercises · Next Paths · Reading · Notes
```

As built (parallel to `features/math-content/`):

```
features/coding-content/
  types.ts        ← CodingDomain, CodingLab, the 13 section types, InteractiveSpec
  sections.ts     ← LAB_SECTIONS (ordering, anchors, labels) + authoredSections()
  data.ts         ← the 6 domains
  registry.ts     ← getDomain / getLab / domainParams / labParams
  links.ts        ← shared next-learning-path fallbacks
  <domain>/data.ts         ← labs in the domain; derives `lab` number + `href`
  <domain>/<lab>/data.ts   ← per-lab content (mirrors math-content nesting)
app/coding-labs/
  page.tsx                 ← PillarPage
  [domain]/page.tsx        ← generateStaticParams() from domainParams()
  [domain]/[lab]/page.tsx  ← generateStaticParams() from labParams()
components/coding/
  Sidebar.tsx                    ← full-curriculum navigator (domain pages)
  domain/AboutCard · domain/LabCard
  lab/SectionNav                 ← in-lab section nav with scroll-spy
  lab/LabSection · lab/primitives ← shared card chrome, shared list styles
  lab/OverviewCard · ProblemCard · MathReviewCard · AlgorithmCard ·
  lab/ImplementationCard · CodeBlock · IntuitionCard · ExperimentCard ·
  lab/DatasetCard · AssessmentCard · ExercisesCard · NextPathsCard ·
  lab/ReadingCard · NotesCard · ResourceLink
```

### The interactive listing — editor · runtime · output

Everything a learner *does* on a lab page happens inside one Implementation
listing, and it is three parts with three separate lifetimes:

```
┌─ Listing card (CodeBlock) ──────────────────────────────┐
│ caption · language                     [Revert][Edit][Run]│
├──────────────────────────────────────────────────────────┤
│  EDITOR — Monaco, Python, auto-height, own theme         │  ← per listing
│                                                           │
├──────────────────────────────────────────────────────────┤
│  OUTPUT — stdout/stderr in order, or a Python traceback  │  ← per listing
└──────────────────────────────────────────────────────────┘
                             │  code ▼        ▲ output
              ┌──────────────┴─────────────────────────────┐
              │  RUNTIME — one Pyodide worker per lab page │  ← shared
              │  one interpreter · one namespace           │
              └────────────────────────────────────────────┘
```

Each listing owns an editor and an output panel; **all** listings on the page
share a single interpreter, which is what makes `requires` chaining (listing 3
runs 1 and 2 first) and the shared namespace work. The three parts are
independently swappable — Phase 4a replaces the editor without touching the
worker protocol in `lib/pyodide/runtime.ts` or the output panel.

Two conventions worth keeping:

- **`status: "available" | "planned"`** on every lab. `labParams()` returns only
  available labs, so a planned lab is visible in the navigation but never
  resolves to an empty page. `TopicCard.status` does the same job for pillar
  cards, which is why the Research Applications and Journal Club cards stay
  unlinked while the Coding Lab cards became links.
- **All 13 sections always render.** A section with no data still appears,
  numbered and labeled, with a muted stand-in — the definition of done in §5
  requires the full structure, and it makes the authoring gap visible.

> ⚠️ **Next.js caveat (see `AGENTS.md`):** this repo runs a modified Next.js.
> Before adding dynamic routes / `generateStaticParams`, read the routing guide
> in `node_modules/next/dist/docs/` — conventions may differ from stock Next.

---

## 3. Development phases

The feature ships in vertical slices. Each phase is independently mergeable and
leaves `/coding-labs` in a working state.

### Phase 0 — Foundations (data & types) ✅
- [x] Define `features/coding-content/types.ts` (`CodingDomain`, `CodingLab`,
      the 13 section types, and an `InteractiveSpec` for experiment widgets).
- [x] Stand up `registry.ts` with `getDomain` / `getLab` / `domainParams` /
      `labParams` — the single source of truth, exactly as `math-content`.
- [x] Migrate the 6 topics from `content/data/codingData.ts` into the new
      domain model so the pillar page and deep routes read the same data.
- **Exit:** registry resolves all 6 domains; no dead data duplication. ✅

### Phase 1 — Domain pages (`/coding-labs/[domain]`) ✅
- [x] Add `[domain]/page.tsx` with `generateStaticParams()` from `domainParams`.
- [x] List the labs in each domain; wire pillar cards to real routes.
- **Exit:** every card on `/coding-labs` links to a live domain page. No 404s. ✅

### Phase 2 — Lab page shell (`/coding-labs/[domain]/[lab]`) ✅
- [x] Add `[domain]/[lab]/page.tsx` + `labParams()`.
- [x] Build the in-lab `SectionNav` (13 sections, scroll-spy) plus
      `components/coding/Sidebar.tsx` as the cross-domain navigator, and all
      13 section cards.
- [x] Cross-link Math Review → Math Class units and Next Paths → other pillars.
- **Exit:** the **reference lab (Information Theory / entropy)** renders all 13
      sections end to end. ✅

### Phase 3 — Code & algorithm presentation
- [x] Pseudocode block and pipeline flowchart rendering for "Algorithm Design"
      (driven by the `pipeline` array — authors write stages, not markup).
- [x] Syntax highlighting inside `CodeBlock`, via `lib/syntax/python.ts` +
      `CodeSource` — one ~150-line Python tokenizer, no dependency, rendered on
      the server. Shiki was rejected for the client cost (a TextMate grammar
      plus an Oniguruma wasm build) that buys nothing for a corpus where every
      listing is Python. Colors are CSS vars (`--syntax-*`, one set per mode),
      with comments on `--muted` and declared names on `--brand` so listings
      track the active palette.
- **Scope, revised in Phase 4a:** the tokenizer keeps the *read-only* half —
      non-runnable snippets, and the pre-hydration render of runnable ones. The
      editing half moves to Monaco. The tokenizer is not deleted and not
      extended: it stays a server-side renderer, which is why listings still
      appear in the static HTML.
- **Exit:** Implementation and Algorithm sections read cleanly for the ref lab.
      ✅ for Implementation. The Algorithm section's `pseudocode` block is
      deliberately still plain — it is not Python and has no grammar.

### Phase 4 — The interactive listing: editor · runtime · output

One phase, three independent parts, in the order the learner meets them. 4b and
4c shipped; 4a replaces the editor that 4b was prototyped against.

#### 4a — Editor: Monaco ✅

The textarea-over-`<pre>` overlay that shipped with 4b is a demo-grade editor:
one caret, no bracket matching, no undo beyond the browser's, and a metric
contract (`CODE_BOX`) that silently breaks the caret alignment the moment
anything changes a line box. Section 5 asks learners to *edit and re-run* a
from-scratch implementation, so the editing surface is a first-class part of
the product, not chrome around a listing. **Decision: Monaco** (see Q5).

- [x] Add `monaco-editor` — the one new dependency. No React wrapper:
      `@monaco-editor/react` exists mostly to inject a script tag and defaults
      to loading Monaco from a CDN, which is the opposite of how the Pyodide
      runtime is served here.
- [x] `scripts/sync-monaco.mjs`, modeled on `sync-pyodide.mjs`: copy a subset
      of `monaco-editor/min/vs` into `public/monaco/v<version>/vs/`, gitignore
      it, assert the copied version against `MONACO_VERSION` in
      `lib/monaco/editor.ts`, and print the byte total so the payload stays
      visible. Wired into `predev`/`prebuild` next to `sync-pyodide` (both now
      run under one `sync` script), and the `immutable` cache header in
      `next.config.ts` extended to `/monaco/:version/:file*` — same
      version-pinned-path reasoning as Pyodide. **6 files, 3.3 MB**, out of a
      `min/vs` that is ~40 MB.
- [x] `lib/monaco/editor.ts` — `MONACO_VERSION`, the asset base URL, and a
      memoized `loadMonaco()` that injects `vs/loader.js` once and resolves
      `require(["vs/editor"])`. Same shape and the same reason as
      `lib/pyodide/runtime.ts`: the browser needs the version to build the URL,
      and the sync script reads it back so a bump can't half-land.
- [x] `lib/monaco/python.ts` — our own `register` + `setMonarchTokensProvider`
      + `setLanguageConfiguration` (comments, brackets, auto-closing pairs,
      `:`-triggered indent), with the keyword and builtin word lists
      **imported from `lib/syntax/python.ts`** (the two `Set`s, module-private
      before this). One word list, two consumers — the read-only renderer and
      the editor cannot drift, which is the property the Phase 3 note cared
      about and the reason we don't ship Monaco's stock Python. The grammar
      also splits an f-string's `{…}` holes out as plain text, because the
      server renderer does.
- [x] `lib/monaco/theme.ts` — Monaco themes take literal hex, so resolve
      `--syntax-*`, `--body`, `--brand`, `--card` off
      `getComputedStyle(document.documentElement)`, `defineTheme`, and
      re-define + `setTheme` when `data-theme` / `data-mode` change on `<html>`
      (a `MutationObserver`, since the theme switch is an attribute swap). The
      3 palettes × 2 modes are all generated; no hex is written twice.
- [x] `components/coding/lab/MonacoEditor.tsx` — client-only, loaded with
      `next/dynamic` + `ssr: false` **from inside `EditableSource`**, which is
      `"use client"`; `ssr: false` is rejected in a Server Component in this
      Next (see `01-app/02-guides/lazy-loading.md` in
      `node_modules/next/dist/docs/`). Options: no minimap, no suggest widget
      or word-based suggestions (without a language server they suggest
      nonsense), `scrollBeyondLastLine: false`, `automaticLayout: true`,
      `wordWrap: "off"`, font matched to `CODE_BOX`, height driven by
      `onDidContentSizeChange` up to a cap and scrolling past it,
      `readOnly: true` until Edit. Keybindings: ⌘/Ctrl+Enter runs, Escape
      leaves the editor so it is never a keyboard trap.
- [x] **Mount policy**, in `EditableSource.tsx`. The server keeps rendering the
      `CodeSource` `<pre>`, so code is still in the static HTML and readable
      with JS off. Monaco takes over when the listing scrolls into view, or
      immediately if the learner presses Edit first. Because both render from
      the same word lists and the same CSS vars, the swap is invisible: no
      color shift, and no layout shift because the `<pre>` and the editor agree
      on line height. Run needs no editor at all — the runtime executes what is
      in `PythonRuntime`'s state.
- [x] Delete `CodeEditor.tsx`. `CODE_BOX` stops being a two-layer alignment
      contract and becomes plain type metrics shared by the read-only `<pre>`
      and Monaco's font options.
- **Exit:** ✅ a runnable listing is a real editor — multi-cursor, bracket
      matching, a proper undo stack, ⌘↵ to run — with no CDN, no color shift on
      mount, and the read-only path unchanged. Verified in Chrome against the
      PCA lab: the `<pre>` and the editor both paint `from` at `#8250df` and
      both measure `13px/21px`, the listing's height is 1250px before and after
      the handover, ⌘↵ runs the focused listing and no other, Escape blurs, and
      the keyword and brand colors follow `data-theme`/`data-mode` through all
      four palette/mode swaps.

**Three things the plan got wrong, found by building it.**

**1. The whitelist could not be a list.** The subset above was specified as five
named files. Monaco 0.56 ships none of them: its AMD build content-hashes chunk
names (`editor-KLE6jdfb.js`), `base/worker/workerMain.js` no longer exists, and
`vs/editor/editor.main` — the documented entry — pulls the TypeScript, JSON,
HTML and CSS language services and their four workers, ~8 MB of worker alone,
which is exactly what the whitelist existed to exclude. A hard-coded list would
have been stale on arrival and would have failed *quietly*, by copying a file
that is no longer the one being imported.

So the script computes the subset instead: it walks the `define(id, [deps])`
headers from `vs/editor` — the core editor, no language services — and also
follows the `require.toUrl("./assets/…")` string the editor uses to find its own
web worker, which no dependency header mentions. `loader.js` and
`editor/editor.main.css` are the only two named by hand, and for reasons that
can't be discovered by reading dependency headers: the first *is* the reader,
and the second is appended by the `editor.main` entry we deliberately don't use
(`lib/monaco/editor.ts` links it itself). A version bump now either resolves
cleanly or throws naming the module that moved.

**2. `addCommand` is page-global, not per-editor.** Standalone editors created
on the same page share one keybinding service, so five listings each registering
⌘↵ leave five identical rules in it with no `when` clause to tell them apart —
and the resolver picks one. Pressing ⌘↵ in listing 1 ran whichever listing
registered last. The keybindings are `instance.onKeyDown` handlers instead,
which fire only for the editor they belong to; they `preventDefault` so Monaco's
own ⌘↵ (`insertLineAfter`) doesn't leave a blank line behind on the way past.
This is invisible with one editor on a page and wrong with two, which is the
kind of bug that only shows up in the app.

**3. The height cap has to be set against the corpus, not chosen.** "Up to a
cap" was implemented at 520px, which sounded generous and clips *every* listing
in the corpus — they run 47 to 78 lines, and the longest is 1678px. The `<pre>`
being replaced shows all of it, so a cap in that range would have turned a
78-line derivation into a twenty-line porthole and called it an upgrade. It is
2400px now: past anything anyone has authored, and still a guard against a
learner pasting something enormous and pushing Run off the screen.

One smaller thing, worth knowing because it is silent: `getComputedStyle`
returns `--card` as `#fff` even though `globals.css` writes `#ffffff`, so a
theme reader that only accepts 6-digit hex drops it, Monaco substitutes its own
near-white, and the listing shifts by one part in 255 when the editor mounts.
`lib/monaco/theme.ts` accepts both lengths.

#### 4b — Runtime: Pyodide ✅
- [x] Decide execution model (see Q1) — **resolved: in-browser Pyodide in a
      worker for code execution, JS for the interactive loop.**
- [x] `PythonRuntime` (one interpreter per lab page, shared namespace,
      `requires` resolved automatically) → `RunnableCode` → `CodeBlock` slots.
      The interpreter is a module worker (`public/pyodide.worker.js`), booted
      on the first click and never on page load, so the ~12 MB cost is paid
      only by learners who actually run something. Cancel is
      `worker.terminate()`, not a message — Python holds the worker's only
      thread, so a runaway loop would never read one.
- **Untouched by 4a:** the worker protocol in `lib/pyodide/runtime.ts` takes a
      string of Python. Where that string comes from is the editor's problem.

#### 4c — Output ✅
- [x] Per listing, under the editor: stdout and stderr interleaved in order, a
      formatted traceback on failure (on `--danger`, which is theme-independent
      by design), an explicit "ran without error, and printed nothing", and a
      note naming the listings that `requires` pulled in first.

#### 4d — Interactive experiment widget ✅
- [x] **Q7 settled — §7.** TypeScript per lab on a shared numeric core; the
      Python in section 5 stays the reference implementation and section 7 is a
      second one, deliberately. Checked against closed-form expectations.
- [x] `lib/experiment/` — seeded PRNG, gaussian sampling, matrix helpers,
      symmetric eigensolver. The shared numeric core, so a lab authors only
      `generate(params)` and `analyze(data, params)`.
- [x] Two new figure kinds the authored specs need: **bar** (entropy's
      distribution) and **heatmap** (PCA's loadings), in the shared
      `FigureSpec` union rather than a widget-only path — both are already in
      the Math Class's §13 survey (10 and 14 lectures), so the widget pulled
      forward two kinds the other pillar had deferred. Also `bandScale()`, an
      optional categorical x on `Axes`, and a `scale` slot on `Figure` for a
      continuous ramp, since a legend of swatches cannot say what a value
      *between* two of them means.
- [x] `InteractiveWidget`: sliders/dropdowns → live plot (the "Explore" stage).
      Computes in JS — see Q1 and its Q7 amendment. Plots render as themed SVG
      from returned arrays, not matplotlib rasters. ~~Expensive controls run in
      a Web Worker behind~~ **a commit button** rather than on the drag path —
      see the deviation below.
- [x] `features/coding-content/experiment.ts` — the `run(params, seed)`
      contract and a registry of dynamic imports. The module is imported *by*
      the widget rather than passed to it: a lab page is a Server Component and
      functions do not cross that boundary, so a `run` on the content object
      would be unserializable.
- [x] Per-lab `experiment.ts` for **entropy** and **PCA**, both flipped to
      `status: "live"`. `InteractiveControl` gained optional machine-readable
      bounds, required by the checker only once a lab is live so that authoring
      a planned spec stays prose.
- **Exit:** ✅ both authored labs' Experiment sections run and re-render on
      parameter change. Verified in Chrome: uniform over K = 64 reads exactly
      6.000 bits against a 6.000-bit ceiling; switching estimation on produces a
      −0.311-bit bias; unchecking *Center the data* moves PC1 from 41.3% to
      97.8% of the variance and withholds the subspace readout; every slider,
      dropdown, checkbox and redraw changes what is drawn; no console errors.

**Deviation: a commit button, and no Web Worker.** This item specified a worker.
The measurement in §7 argues against one for the labs that exist: PCA's worst
case at its capped 120 features is ~85 ms — enough to drop frames on a drag,
nowhere near enough to justify a worker, a serialization protocol, and a second
build path for the experiment modules.

Instead the widget **times its own `run()`**. Under 50 ms it recomputes as you
drag; over it, that lab switches to commit mode and waits for *Update*. The
threshold is therefore measured on the learner's machine rather than guessed on
ours, and no author has to set a flag correctly. A `requestAnimationFrame` coalescer
sits underneath, so a fast drag computes once per frame with the newest
parameters rather than queueing one recompute per pixel. Verified: dragging the
feature slider 24 → 120 engages commit mode, greys the stale figures, and the
Update button applies and then disables itself.

If a future lab lands genuinely far over the line, a worker becomes worth it —
`InteractiveWidget`'s `compute` is where it goes.

**Runtime layout** (planned files marked ◇):

```
lib/syntax/python.ts         ← Python tokenizer + KEYWORDS/BUILTINS (Phase 3)
lib/pyodide/runtime.ts       ← PYODIDE_VERSION + index/worker URLs + protocol types
lib/monaco/editor.ts         ← MONACO_VERSION + MONACO_ENTRY + memoized loadMonaco()
lib/monaco/python.ts         ← Monarch grammar from lib/syntax's word lists
lib/monaco/theme.ts          ← CSS vars → defineTheme, re-run on theme change
public/pyodide.worker.js     ← module worker: one interpreter, one namespace
public/pyodide/v<version>/   ← gitignored; synced from node_modules by prebuild
public/monaco/v<version>/    ← gitignored; reachable subset, same treatment
scripts/sync-pyodide.mjs     ← copies assets, fails loudly on a version mismatch
scripts/sync-monaco.mjs      ← walks the AMD graph from MONACO_ENTRY; byte total
components/coding/lab/
  PythonRuntime.tsx          ← context: sources, results, run/cancel, generations
  RunnableCode.tsx           ← Run/Stop/Edit/Revert + output panel
  EditableSource.tsx         ← mount policy: <pre> until Monaco has painted
  MonacoEditor.tsx           ← client-only editor; replaced CodeEditor.tsx
  CodeSource.tsx             ← tokens → spans + SourceBox + the shared metrics
  CodeBlock.tsx              ← `actions` / `body` / `footer` slots
  CodeEditor.tsx           ✗ ← textarea overlay; deleted by 4a
```

Authoring a runnable listing is one field — `runnable: { requires, demo }` on a
`CodeSample`. `requires` names the listings it builds on, so a learner who runs
listing 3 first gets 1 and 2 executed for them instead of a `NameError`;
`demo` is what a definitions-only listing prints when Run is pressed.

### Phase 5 — Biomedical dataset integration ◀ current
- [ ] Dataset loading + the "Biomedical Dataset" section for the ref lab
      (start with a small bundled EEG/genomics sample).
- **Exit:** ref lab demonstrates the method on real biomedical data.

### Phase 6 — Scale out content ◀ started
- [x] **Machine Learning / principal-component-analysis**, authored against the
      §4 loop with its Math Class counterpart
      (`linear-algebra/pca-from-first-principles`) in the same change, so the
      cross-link is live in both directions rather than pointing at a planned
      page. This is the first edge in the knowledge graph.
- [ ] Repeat the per-lab workflow (§4) across remaining domains, prioritizing
      labs that back existing Math Class units and Research Applications.
- **Exit:** interconnected "knowledge graph" links live between pillars.

**The pairing rule this established.** A lab's §3 and §11 want to link the
*lecture* that derives the method, not just its unit hub — but
`tests/content.test.ts` only allows links to routable pages, so linking a
planned lecture fails `npm test`. Authoring the lab and its lecture together is
what makes the specific link legal. Authoring a lab alone is still fine; it
links the unit hub and upgrades later.

---

## 4. Per-lab authoring workflow (repeatable)

Once the shell (Phases 0–2) exists, each new lab follows this loop. It maps the
13 content sections of `codingLab.md` onto the platform's Understand → Build →
Explore framework (`docs/product-spec.md`).

```
  ┌─ UNDERSTAND ───────────────────────────────┐
  │ 1. Overview        2. Computational Problem │
  │ 3. Mathematical Review  → links Math Class  │
  └─────────────────┬──────────────────────────┘
                    ▼
  ┌─ BUILD ────────────────────────────────────┐
  │ 4. Algorithm Design   5. Implementation     │
  │ 6. Computational Intuition                  │
  └─────────────────┬──────────────────────────┘
                    ▼
  ┌─ EXPLORE ──────────────────────────────────┐
  │ 7. Interactive Experimentation              │
  │ 8. Biomedical Dataset                       │
  └─────────────────┬──────────────────────────┘
                    ▼
  ┌─ CONNECT ──────────────────────────────────┐
  │ 9. Strengths/Limitations  10. Exercises     │
  │ 11. Next Paths  12. Reading  13. Notes      │
  └────────────────────────────────────────────┘
```

**Checklist per lab:**
1. Author `features/coding-content/<domain>/<lab>/data.ts` as a `LabDefinition`
   and swap it in for the planned stub in `<domain>/data.ts` (`lab` numbering
   and `href` are derived there — never write them by hand).
2. Author sections 1–3 (Understand) — link the Math Class unit for §3.
3. Author sections 4–6 (Build) — algorithm from first principles, no hidden
   libs. Mark each listing `runnable` (see Phase 4) and give it a `demo`; the
   listings must run top-to-bottom in one namespace, and `requires` has to name
   the earlier listings each one depends on. Stdlib only — the synced runtime
   ships no third-party packages.
4. Author sections 7–8 (Explore) — define the `InteractiveSpec` + dataset.
5. Author sections 9–13 (Connect) — wire cross-links to other pillars.
6. Set `status: "available"` — that alone makes `labParams()` prerender the
   route and turns the lab into a link everywhere it is listed.
7. Run `npm test` — `tests/content.test.ts` checks the invariants this loop
   depends on: derived `href`s match their routes, ids are unique, every
   authored link resolves, and every `requires` names the *full* transitive
   set of listings it builds on (the runtime resolves only one level deep).
   It also runs as part of `prebuild`.
8. QA against the design principles below.

---

## 5. Definition of done (per lab)

A lab is shippable when it satisfies the design principles from `codingLab.md`:

- **Mathematics First** — algorithm derives from the linked Math Class concept.
- **Build Before Libraries** — from-scratch implementation precedes any library.
- **Interactive Learning** — at least one working experiment widget.
- **Biomedical Motivation** — a concrete biomedical dataset/use case.
- **Research-Oriented** — Next Paths links a real Research Application.
- **Reusable Structure** — all 13 sections present (empty-but-labeled is OK).

And the platform performance criteria (`product-spec.md`):
- Interactive execution response **< 2 s** (after the one-time interpreter boot).
- Static routes prerendered via `generateStaticParams` — including the source
  of every listing, which is why the read-only render stays server-side.
- Nothing heavy on page load: the editor mounts on view, the interpreter boots
  on the first Run. A learner who only reads a lab downloads neither.

---

## 6. Open questions / decisions needed

1. **Code execution model** — ✅ **resolved: in-browser Pyodide in a module
   worker, loaded lazily; JS for the interactive loop.** The < 2 s target is
   really two budgets, and one runtime cannot serve both:

   | Interaction | Runtime | Budget |
   | --- | --- | --- |
   | Dragging a slider, redrawing a plot | JS, in-page | 16 ms (60 fps) |
   | "Run"/edit the from-scratch listing | Pyodide, in a worker | one-time boot, then ms |

   Entropy over 64 bins is a few lines of JS that run on every pointer-move;
   shipping ~12 MB of WASM to compute it would be worse on every axis. What
   Pyodide *is* worth is making section 5's from-scratch Python executable and
   editable, which is what "Build Before Libraries" actually promises. So the
   runtime backs the **Implementation** section, and the Phase 4 experiment
   widget will compute in JS.

   No backend, no server sandbox, and `InteractiveSpec` stayed untouched —
   the decision cost zero authored content, as designed.

   **Amended by Q7.** The runtime split above still holds, and for the reason
   given. What does not hold is the implied "JS ⇒ 16 ms": that was measured
   against entropy over 64 bins, and the PCA lab's `features: 2 – 200` slider
   costs 488 ms per frame in JS on the same eigensolver. The frame budget is a
   property of a lab's parameter range, not of the runtime — see §7, which is
   where the widget's compute budget is actually settled.
2. **Domain vs. flat routing** — ✅ **resolved: domain → lab, 3 levels.** Mirrors
   Math Class, gives each domain a landing page, and scales to many labs per
   domain. The 6 pre-existing flat `href`s were already domain-shaped, so they
   became the domain routes unchanged.
3. **Content format** — ✅ **resolved: structured TS data objects**, as
   `math-content` does. Type-checked cross-links are worth more here than MDX's
   prose ergonomics, and the section contract is what keeps every lab uniform.
4. **Reference lab** — ✅ **confirmed: Information Theory / entropy.**
5. **Code editor** — ✅ **resolved: Monaco, self-hosted, one Python grammar of
   our own.** Section 5 is an editing surface, not a listing with a caret bolted
   on, and the textarea overlay cannot become one — a second cursor, bracket
   matching, or a real undo stack are all out of reach by construction.
   Rejected alternatives:

   | Option | Why not |
   | --- | --- |
   | Keep the textarea overlay | No multi-cursor / bracket matching / undo; caret alignment is a standing regression risk in `CODE_BOX` |
   | CodeMirror 6 | Smaller and a fine fit, but Monaco is the editor learners already know from VS Code — familiarity is the feature here |
   | `@monaco-editor/react` | A script-injecting wrapper that defaults to a CDN; ~40 lines of our own loader keeps the assets self-hosted like Pyodide's |
   | Monaco ESM + bundler workers | Needs bundler-specific worker plumbing (`monaco-editor-webpack-plugin` has no Turbopack equivalent); the AMD loader is bundler-agnostic |
   | Monaco's stock Python grammar | Folds builtins into keywords and never tags declared names, so an editable listing would not match the server-rendered one |

   Scope is deliberately narrow: **runnable listings only.** Non-runnable
   snippets and the Algorithm section's pseudocode keep the server-rendered
   tokenizer, so opening a lab still costs no editor bytes.
6. **Where lab-to-lab links point before the target lab exists** — currently the
   entropy lab's "Related Coding Labs" links resolve to the *domain* page rather
   than the planned lab. Fine at this scale; revisit if planned-lab stubs ever
   get their own routes.
7. **What computes behind the experiment widget** — ✅ **resolved: TypeScript
   per lab, on a shared numeric core, checked against closed-form expectations.**
   Section 5's Python stays the reference implementation and section 7 is a
   second one, deliberately. See §7 for the measurements that forced it.
8. **How a bundled dataset reaches its three consumers** — ❓ **open.** Phase 5's
   question, not yet posed in full: §8 renders prose, §5's Python runs in Pyodide
   with the standard library and no route for a file, and §7's widget computes in
   JS off a synthetic generator. "Load a dataset" means something different to
   each, and the delivery format, the size cap, the worker-protocol change, and
   the provenance/licence fields all fall out of which of them is being served.
9. **What "from scratch" asks of the learner** — ❓ **open, recommendation in
   §9.** Section 5 ships a finished implementation, so "Implementation From
   Scratch" currently means reading one. Whether the learner should be asked to
   write any of it — and if so, how the attempt is checked without a server — is
   a `CodeSample` contract question, which puts it before Phase 6.

---

## 7. Q7 — what computes behind the experiment widget

✅ **Resolved: TypeScript per lab, on a shared numeric core, checked against
closed-form expectations. The PCA `features` control caps at ~120.**

Phase 4d says the widget "computes in JS — see Q1". Q1 settled that against the
entropy lab and did not survive contact with the PCA one. The question 4d
actually has to answer is narrower and harder: **section 5 already implements
the method in Python, so what does section 7 run?**

Both authored labs make this concrete. `experiment.controls` in the PCA lab
declares a `features` slider spanning **2 – 200**, and section 5's `pca` listing
already contains `make_data(n=80, seed=11)` — a generator with a fixed 2-factor,
6-feature structure that the slider generalizes. So this is not only a question
about the generator: whichever way it goes, the widget and the listing overlap.

### The measurements that decide it

Cyclic Jacobi is the method's one hard numerical step, and the lab writes it by
hand in both worlds. Timings below are the lab's own `jacobi_eigen` — ported
verbatim to JS, and run as authored in CPython — on a covariance matrix of `d`
features, plus generation and the covariance itself. Frame budget is 16.7 ms.

| n | d | JS total | CPython total |
| ---: | ---: | ---: | ---: |
| 80 | 6 | 0.5 ms | 1.2 ms |
| 200 | 20 | 2.5 ms | 37.9 ms |
| 200 | 50 | 11.1 ms | 572 ms |
| 200 | 100 | 49.1 ms | 4 513 ms |
| 200 | 200 | 487.5 ms | ~40 s (extrapolated, O(d³)) |

Pyodide is slower than CPython, not faster, so the right-hand column is a floor.

Two conclusions follow, and they are not the ones Q1 implies:

**Running the learner's own Python is not viable for this lab.** Not per-frame,
and not debounced-on-release either: 4.5 seconds at `d = 100` and roughly forty
at the top of the authored range. That is not a tuning problem — it is pure
Python doing an O(d³) eigendecomposition, which is exactly the thing the lab
teaches by writing it slowly and by hand.

**"JS ⇒ 60 fps" also does not hold across the range.** JS is 1000× cheaper than
Python at `d = 6` and still blows the frame budget by 29× at `d = 200`. The
16 ms figure in Q1 was measured against entropy over 64 bins; it is a property
of that lab, not of the runtime.

### The options

| Option | What it means | Verdict |
| --- | --- | --- |
| **A. TypeScript per lab** | Each lab authors `generate(params)` and `analyze(data, params)` beside its `data.ts` | **Recommended.** The only one that runs at all across the authored range |
| B. Drive the learner's Python | Widget commits parameters, runs section 5's code in the Pyodide worker, renders the returned arrays | **Rejected on the numbers above.** Also needs a protocol extension — the worker returns stdout, not values |
| C. Hybrid — JS while dragging, Python on release | Best of both | **Rejected.** Buys two implementations *and* the boot cost, and the Python half still can't finish |
| D. Narrow the authored ranges until B works | `features: 2 – 200` → `2 – 24`, so Python stays under a second | **Rejected**, but see below — it gives up the `d > n` regime the spec exists to show |

**Why A wins is worth stating precisely, because it is not "JS is faster".** It
is that the widget and the listing are answering different questions. Section 5
asks *how does PCA work* and answers it by building an eigensolver a learner can
read. Section 7 asks *how does PCA behave* — where the scree elbow goes, what a
mis-scaled feature does to PC1 — and that question needs a hundred
parameterizations, not one readable one. An instrument and a derivation have
genuinely different requirements, and the drift risk is the price of admitting
that rather than a flaw to be engineered away.

### What A commits us to

- **`lib/experiment/`** — the shared numeric core, authored once and tested:
  a seeded PRNG (so "Draw new sample" is reproducible and a widget state can be
  quoted), gaussian sampling, matrix helpers, and a symmetric eigensolver. This
  is the `lib/figure/` split from the Math Class's Phase 3 applied again: the
  risky, reusable numerics live in one place, and a lab authors only what is
  specific to it.
- **Per lab, two functions and nothing else** — `generate(params)` and
  `analyze(data, params) → { series, readouts }`. `series` feeds the existing
  `PlotFigure` / `ScatterFigure`, which is what makes 4d cheap: the figure
  layer already exists and is already themed. The two new figure kinds the specs
  need are a **bar chart** (entropy's distribution) and a **heatmap** (PCA's
  loadings), added the same way Phase 3 added kinds — one at a time, when a lab
  demands it.
- **A compute budget per control.** Cheap controls stay on the drag path;
  anything past ~50 features moves behind a commit button, and the widget runs
  in a Web Worker rather than on the main thread so a 500 ms recompute cannot
  freeze the page. This is a genuine design element of 4d, not an optimization
  to add later.
- **Saying so in the UI.** The widget names its seed and parameters, so a
  learner can reproduce a widget state in the Python listing by hand — which
  turns the second implementation from a thing to hide into the exercise that
  connects the two sections.

### Two follow-on decisions, also settled

1. **How the TS implementation is checked** — ✅ **closed-form expectations, not
   a cross-check against the Python.** Running both on a fixed seed and
   asserting agreement would catch real drift, but the test runner is Node with
   a TS loader, so checking against Python means either a `python3` dependency
   in CI or Pyodide in the test process. Neither is free, and neither tests what
   the widget actually claims. The closed forms do, and both specs already name
   them: entropy of a known distribution against `log₂K`, and the angle between
   the recovered PC1 and the known generating factor — which the PCA spec lists
   as a readout, so the test and the UI assert the same thing.
2. **`features: 2 – 200`** — ✅ **capped at ~120.** At `n = 80`, `d = 100`
   already crosses into `d > n`, which is the regime the control exists to show,
   and costs 49 ms instead of 488 ms. The round number was not the pedagogy.

---

## 8. Critical path

```
Phase 0 (types + registry)              ✅ done
   └─▶ Phase 1 (domain routes)          ✅ done
          └─▶ Phase 2 (lab shell + ref lab)  ✅ done
                 ├─▶ Phase 3 (read-only code presentation)  ✅ done
                 └─▶ Phase 4 (interactive listing)  ✅ done
                        ├─ 4a editor — Monaco     ✅ done
                        ├─ 4b runtime — Pyodide   ✅ done
                        ├─ 4c output              ✅ done
                        └─ 4d experiment widget   ✅ done
                               └─▶ Phase 5 (datasets)        ◀── current
                                      └─▶ Phase 6 (scale content, §4 loop)
```

The four parts of Phase 4 are only loosely coupled. 4a touches the editor and
nothing below it: the worker protocol, the output panel, and every authored
`runnable: { requires, demo }` field survive it unchanged. 4d does not depend on
4a or 4b at all — it computes in JS (Q1) — so it can proceed in parallel, and
Phase 5 is gated on neither.

Phase 6 is pure authoring against the §4 loop, and every new lab only has to
flip its `status` to `"available"` to become routable.

---

## 9. Q9 — what "from scratch" asks of the learner

❓ **Open, and now evidenced. Recommended: a Read / Build toggle per listing,
gaps authored by hand where the page's own prose determines the answer, checked
by closed-form assertions in the existing Pyodide worker. Read stays the
default.**

The experiment this section called for was run on 10 August and **option A
survived it; two of the rules proposed for A did not.** Read this section
together with *The experiment was run* at the end — the amendments there
override the "one gap per pseudocode line" rule and two of the checker rules
below. Still open because the authoring cost across 23 labs is unmeasured.

Section 5 is called *Implementation From Scratch* and `codingLab.md` gives its
purpose as "build the computational method using only fundamental programming
constructs." What it renders is a finished implementation. **"Build Before
Libraries" is satisfied — there is no numpy anywhere — but "build" is doing no
work in that sentence for the learner.** The scratch is ours.

### The evidence

**The platform is already shaped for the learner to walk this, and stops one
step short.** §3 gives the mathematics, §4 gives pseudocode and a complexity
budget, §5 gives code. The learner traverses math → pseudocode. The platform
traverses pseudocode → code on their behalf — and that arrow is the one the
Coding Lab pillar exists to be about.

**`complete-the-code` is already a declared exercise kind with nowhere to
complete anything.** `ExerciseKind` has had the member since Phase 0 and
`ExercisesCard` renders it as a badge on a paragraph. The entropy lab's `e1`
asks the learner to write a `surprisal(p)` helper and confirm it agrees with
`entropy()` to 1e−12; there is no editor on that section, no runtime, and no
check. The intent has been in the type system for two months without a surface.

**What today's demo fix did and did not solve.** Rendering `runnable.demo` as a
visible, editable second pane (`RunnableCode.tsx`) means the learner can now ask
their own question of the implementation instead of watching a table produced by
code they could not see. That is the *Explore* half of §5, and it was missing.
It does not touch the *Build* half: the implementation above the demo is still
handed over complete.

### What constrains the answer

**§5 is a reference as well as a lesson.** §6's probes, §7's widget, §8's task
and all six of §10's exercises assume the finished functions exist and are
correct. Whatever this becomes, a learner who abandons a gap must still be able
to finish the lab.

**CI cannot execute the check.** Q7's follow-on decision established that the
test runner is Node with a TS loader and that putting `python3` or Pyodide in it
buys neither correctness nor confidence. So an assertion snippet authored for a
gapped listing is *unexecuted by CI* — exactly like every Python listing in the
corpus already is. The checker can enforce structure and pairing, and nothing
more. This is a real limit and is not a reason to reject the approach; it is a
reason not to claim the approach is tested.

**Authoring cost multiplies by 25.** Two labs are authored and 23 are planned.
Any field added to `CodeSample` that a lab *must* fill is a tax on every future
lab, which is what makes the optional-with-conditional-checker pattern from the
4d control decision the right precedent rather than a convenience.

### The options

| Option | What it means | Verdict |
| --- | --- | --- |
| **A. Read / Build toggle per listing** | The listing keeps its finished form; an authored gapped variant and an assertion snippet sit beside it, and the learner chooses | **Recommended.** The only one that adds the missing step without removing the reference |
| B. Ship §5 gapped by default, solution behind a reveal | The strongest reading of "from scratch" | **Rejected.** Dead-ends every downstream section for a learner who stalls, and makes the lab unusable as the reference §7 and §10 treat it as |
| C. Leave §5 alone; give §10's `complete-the-code` a real surface instead | Smaller change, honours the existing kind | **Rejected as the whole answer, kept as a consequence.** The gap the platform exists to close is between §4 and §5, not in the exercises appendix — but A's machinery gives §10 its surface for free, so this is what A buys, not an alternative to it |
| D. Generate gaps mechanically (strip a line, blank a token) | No authoring cost | **Rejected.** Produces guess-the-missing-token rather than a derivation, and there is no stable target for an assertion to check |
| E. A separate per-lab "workbook" route | Keeps §5 pristine | **Rejected.** A second namespace, a second runtime instance, and a duplicate of the content contract to keep in sync |

**Why A rather than B is the whole decision here**, and it is not timidity. A
finished implementation and a blank one are answering different learners in the
same position: one who wants to see how the pseudocode becomes code, and one who
wants to try. The platform has no way to know which is reading, and guessing
wrong is expensive in one direction only — a learner who wanted to try and was
shown the answer has lost an exercise; a learner who wanted to read and was
shown a blank has lost the lab.

### What A commits us to

- **`CodeSample` gains one optional field**, both halves authored together:

  ```ts
  build?: {
      /** The listing with its gaps, syntactically valid Python. */
      gapped: string;
      /** Assertions against closed forms. Appended like `demo`. */
      verify: string;
  }
  ```

  `tests/content.test.ts` requires them as a pair, requires `gapped` to differ
  from `code`, and requires it to carry at least one gap marker — the same shape
  as the rule that demands `min`/`max`/`initial` only once a control goes live.

- **Gaps are authored, one per pseudocode line, and marked with `...`.**
  *(Amended 10 August — the one-per-pseudocode-line rule is withdrawn; §4 names
  3 of the 21 authored functions. The marker survives. See amendments 1–3.)*
  Python's
  Ellipsis keeps the gapped listing parseable, so a learner who runs it before
  filling anything gets a wrong *answer* rather than a `SyntaxError` — which is
  the failure the assertions are there to report. The one-per-pseudocode-line
  rule is what makes §4 load-bearing instead of decorative.

- **Checking is by closed form, reusing Q7's decision on the other side of the
  wall.** A fair coin is exactly 1 bit; uniform over K is exactly log₂K; a
  certain outcome is exactly 0. The assertions run through the Pyodide worker
  that already exists, in the namespace the listing already shares. No grader,
  no server, no new runtime, and no bundle cost — the editor and the interpreter
  are both already on the page.

- **A third mode is not needed.** Read *is* the solution view. The toggle is
  Read / Build, and Build has a Check button.

- **`sources` gains a third key per listing**, alongside the listing and the
  demo added today. `demoKey()` in `PythonRuntime.tsx` is the pattern.

**Stated plainly so it is not discovered later: the check is gameable.** A
learner who writes `return 1.0` passes the fair-coin assertion. That is
acceptable — the assertions are feedback, not proctoring — but the UI must not
be worded as though it were marking. "Checks passed" and not "Correct."
*(Amended 10 August — overstated; a target recomputed from the learner's own
earlier functions is materially harder to game. See amendment 7.)*

### The experiment that should settle this

**Blank `entropy()`'s summation loop by hand, and try to fill it from §4's
pseudocode alone.** A's entire premise is that the pseudocode is a sufficient
scaffold; if it is not, the gaps become guesswork and the answer changes — most
likely toward C, with §4 growing before §5 does. Doing this to two or three
listings across both authored labs also gives the number that is otherwise a
guess: **minutes of authoring per gapped listing**, which is what determines
whether this is affordable across 23 planned labs.

Worth doing before the decision rather than after it. Week 2's record is six
defects found by running the thing and none by re-reading the plan.

### ✅ The experiment was run — 10 August

Two gaps were authored by hand and executed against real assertions in CPython
3.9: **gap A**, the body of `miller_madow_entropy`; **gap B**, the rotation
application inside `jacobi_eigen`. **Option A survives. The
"one gap per pseudocode line" rule does not, and two of the checker rules
proposed above are wrong.** Amendments below.

**1. §4 does not cover enough of §5 to anchor gaps to it.** Counted across both
authored labs:

| | Functions defined in §5 | Named by §4's pseudocode |
| --- | ---: | ---: |
| information-theory/entropy | 7 | 1 (`entropy`) |
| machine-learning/pca | 14 | 2 (`pca`, `jacobi_eigen`) |
| **Total** | **21** | **3** |

Five of the nine authored listings — `estimators`, `joint-conditional`,
`matrix`, `svd`, `checks` — have no pseudocode at all. A rule that hangs each
gap on a pseudocode line can reach one seventh of the corpus.

**2. Where §4 does reach, its altitude is not uniform.** `ENTROPY`'s pseudocode
is a transcription: six steps, six statements, gap-fillable. `JACOBI-EIGEN`
compresses the hardest thing in either lab — an in-place similarity transform
that must read both entries before writing either — into `A ← JᵀAJ`. Filling
gap B from that line produces the aliased version (`A[k][p]` written, then read
back while computing `A[k][q]`), which is caught: eigenvalues sum to **5.839**
against a trace of **9.0**. But nothing on the page tells the learner why, so
the check leaves them stopped rather than moving. **Gap-ability is limited by
the scaffold, not by the checkability**, and the two are easy to confuse.

**3. The real scaffold is wider than §4, which is what rescues A.** Gap A has no
pseudocode whatsoever, and is fillable anyway — because
`miller_madow_entropy`'s own docstring states the formula, and §5's
`numericalNotes` name `fsum`. So the authorability rule is not "where §4 has a
line" but:

> A gap is authorable where the prose already on the page — the §3 definition,
> the §4 line, the docstring, the numerical note — determines the answer. That
> is a per-listing property, which is why `build?` is optional per `CodeSample`
> rather than required per lab.

**4. `...` as the gap marker works exactly as hoped.** The gapped listing
parses, and an unfilled gap fails on a written assertion rather than a
`SyntaxError`.

**5. The check earns its place — the plausible wrong answer is the common one.**
Transcribing Miller–Madow's docstring literally gives
`plugin + (k-1)/(2n)` and omits the nats→bits conversion the docstring's word
"nats" implies. Result: **3.00070 bits against a correct 3.00225**. Both look
like "about 3 bits". Without the assertion the learner ships it.

**6. ⚠ Amendment — a do-nothing implementation passes a weak check.** With gap B
unfilled, `jacobi_eigen` returns the diagonal of `A` and the identity matrix.
That satisfies the trace invariant **and** the unit-length check — two of the
three assertions written for it — because a matrix that was never rotated is
trivially consistent with itself. Only `A v = λv` catches it. **The assertions
must check the method's defining property, not invariants that an untouched
input happens to satisfy.** This is the same failure as week 2's vacuous
eigenvector-orientation test, and it will recur; the checker cannot detect it,
so it belongs in the §4 authoring loop as a written step: *fill the gap with
`...` and confirm every assertion fails.*

**7. ⚠ Amendment — the gaming warning above was overstated.** `return 1.0` beats
a hardcoded expectation. It does not beat an expectation **recomputed from the
learner's own earlier functions** — gap A's check derives its target from the
learner's `plugin_entropy` and `tally`, so passing it requires the correction to
be right relative to code they already wrote. Prefer a recomputed target to a
literal constant wherever an earlier listing supplies one. The UI wording rule
stands regardless.

**What this does not settle.** No authoring-time figure is quoted, because two
gaps written by the same hand that wrote the analysis is not a sample. What the
two did show is where the cost sits: writing the gap is minutes, and deciding
whether the surrounding prose actually determines the answer is the slow part —
which is a judgement, so it will not amortise across 23 labs the way a mechanical
step would.
