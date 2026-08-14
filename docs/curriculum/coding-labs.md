# Coding Labs Curriculum

Six domains, 25 labs — of which **2 are authored**. A `planned` lab is listed
everywhere it belongs in the curriculum but has no route, so the navigation can
describe the whole syllabus without any of it 404ing.

Read with `docs/curriculum/README.md`. Ids in backticks are the registry ids in
`features/coding-content/`. Labs are numbered within their domain, matching
`CodingLab.lab`.

The **Dataset** column is `LabDataset.name` from the registry.
`docs/roadmap/codingLab.md` §8 makes a biomedical dataset a required section of
every lab, so a `—` in that column is not a formatting gap — it is a lab whose
dataset has not been chosen, and choosing it is part of authoring the lab.

**Prerequisite, stated once:** every domain below assumes Python and NumPy from
its first lab. There is no on-ramp domain that teaches them — see *Open
decisions* in `docs/curriculum/README.md`.

---

## Information Theory

`information-theory` · 4 labs · **1 available**

Learn to measure information itself — how much uncertainty a distribution holds, how much one variable reveals about another, and how far one model sits from the truth.

| # | Lab | `id` | Level | Status | Dataset |
| --- | --- | --- | --- | --- | --- |
| 1 | Entropy — Quantifying Uncertainty | `entropy` | Introductory | **available** | Binned extracellular spike trains |
| 2 | Mutual Information | `mutual-information` | Intermediate | planned | — |
| 3 | Kullback–Leibler Divergence | `kl-divergence` | Intermediate | planned | — |
| 4 | Source Coding and Compression | `source-coding` | Intermediate | planned | — |

---

## Signal Processing

`signal-processing` · 4 labs · none authored

Take a raw biomedical time series apart — into frequencies, into bands, into time-varying spectra — using transforms and filters you have written yourself.

| # | Lab | `id` | Level | Status | Dataset |
| --- | --- | --- | --- | --- | --- |
| 1 | The Discrete Fourier Transform | `discrete-fourier-transform` | Introductory | planned | — |
| 2 | Digital Filters From Scratch | `digital-filtering` | Intermediate | planned | — |
| 3 | Power Spectral Density | `spectral-analysis` | Intermediate | planned | — |
| 4 | Time–Frequency Analysis | `time-frequency` | Advanced | planned | — |

---

## Machine Learning

`machine-learning` · 5 labs · **1 available**

Build the core learning algorithms from their objective functions up, and develop the evaluation discipline that decides whether a result is real.

| # | Lab | `id` | Level | Status | Dataset |
| --- | --- | --- | --- | --- | --- |
| 1 | Linear Regression by Gradient Descent | `linear-regression` | Introductory | planned | — |
| 2 | Logistic Regression and Classification | `logistic-regression` | Introductory | planned | — |
| 3 | Principal Component Analysis | `principal-component-analysis` | Intermediate | **available** | Bulk gene-expression matrix (samples × genes) |
| 4 | Clustering — k-Means and Hierarchical | `clustering` | Intermediate | planned | — |
| 5 | Cross-Validation and Model Evaluation | `model-evaluation` | Intermediate | planned | — |

---

## Image Analysis

`image-analysis` · 4 labs · none authored

Turn microscopy and radiology images into measurements: filter, detect, segment, and quantify — one pixel operation at a time.

| # | Lab | `id` | Level | Status | Dataset |
| --- | --- | --- | --- | --- | --- |
| 1 | Convolution and Image Filtering | `convolution-and-filtering` | Introductory | planned | — |
| 2 | Edge Detection | `edge-detection` | Intermediate | planned | — |
| 3 | Thresholding and Segmentation | `segmentation` | Intermediate | planned | — |
| 4 | Morphological Operations | `morphology` | Intermediate | planned | — |

---

## Bioinformatics

`bioinformatics` · 4 labs · none authored

Compute on biological sequences and expression data — alignment, motifs, normalization, and phylogeny — implemented rather than invoked.

| # | Lab | `id` | Level | Status | Dataset |
| --- | --- | --- | --- | --- | --- |
| 1 | Sequence Alignment | `sequence-alignment` | Introductory | planned | — |
| 2 | Motif Finding | `motif-finding` | Intermediate | planned | — |
| 3 | RNA-seq Normalization | `rna-seq-normalization` | Intermediate | planned | — |
| 4 | Phylogenetic Tree Construction | `phylogenetics` | Advanced | planned | — |

---

## Dynamical Systems

`dynamical-systems` · 4 labs · none authored

Simulate living systems as they evolve in time, from a single spiking neuron to the stability and chaos of whole networks.

| # | Lab | `id` | Level | Status | Dataset |
| --- | --- | --- | --- | --- | --- |
| 1 | Numerical Integration of ODEs | `numerical-integration` | Introductory | planned | — |
| 2 | Simulating the Hodgkin–Huxley Neuron | `hodgkin-huxley` | Advanced | planned | — |
| 3 | Stability and Bifurcation Analysis | `stability-and-bifurcation` | Advanced | planned | — |
| 4 | Chaos and Lyapunov Exponents | `chaos-and-lyapunov` | Advanced | planned | — |
