# Mathematics Class Curriculum

Three categories, 17 units, 68 chapters, 218 lectures — of which **2 are
authored**. Everything else is `planned`: listed in the navigation, not
routable.

Read with `docs/curriculum/README.md`. Ids in backticks are the registry ids
in `features/math-content/`; they are the URL segments and they are what makes
a line here checkable. Units are numbered sequentially within their category,
matching `MathUnit.unit` and the `numbers units sequentially from 1` assertion
in `tests/content.test.ts`.

Chapters group lectures on the unit hub but **do not appear in the URL** — a
lecture that moves between chapters keeps its address. Lecture titles are not
copied here; they live in the unit's own directory.

Category and unit objectives below are quoted from the registry, not written
for this file.

---

## Core Foundations

`core-foundations` · 6 units · 24 chapters · 84 lectures

Build the mathematical bedrock — linear algebra, probability, statistics, calculus, and optimization — that every computational method in biomedical science relies on.

### Unit 1 · Linear Algebra

`linear-algebra` · 15 lectures · **2 available**

Represent biomedical data as vectors and matrices, and understand the transformations that power dimensionality reduction and modeling.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Vectors and Vector Spaces | `vectors-and-spaces` | 4 (1 available) |
| Matrices and Linear Transformations | `matrices-and-transformations` | 4 |
| Eigenvalues and Eigenvectors | `eigenvalues-and-eigenvectors` | 3 |
| SVD and Principal Component Analysis | `svd-and-pca` | 4 (1 available) |

### Unit 2 · Probability Theory

`probability-theory` · 15 lectures · none authored

Quantify uncertainty in biological measurements and reason about random events.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Probability Foundations | `probability-foundations` | 4 |
| Random Variables and Distributions | `random-variables` | 4 |
| Joint and Conditional Distributions | `joint-distributions` | 4 |
| Limit Theorems | `limit-theorems` | 3 |

### Unit 3 · Statistics

`statistics` · 15 lectures · none authored

Draw reliable conclusions from noisy experimental and clinical data.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Estimation | `estimation` | 4 |
| Hypothesis Testing | `hypothesis-testing` | 4 |
| Regression | `regression` | 4 |
| Resampling and Nonparametrics | `resampling` | 3 |

### Unit 4 · Calculus

`calculus` · 14 lectures · none authored

Understand rates of change and accumulation that underlie continuous models and learning algorithms.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Single-Variable Calculus | `single-variable` | 4 |
| Multivariable Calculus | `multivariable` | 4 |
| Vector Calculus | `vector-calculus` | 3 |
| Differentiation for Learning | `differentiation-for-learning` | 3 |

### Unit 5 · Optimization

`optimization` · 13 lectures · none authored

Find the best parameters for models by minimizing objective functions.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Unconstrained Optimization | `unconstrained-optimization` | 4 |
| Convex Optimization | `convex-optimization` | 3 |
| Constrained Optimization | `constrained-optimization` | 3 |
| Stochastic and Large-Scale Optimization | `stochastic-optimization` | 3 |

### Unit 6 · Numerical Methods

`numerical-methods` · 12 lectures · none authored

Compute reliably with finite-precision arithmetic and approximate solutions to hard problems.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Numerical Representation and Error | `representation-and-error` | 3 |
| Solving Linear Systems | `linear-systems` | 3 |
| Roots and Interpolation | `roots-and-interpolation` | 3 |
| Integration and ODE Solvers | `integration-and-odes` | 3 |

---

## Computational Mathematics

`computational-mathematics` · 6 units · 24 chapters · 74 lectures

Master the mathematical frameworks — information, frequency, dynamics, and networks — that power the algorithms used to analyze biomedical data.

### Unit 1 · Information Theory

`information-theory` · 14 lectures · none authored

Learn how to quantify information and uncertainty.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Entropy and Information | `entropy-and-information` | 4 |
| Divergence and Mutual Information | `divergence-and-mutual-information` | 4 |
| Source Coding | `source-coding` | 3 |
| Channels and Applications | `channels-and-applications` | 3 |

### Unit 2 · Fourier Analysis

`fourier-analysis` · 12 lectures · none authored

