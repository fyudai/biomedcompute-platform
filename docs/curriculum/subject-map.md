# Subject Map

The cross-pillar spine: for each mathematical unit, the Coding Labs that
implement it and the research domains it serves. **One row per math unit, all
17 of them** — the coverage is the point, because a unit missing from this
table is a unit nobody has decided what to do with.

Ids are registry ids (`math-class.md`, `coding-labs.md`,
`research-applications.md`). Coding Labs are written `domain/lab`; where a
whole domain applies, the domain id alone is used.

Two unit hubs are authored — `linear-algebra` and `information-theory` — and
their rows below agree with the `nextPaths` in those files. **Every other row
is a proposal.** Authoring a unit hub means committing its row to data, and the
two must not disagree afterwards.

---

## Core Foundations

| Math unit | Coding Labs | Research domains |
| --- | --- | --- |
| `linear-algebra` | `machine-learning/principal-component-analysis` **available** · `image-analysis` · `bioinformatics` | `genomics` · `medical-imaging` |
| `probability-theory` | `information-theory/entropy` **available** · `information-theory/mutual-information` | `neural-coding` |
| `statistics` | `machine-learning/model-evaluation` · `bioinformatics/rna-seq-normalization` | `genomics` |
| `calculus` | `machine-learning/linear-regression` · `machine-learning/logistic-regression` | — |
| `optimization` | `machine-learning/linear-regression` · `machine-learning/logistic-regression` · `machine-learning/clustering` | `medical-imaging` · `computational-pathology` |
| `numerical-methods` | `dynamical-systems/numerical-integration` | `systems-biology` |

## Computational Mathematics

| Math unit | Coding Labs | Research domains |
| --- | --- | --- |
| `information-theory` | `information-theory` (all 4) · `machine-learning` · `bioinformatics` | `neural-coding` |
| `fourier-analysis` | `signal-processing` (all 4) | `brain-computer-interface` · `neural-coding` |
| `differential-equations` | `dynamical-systems/numerical-integration` · `dynamical-systems/hodgkin-huxley` | `systems-biology` |
| `dynamical-systems` | `dynamical-systems` (all 4) | `systems-biology` · `neural-coding` |
| `stochastic-processes` | **none** | `neural-coding` |
| `graph-theory` | `bioinformatics/phylogenetics` | `computational-pathology` · `systems-biology` |

## Advanced Modeling

| Math unit | Coding Labs | Research domains |
| --- | --- | --- |
| `bayesian-inference` | **none** | `neural-coding` |
| `variational-methods` | **none** | `medical-imaging` |
| `information-geometry` | **none** | — |
| `manifold-learning` | `machine-learning/principal-component-analysis` **available** *(linear case only)* | `genomics` · `neural-coding` |
| `control-theory` | **none** | `brain-computer-interface` |

---

## What the table shows

**Five units have no Coding Lab that implements them at all** —
`stochastic-processes`, `bayesian-inference`, `variational-methods`,
`information-geometry`, `control-theory` — and a sixth, `manifold-learning`, is
reachable only through PCA, which is its linear special case. That is 60 of the
218 lectures with no computational counterpart.

The concentration is not random: **four of the five Advanced Modeling units
have nothing**. No lab implements MCMC, variational inference, a natural
gradient, a nonlinear embedding, or a Kalman filter. The 25 labs stop at the
level of Core Foundations and Computational Mathematics, so the platform's
third category currently has no *Build* stage — only *Understand*. Against the
three-stage framework in `docs/product/product-spec.md`, that is the largest
structural gap in the curriculum.

Two consequences follow, and both are decisions rather than tasks:

- **Advanced Modeling either grows labs or is honestly scoped as theory.**
  A seventh coding domain (working name: advanced modeling / probabilistic
  methods) would close it. Leaving it as-is is defensible too, but should be
  stated on the category hub rather than left for a reader to discover.
- **`information-geometry` has no research domain either.** It is the only unit
  in the table with neither a lab nor an application — 12 lectures connected to
  nothing on either side. Worth confirming it belongs in the curriculum at all.

Two smaller notes:

- `image-analysis` has four labs, and both domains they serve —
  `medical-imaging` and `computational-pathology` — have zero authored
  applications. The labs are ahead of the applications there.
- `genomics` is the best-supported research domain in the platform (four
  `bioinformatics` labs plus an authored PCA lab built on a gene-expression
  matrix) and has no application proposed. See `research-applications.md`.
