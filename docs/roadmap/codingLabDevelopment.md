# Coding Lab — Development Workflow

> Companion to [`codingLab.md`](./codingLab.md). That document defines *what* a
> Coding Lab contains (the 13-section content contract). This document defines
> *how* we build the Coding Lab feature in the app — the engineering phases, the
> data/route architecture, and the repeatable workflow for shipping each lab.

---

## 1. Where we are today

| Layer | Status |
| --- | --- |
| Landing entry (`components/landing/ComputationLab.tsx`) | ✅ Live |
| Pillar page `/coding-labs` (`app/coding-labs/page.tsx` → `PillarPage`) | ✅ Live, static |
| Pillar data (`features/pillars/data.ts` → `codingLabsPillar`) | ✅ Approach + topics defined |
| Topic list (`features/content/data/codingData.ts`) | ✅ 6 labs, each with an `href` |
| Individual lab routes (`/coding-labs/<slug>`) | ❌ **`href`s dead-end — no page exists** |
| Lab content model / registry | ❌ Not started |
| Interactive code + visualization runtime | ❌ Not started |

**The gap:** every lab card already links to `/coding-labs/<slug>`, but those
routes 404. The Math Class pillar has already solved the equivalent problem —
we mirror its architecture rather than invent a new one.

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

Proposed file layout (parallel to `features/math-content/`):

```
features/coding-content/
  types.ts        ← CodingDomain, CodingLab, LabSection, InteractiveSpec
  data.ts         ← domains → labs (metadata + section content)
  registry.ts     ← getDomain / getLab / domainParams / labParams
  <domain>/<lab>/data.ts   ← per-lab content (mirrors math-content nesting)
app/coding-labs/
  page.tsx                 ← already exists (PillarPage)
  [domain]/page.tsx
  [domain]/[lab]/page.tsx
components/coding/
  Sidebar · lab/OverviewCard · lab/AlgorithmCard · lab/CodeBlock ·
  lab/InteractiveWidget · lab/DatasetCard · lab/ExerciseCard ...
```

> ⚠️ **Next.js caveat (see `AGENTS.md`):** this repo runs a modified Next.js.
> Before adding dynamic routes / `generateStaticParams`, read the routing guide
> in `node_modules/next/dist/docs/` — conventions may differ from stock Next.

---

## 3. Development phases

The feature ships in vertical slices. Each phase is independently mergeable and
leaves `/coding-labs` in a working state.

### Phase 0 — Foundations (data & types)
- [ ] Define `features/coding-content/types.ts` (`CodingDomain`, `CodingLab`,
      `LabSection`, and an `InteractiveSpec` for experiment widgets).
- [ ] Stand up `registry.ts` with `getDomain` / `getLab` / `domainParams` /
      `labParams` — the single source of truth, exactly as `math-content`.
- [ ] Migrate the 6 topics from `content/data/codingData.ts` into the new
      domain model so the pillar page and deep routes read the same data.
- **Exit:** registry resolves all 6 domains; no dead data duplication.

### Phase 1 — Domain pages (`/coding-labs/[domain]`)
- [ ] Add `[domain]/page.tsx` with `generateStaticParams()` from `domainParams`.
- [ ] List the labs in each domain; wire pillar cards to real routes.
- **Exit:** every card on `/coding-labs` links to a live domain page. No 404s.

### Phase 2 — Lab page shell (`/coding-labs/[domain]/[lab]`)
- [ ] Add `[domain]/[lab]/page.tsx` + `labParams()`.
- [ ] Build `components/coding/Sidebar.tsx` (section nav, scroll-spy) and the
      static section cards: Overview, Problem, Math Review, Algorithm,
      Limitations, Next Paths, Reading, Notes.
- [ ] Cross-link Math Review → Math Class units and Next Paths → other pillars.
- **Exit:** one **reference lab (Information Theory / entropy)** fully renders
      all non-interactive sections end to end.

### Phase 3 — Code & algorithm presentation
- [ ] `CodeBlock` with syntax highlighting for the "Implementation from scratch"
      section; pseudocode/flowchart rendering for "Algorithm Design."
- **Exit:** Implementation and Algorithm sections read cleanly for the ref lab.

### Phase 4 — Interactive experimentation runtime
- [ ] Decide execution model (see Open Questions) — client-side (Pyodide/WASM)
      vs. server sandbox — against the spec's **< 2 s** interactivity target.
- [ ] `InteractiveWidget`: sliders/dropdowns → live plot (the "Explore" stage).
- **Exit:** the ref lab's Experiment section runs and re-renders on param change.

### Phase 5 — Biomedical dataset integration
- [ ] Dataset loading + the "Biomedical Dataset" section for the ref lab
      (start with a small bundled EEG/genomics sample).
- **Exit:** ref lab demonstrates the method on real biomedical data.

### Phase 6 — Scale out content
- [ ] Repeat the per-lab workflow (§4) across remaining domains, prioritizing
      labs that back existing Math Class units and Research Applications.
- **Exit:** interconnected "knowledge graph" links live between pillars.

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
1. Add the lab entry to `features/coding-content/<domain>/<lab>/data.ts`.
2. Author sections 1–3 (Understand) — link the Math Class unit for §3.
3. Author sections 4–6 (Build) — algorithm from first principles, no hidden libs.
4. Author sections 7–8 (Explore) — define the `InteractiveSpec` + dataset.
5. Author sections 9–13 (Connect) — wire cross-links to other pillars.
6. Verify the route renders (`labParams()` picks it up automatically).
7. QA against the design principles below.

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
- Interactive execution response **< 2 s**.
- Static routes prerendered via `generateStaticParams`.

---

## 6. Open questions / decisions needed

1. **Code execution model** — biggest architectural decision. In-browser
   (Pyodide/WebAssembly, no backend, easy deploy) vs. server-side sandbox
   (heavier, but full Python ecosystem). Gates Phase 4.
2. **Domain vs. flat routing** — `/coding-labs/[domain]/[lab]` (3 levels, matches
   Math Class) vs. flat `/coding-labs/[lab]` (the current `codingData.ts` hrefs
   are already flat). Decide before Phase 1 — it changes the registry shape.
3. **Content format** — structured TS data objects (like `math-content`) vs.
   MDX for prose-heavy sections. Affects `types.ts` in Phase 0.
4. **Reference lab** — confirm Information Theory / entropy as the vertical-slice
   pilot (it's the worked example throughout `codingLab.md`).

---

## 7. Critical path

```
Phase 0 (types + registry)
   └─▶ Phase 1 (domain routes, kill the 404s)
          └─▶ Phase 2 (lab shell + reference lab)
                 ├─▶ Phase 3 (code presentation)
                 └─▶ Phase 4 (interactive runtime)  ◀── needs Q1 resolved
                        └─▶ Phase 5 (datasets)
                               └─▶ Phase 6 (scale content, §4 loop)
```

The highest-value, lowest-risk first move is **Phases 0–1**: they convert the
six already-advertised-but-dead lab links into real pages using the exact
pattern Math Class has proven, with no new runtime dependencies.