Decompose signals into frequencies to analyze biomedical time series.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Fourier Series | `fourier-series` | 3 |
| The Fourier Transform | `fourier-transform` | 3 |
| The DFT and the FFT | `dft-and-fft` | 3 |
| Signal Applications | `signal-applications` | 3 |

### Unit 3 · Differential Equations

`differential-equations` · 12 lectures · none authored

Model how biological quantities change continuously over time and space.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Ordinary Differential Equations | `ordinary-differential-equations` | 3 |
| Solution Methods | `solution-methods` | 3 |
| Partial Differential Equations | `partial-differential-equations` | 3 |
| Biomedical Modeling | `biomedical-modeling` | 3 |

### Unit 4 · Dynamical Systems

`dynamical-systems` · 12 lectures · none authored

Understand the long-term behavior of nonlinear biological systems.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Phase Space and Flows | `phase-space-and-flows` | 3 |
| Fixed Points and Stability | `fixed-points-and-stability` | 3 |
| Bifurcations and Oscillations | `bifurcations-and-oscillations` | 3 |
| Chaos and Applications | `chaos-and-applications` | 3 |

### Unit 5 · Stochastic Processes

`stochastic-processes` · 12 lectures · none authored

Model randomness that evolves over time, from spike trains to molecular diffusion.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Markov Chains | `markov-chains` | 3 |
| Poisson and Point Processes | `poisson-and-point-processes` | 3 |
| Brownian Motion and SDEs | `brownian-motion-and-sdes` | 3 |
| Applications | `applications` | 3 |

### Unit 6 · Graph Theory

`graph-theory` · 12 lectures · none authored

Represent and analyze biological networks and their structure.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Graph Fundamentals | `graph-fundamentals` | 3 |
| Graph Matrices | `graph-matrices` | 3 |
| Graph Algorithms | `graph-algorithms` | 3 |
| Biological Networks | `biological-networks` | 3 |

---

## Advanced Modeling

`advanced-modeling` · 5 units · 20 chapters · 60 lectures

Explore the modern mathematical machinery — Bayesian, variational, geometric, and control-theoretic — behind frontier biomedical research.

### Unit 1 · Bayesian Inference

`bayesian-inference` · 12 lectures · none authored

Reason about model parameters with full probabilistic uncertainty.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Bayesian Foundations | `bayesian-foundations` | 3 |
| Posterior Inference | `posterior-inference` | 3 |
| Markov Chain Monte Carlo | `markov-chain-monte-carlo` | 3 |
| Hierarchical and Applied Models | `hierarchical-and-applied-models` | 3 |

### Unit 2 · Variational Methods

`variational-methods` · 12 lectures · none authored

Turn intractable inference problems into tractable optimization.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Calculus of Variations | `calculus-of-variations` | 3 |
| Variational Inference | `variational-inference` | 3 |
| Variational Autoencoders | `variational-autoencoders` | 3 |
| Applications | `applications` | 3 |

### Unit 3 · Information Geometry

`information-geometry` · 12 lectures · none authored

Treat families of probability distributions as geometric spaces.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| Statistical Manifolds | `statistical-manifolds` | 3 |
| The Fisher Information Metric | `fisher-information-metric` | 3 |
| Divergences and Geodesics | `divergences-and-geodesics` | 3 |
| The Natural Gradient | `natural-gradient` | 3 |

### Unit 4 · Manifold Learning

`manifold-learning` · 12 lectures · none authored

Uncover the low-dimensional structure hidden in high-dimensional biomedical data.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| The Manifold Hypothesis | `the-manifold-hypothesis` | 3 |
| Linear and Kernel Methods | `linear-and-kernel-methods` | 3 |
| Nonlinear Embeddings | `nonlinear-embeddings` | 3 |
| Modern Visualization | `modern-visualization` | 3 |

### Unit 5 · Control Theory

`control-theory` · 12 lectures · none authored

Steer dynamic biological systems toward desired states with feedback.

| Chapter | `id` | Lectures |
| --- | --- | --- |
| System Modeling | `system-modeling` | 3 |
| Stability and Feedback | `stability-and-feedback` | 3 |
| Optimal Control | `optimal-control` | 3 |
| Estimation and Applications | `estimation-and-applications` | 3 |
