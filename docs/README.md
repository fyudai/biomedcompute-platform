# Documentation

```
docs/
  product/        what the platform is, and what it must do
  roadmap/        how each pillar is designed, and the workflow to build it
  curriculum/     the syllabus, and how the three pillars connect
  architecture/   how the code is arranged and why
  log/            a weekly record of what the work actually involved
```

## Where to look

**"What is this platform?"** → `product/product-spec.md`. The product
description, the three-stage framework (Understand → Build → Explore), and the
performance, functional and quality requirements.

**"What does a lecture / lab / application contain?"** → `roadmap/`. Four
documents design the pillars — `mathClass.md`, `codingLab.md`,
`biomedApplication.md` — each specifying a vision, learning objectives, and the
numbered sections every item of that kind must carry. Those section numbers are
referenced throughout the code, so `§8 Biomedical Dataset` means the same thing
in a type comment as it does here.

`mathClassDevelopment.md` and `codingLabDevelopment.md` are the build plans for
those designs: phases, open questions, and the decisions that resolved them.
They are the longest documents here and the most actively used.

**"What does it teach?"** → `curriculum/`. The syllabus at a readable
altitude — 17 units, 25 labs, 6 research domains, each carrying its registry id
— plus `subject-map.md`, which is the only place the intended links between the
three pillars are written down in full. Start at `curriculum/README.md`.

**"How is it built?"** → `architecture/`. `platform-structure.md` for the
layout and the route families, `content-relationships.md` for how the pillars
point at each other, `dashboard-architecture.md` for how the hub and leaf pages
are composed.

**"Why was it done this way?"** → `log/`. One folder per month, four files per
month, eight fixed sections each. The Decisions section is the point: git
records what changed, not what was rejected. `log/README.md` is the convention,
and is worth reading before writing an entry.

## How these fit together

Roughly, each layer constrains the next:

```
product-spec.md          what the platform must do
   └── roadmap/          what each piece of content must contain
         └── curriculum/ which pieces exist, and how they link
               └── code  features/*/data.ts — the only source of truth for
                         what actually ships
```

Two consequences:

- **The registry is the truth about what exists.** `docs/curriculum/` describes
  and plans; where it disagrees with `features/*/data.ts` about something that
  exists, the document is wrong. Counts in these files are stamped with the
  date they were read.
- **Roadmap section numbers are load-bearing.** `sections.ts`, `types.ts` and
  several component files cite them. Renumbering a roadmap section means
  updating code comments, not just prose.

## Conventions

- One idea per file; link rather than duplicate. A decision has one home, and
  everything else points at it.
- Ids in backticks are registry ids, and are checkable against the code.
- An empty section stays, marked `—`. Absence is information.
- Dates are absolute, never relative.
