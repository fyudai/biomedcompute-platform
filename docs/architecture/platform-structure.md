# Platform structure

How the repository is laid out and why. The companion documents are
`content-relationships.md` (how the three pillars link to each other) and
`dashboard-architecture.md` (how the hub and leaf pages are composed).

## The layers

```
app/          route definitions only — thin, mostly generateStaticParams + composition
components/   presentation, grouped by the page family it serves
features/     content and content logic — the data, its types, and its registries
lib/          infrastructure with no knowledge of curriculum (runtimes, figures, storage)
tests/        the invariants, run by `npm test` and again by `prebuild`
scripts/      build-time asset syncing and the TS loader the tests run under
docs/         roadmap, curriculum, architecture, engineering log
```

The load-bearing rule is that **`app/` holds no content and `features/` holds
no JSX**. A route file resolves params through a registry and hands the result
to components; the curriculum itself is plain TypeScript data. That is what
makes the whole site enumerable — `allRoutes()` can list every URL because
every URL is derived from data rather than from the filesystem.

## Route families

Six kinds of route, 36 URLs today, all derived from the two content registries:

| Kind | Shape | Count |
| --- | --- | --- |
| home | `/` | 1 |
| page | `/about` | 1 |
| pillar | `/math-class`, `/coding-labs`, `/research-applications`, `/journal-club` | 4 |
| category | `/math-class/[category]` | 3 |
| unit | `/math-class/[category]/[unit]` | 17 |
| lecture | `/math-class/[category]/[unit]/[lecture]` | **2** |
| domain | `/coding-labs/[domain]` | 6 |
| lab | `/coding-labs/[domain]/[lab]` | **2** |

The two leaf families are small because content is authored one item at a time:
218 lectures and 25 labs exist in the curriculum, but only items with
`status: "available"` resolve. A `planned` item lists everywhere it belongs and
has no route, so navigation can describe the full syllabus without dead links.
`registry.ts` enforces this by returning `undefined` for planned items, which
the route turns into a 404.

**Research Applications and Journal Club are pillar pages only.** Neither has a
dynamic route or a content registry — they render topic cards from
`features/content/data/`, all marked `planned`. Research Applications is the
next pillar to gain a registry; see `docs/curriculum/research-applications.md`.

`features/navigation/routes.ts` is the authority on URL shape. Both
`app/sitemap.ts` and `tests/content.test.ts` read from it, so the sitemap
cannot list a URL that does not exist and an authored link cannot point at one.

## Two registries, one pattern

`features/math-content/` and `features/coding-content/` are the same design
twice:

| | Math Class | Coding Lab |
| --- | --- | --- |
| Hierarchy | category → unit → chapter → lecture | domain → lab |
| Entry point | `data.ts` | `data.ts` |
| Resolution | `registry.ts` | `registry.ts` |
| Section list | `sections.ts` (`UNIT_SECTIONS`, lecture sections) | `sections.ts` (`LAB_SECTIONS`) |
| Shape | `types.ts` | `types.ts` |
| Shared onward links | `links.ts` | `links.ts` |

The hierarchies differ in one way worth knowing: **a math chapter is not a URL
segment.** Chapters group lectures on the unit hub, but a lecture id is unique
within its *unit*, so a lecture that moves between chapters keeps its address.
Lecture numbering runs sequentially across the whole unit, not per chapter.

Per-unit and per-lab content lives in its own directory beside the list that
declares it (`core-foundations/linear-algebra/`,
`machine-learning/principal-component-analysis/`), so long prose never sits
inside the structural file.

## The two client runtimes

Coding Labs execute Python in the browser; nothing runs on a server.

- **Pyodide** (`lib/pyodide/runtime.ts`) — CPython in WebAssembly, hosted in a
  module worker (`public/pyodide.worker.js`) so a runaway listing cannot block
  the page. Every runnable listing in a lab shares one interpreter and one
  namespace, because lab code is written to build on itself; `RunnableSpec.requires`
  declares which earlier listings must run first. Resetting the namespace is
  `worker.terminate()`.
- **Monaco** (`lib/monaco/`) — the editor, with a Python language
  configuration and a theme matched to the site.

Both are **synced into `public/` at version-pinned paths** by
`scripts/sync-*.mjs`, not loaded from a CDN, and served `immutable` by the
headers in `next.config.ts`. A version bump writes a new directory, so a given
URL's bytes never change. That is ~12 MB for the interpreter and ~3 MB for the
editor, downloaded once per learner rather than once per lab. The sync scripts
read the version constants from `lib/` and fail loudly if an `npm update` moves
the package out from under them.

`npm run predev` and `prebuild` both run the sync, so the runtimes cannot be
missing in development or stale in a build.

## Figures

Figures are **declarative data rendered to themed SVG on the server**
(`components/ui/figure/`), not a charting library and not a client component.
`FigureSpec` is a closed union of four kinds — `plot`, `scatter`, `bar`,
`heatmap` — and `FIGURE_KINDS` is asserted by the tests, so an author cannot
introduce a kind that has no renderer. Curve data is produced by functions in
`lib/figure/samples.ts` at module load; an author writes a function, never a
parser.

Every figure carries a required `description`, the text alternative. It is not
optional by design: a figure nobody can read is worse than the prose it
replaced.

## What the tests hold

`tests/content.test.ts` is the reason the structure above stays true. It is not
a unit-test suite so much as a set of enforced invariants:

- every route in `allRoutes()` is served by a real `page.tsx`, and every
  `page.tsx` appears in `allRoutes()`;
- ids are unique at every level, and every `href` is derived from ids rather
  than written by hand;
- units and lectures are numbered sequentially;
- no section is authored empty, and `sections.ts` agrees with the data about
  what counts as authored;
- every available lecture and lab actually has content;
- an interactive spec that claims `status: "live"` has the machine-readable
  fields a live control needs.

`prebuild` runs them, so a build cannot ship a broken link.

## What is not here yet

- No database, no authentication, no server-side user state. Progress is not
  tracked. The only persisted client state is the theme and the sidebar's
  open/closed flag, both kept on `<html>` and in `localStorage` and applied by
  an inline script in `app/layout.tsx` before first paint (`lib/sidebar.ts`).
- No search backend. `components/landing/SearchButton.tsx` is a `disabled`
  button with a "Soon" chip — unbuilt scope rendered the same way a planned lab
  is: visible, muted, out of the tab order.
- No Research Applications or Journal Club registry.
