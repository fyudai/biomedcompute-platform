# Biomedical Research Applications

Six domains, all `planned`. **No research application has been authored, and
there is no registry behind this pillar** — `features/content/data/applicationData.ts`
holds six topic cards and nothing else, and there is no
`app/(site)/research-applications/[domain]` route.

So this file is the authoring queue rather than a description of what exists.
The domain ids are real and come from that file; everything below a domain is a
proposal, and says so.

## What an entry has to name before it can be authored

`docs/roadmap/biomedApplication.md` makes **§7 Paper Walkthrough** and **§8
Reproducing the Results** mandatory sections. That has a consequence for this
file: an application is not specified until its **paper** and its **dataset**
are named. Without them, "Brain Tumor Segmentation" is a topic, not a research
application — nothing about it can be reproduced, and there is no way to tell
whether it is even feasible to author.

Every `—` below is therefore a blocking gap, not a formatting placeholder. Per
rule 4 in `docs/curriculum/README.md`, no citation is written here until it has
been checked; a plausible-looking one would be worse than the dash.

**Coding Labs** and **Math units** cite registry ids
(`domain/lab`, and unit ids from `math-class.md`). Anything named there must
exist; that is what makes these rows checkable.

---

## Neural Coding

`neural-coding` · information transmission and coding principles in neuronal
populations

### Neural Information Coding

*proposed · no route*

| | |
| --- | --- |
| **Paper** | — |
| **Dataset** | — |
| **Biomedical topics** | Sensory systems · neural spike trains · population coding |
| **Coding Labs** | `information-theory/entropy` **available** · `information-theory/mutual-information` |
| **Math units** | `probability-theory` · `information-theory` · `statistics` |

The closest thing to a shovel-ready application: `information-theory/entropy`
is authored and already uses binned extracellular spike trains, so the
computational half exists and only the paper and its dataset are missing.

### Neural State Detection

*proposed · no route*

| | |
| --- | --- |
| **Paper** | — |
| **Dataset** | — |
| **Biomedical topics** | Neural dynamics · brain states · behavioural states |
| **Coding Labs** | — *(no lab covers hidden Markov or state-space models)* |
| **Math units** | `stochastic-processes` · `linear-algebra` · `bayesian-inference` |

Hidden Markov models and state-space models are named in
`stochastic-processes` and `control-theory`, but **no Coding Lab implements
either**. This application cannot be built on the current lab set without one.

### Functional Connectivity

*proposed · no route*

| | |
| --- | --- |
| **Paper** | — |
| **Dataset** | — |
| **Biomedical topics** | Inter-areal coupling · network structure |
| **Coding Labs** | `information-theory/mutual-information` |
| **Math units** | `graph-theory` · `information-theory` · `statistics` |

---

## Computational Pathology

`computational-pathology` · deep learning and graph-based analysis of
histopathology images

### Cortical Layer Segmentation

*proposed · no route*

| | |
| --- | --- |
| **Paper** | — |
| **Dataset** | — |
| **Biomedical topics** | Histology · cortical organization · Alzheimer's disease |
| **Coding Labs** | `image-analysis/segmentation` · `image-analysis/morphology` · `machine-learning/clustering` |
| **Math units** | `graph-theory` · `optimization` · `linear-algebra` |

The earlier draft listed "Image processing" as a *mathematical* foundation. It
is a Coding Lab domain, not a math unit; the row above uses the math units the
image work actually rests on.

---

## Medical Imaging

`medical-imaging` · MRI, CT, PET, and computational analysis of biomedical
images

### Brain Tumor Segmentation

*proposed · no route*

| | |
| --- | --- |
| **Paper** | — |
| **Dataset** | — |
| **Biomedical topics** | MRI · brain tumors |
| **Coding Labs** | `image-analysis/convolution-and-filtering` · `image-analysis/segmentation` |
| **Math units** | `linear-algebra` · `optimization` · `probability-theory` |

Convolutional neural networks are the method the literature uses here, and
**no Coding Lab teaches them** — `machine-learning` stops at PCA, clustering
and model evaluation. Either this application is scoped to classical
segmentation, which the lab set does support, or a CNN lab is added first.

---

## Genomics

`genomics` · computational methods for gene expression and sequence analysis

*No application proposed.* The lab support is the strongest of any domain —
`bioinformatics` has four labs and `machine-learning/principal-component-analysis`
is **authored against a bulk gene-expression matrix** — so this is the cheapest
domain to open, and the most conspicuous gap in this file.

---

## Brain Computer Interface

`brain-computer-interface` · signal processing and machine learning for neural
interfaces

*No application proposed.* Candidate topics carried over from the earlier
subject map: **EEG spectral analysis** and **neural oscillations**, both of
which map cleanly onto `signal-processing` (all four labs) and
`fourier-analysis`.

---

## Systems Biology

`systems-biology` · modeling complex biological networks and regulatory systems

*No application proposed.* Supported by `dynamical-systems` (four labs) and by
the `differential-equations`, `dynamical-systems` and `graph-theory` math units.

---

## Unplaced

**ECG signal analysis** appeared in the earlier subject map and belongs to none
of the six domains — it is cardiac, and every domain here is neuro, imaging, or
omics. Either it gets a seventh domain (`cardiac-signals`, or similar), or it
is dropped. It is recorded here so the decision is made deliberately rather
than by omission.
