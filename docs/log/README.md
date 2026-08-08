# Engineering log

A weekly record of what the platform's development actually involved, kept
because **the git history does not hold it.** Commits say what changed. They do
not say what was decided and why, what was measured, what was tried and
abandoned, or what surprised us — and those are the things that are expensive to
rediscover six months later.

```
docs/log/
  README.md          ← this file: the convention
  2026-06/           ← reconstructed
  2026-07/           ← reconstructed
  2026-08/           ← kept as the work happens, from week 2 onward
    week1.md         ← Aug 1–7
    week2.md         ← Aug 8–14
    week3.md         ← Aug 15–21
    week4.md         ← Aug 22–31
```

The project began on **15 June 2026**. June and July were reconstructed from git
on 8 August, so the first two months read differently from the rest — see
*Reconstructed months* below.

## Weeks

One folder per month, `YYYY-MM`. Four files per month, `week1`–`week4`, split by
**day of the month** rather than by ISO week: 1–7, 8–14, 15–21, and 22–end.

Day ranges rather than ISO weeks because ISO weeks straddle month boundaries —
August 2026 touches ISO weeks 31 through 36, and week 31 contributes two days.
A monthly folder whose weeks belong to it entirely is easier to read back.

Week 4 is always the long one (10 days in a 31-day month). That is a deliberate
trade for a fixed four-file shape.

*(August 2026 is a happy accident: the 1st is a Saturday, so 1–7, 8–14 and 15–21
land exactly on Saturday–Friday weeks anyway.)*

## Sections

Every week file carries the same eight headings, in this order. A heading with
nothing under it stays, marked `—`; an empty section is information too.

| Section | What belongs in it |
| --- | --- |
| **Objective** | What the week was *for*, in a sentence or two. Written at the start, not rewritten at the end to match what happened. |
| **To-do** | The checklist as it stood. Leave unchecked items unchecked — a week that did not finish its list should look like one. |
| **Completed** | What shipped, with commit hashes. One line each; the commit carries the detail. |
| **Decisions** | **The highest-value section.** What was decided, why, what was rejected, and where it is recorded (a roadmap §, an ADR). Git cannot hold a rejected alternative. |
| **Measurements** | Numbers that drove a decision — benchmarks, payload sizes, contrast ratios. These evaporate fastest and are the most annoying to re-derive. |
| **Next** | What the following week starts on, and anything blocking it. |
| **Worth noting** | Surprises, gotchas, and traps. Things that cost an hour and would cost it again. |
| **Comments** | Free-form. Process observations, pace, anything that does not fit above. |

## Reconstructed months

`2026-06` and `2026-07` were written on 8 August from git history, after the
fact. Every file in them opens with a blockquote saying so and naming what its
evidence was, because the sections are **not equally trustworthy** when
reconstructed:

| Section | Reliability when reconstructed |
| --- | --- |
| Completed | **Reliable.** Commits, hashes, dates, diffstats. |
| Decisions | **Varies, and each file says which.** Best where a document was committed that week and states the decision outright — the product spec (16 June), the roadmaps (4 July), the Q1 resolution visible in a 27 July diff. Weakest where it is read off the shape of the code, which is inference and is labelled as inference. |
| Measurements | **Mostly empty.** Almost nothing was measured before August, and nothing that was got written down. |
| Worth noting / Comments | Observations made in hindsight, not at the time. |

Two things fell out of the reconstruction that are worth stating once, here:

- **A gap cannot be reconstructed.** 5–25 July is three weeks with no commits and
  therefore no recoverable content — whether it was a break, a planning period,
  or work done elsewhere is simply gone. One sentence written at the time would
  have kept it.
- **Rejected options do not survive in git.** Q1 was posed on 26 July and
  resolved on 27 July with only the chosen answer written down. The alternatives
  are unrecoverable. August's decisions record their rejected options in tables,
  which is the pattern to keep.

Do not reconstruct further months. Write them as they happen.

## Rules

1. **Never write a future week as though it happened.** Weeks that have not
   started say so at the top and carry objectives only.
2. **Record the rejected option, not just the chosen one.** "We considered X and
   did not do it because Y" is the sentence that stops X being re-litigated.
3. **Numbers with units and context.** "488 ms at d=200 in JS" beats "too slow".
4. **Link, do not duplicate.** Decisions with a real home in the roadmap get a
   pointer, not a copy — the roadmap is the source of truth and this is the
   record of when and why it changed.
