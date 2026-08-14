# Content relationships

How the three pillars point at each other, where those links live, and which of
them are guaranteed.

The curriculum-level view of the same subject — which unit *should* connect to
which lab — is `docs/curriculum/subject-map.md`. This file is about the
mechanism.

## The claim the product makes

`docs/product/product-spec.md` describes a three-stage framework: **Understand →
Build → Explore**. Mapped onto the pillars, that is Math Class → Coding Lab →
Research Applications. The cross-links are not decoration, then; they are the
product. A unit with no onward path is a dead end in the middle of the stated
learning flow.

## Three tiers of link, and only one of them is safe

**1. Pillar links — always present, never specific.**
`features/math-content/links.ts` and `features/coding-content/links.ts` each
export two hard-coded targets pointing at the other pillars' landing pages.
Every unit and every lab renders them, authored or not. They are the floor: no
page is ever a dead end, but "Coding lab →`/coding-labs`" tells a reader
nothing about *which* lab.

**2. Authored links — specific, and the point.**
`UnitNextPaths` (`codingLabs`, `relatedUnits`, `applications`) and
`LabNextPaths` (`mathClass`, `codingLabs`, `researchApplications`) carry real
destinations. `UnitConnections.methods[].lab` and `LabMathReview.mathClass` add
a second, in-context route — the link at the moment the connection is being
explained rather than at the bottom of the page.

**These exist on authored content only.** Two unit hubs
(`linear-algebra`, `information-theory`) and two labs (`entropy`,
`principal-component-analysis`) have them. The other 15 units and 23 labs fall
back to tier 1. So today the specific web is four nodes wide, and
`subject-map.md` is where the rest of it is written down until it is committed
to data.

**3. Research Applications — no mechanism at all.**
Nothing links *to* a specific research application, because there are none:
`features/content/data/applicationData.ts` is six `planned` topic cards with no
registry and no dynamic route. `LabNextPaths.researchApplications` and
`UnitNextPaths.applications` are typed and ready and currently have nowhere to
point. **This is the missing third of the framework** — the *Explore* stage is
reachable only as a landing page.

## What guarantees a link is not broken

`features/navigation/routes.ts` enumerates every URL the site serves, derived
from the same registry functions `generateStaticParams()` uses.
`tests/content.test.ts` takes that list as the set of targets an authored
`href` is allowed to name, and fails on anything else.

The consequence is worth stating plainly: **you cannot author a link to a
planned lecture or lab.** A planned item has no route, so it is not in
`allRoutes()`, so pointing at it fails the test. Cross-links can only be
written between things that already exist — which is why the intended map lives
in `docs/curriculum/` and migrates into data as content lands.

The second guarantee is that `href` is always *derived* from ids
(`mathUnitPath(category, unit)` and friends) rather than typed. Renaming an id
moves the URL and every link to it at once.

## Where a link is allowed to point

| From | To math | To lab | To application |
| --- | --- | --- | --- |
| Unit hub | `relatedUnits` | `connections.methods[].lab`, `nextPaths.codingLabs` | `nextPaths.applications` *(no targets exist)* |
| Lecture | — | — | — |
| Lab | `mathReview.mathClass`, `nextPaths.mathClass` | `nextPaths.codingLabs` | `nextPaths.researchApplications` *(no targets exist)* |

Two asymmetries in that table are deliberate, and one is probably not:

- **Lectures have no onward links.** Only the unit hub does. A lecture is one
  idea; the framing that says where the idea goes next belongs to the topic. If
  a reader lands on a lecture from search, though, their only route onward is
  up to the hub — worth revisiting once more lectures are authored.
- **A lab links to a math unit, not to a lecture.** `LabMathReview.mathClass`
  is a single `LabLink`, and both authored labs point at a unit. Since a lab
  usually implements one specific idea, pointing at the lecture would often be
  more precise — but almost no lectures exist to point at, so the coarser
  target is currently the only one available.

## The duplication to watch

The same relationship can be stated in up to four places: a unit's
`connections`, that unit's `nextPaths`, the target lab's `nextPaths.mathClass`,
and `subject-map.md`. Nothing checks that they agree — the tests verify each
link *resolves*, not that the set is symmetric.

Two rules keep that manageable:

1. **`subject-map.md` is the plan; data is the commitment.** When a unit hub is
   authored, its row in the map and its `nextPaths` must say the same thing.
2. **Backlinks are not automatic.** If a unit names a lab, the lab should name
   the unit. A symmetry assertion in `tests/content.test.ts` would make that
   real, and does not exist yet.
