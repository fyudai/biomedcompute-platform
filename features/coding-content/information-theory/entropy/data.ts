import type { LabDefinition } from "../../types";

// Reference lab for the Coding Lab feature — the vertical slice that every
// other lab is authored against. All 13 sections of docs/roadmap/codingLab.md
// are filled in here; section 7 carries its InteractiveSpec as a preview until
// the execution runtime lands.
export const entropyLab: LabDefinition = {
    id: "entropy",
    title: "Entropy — Quantifying Uncertainty",
    status: "available",
    level: "Introductory",
    language: "Python",
    summary:
        "Derive Shannon entropy from the idea of surprise, implement it from scratch, and use it to measure how much a neural spike train can tell you.",

    // ---------------------------------------------------------------- 1
    overview: {
        motivation:
            "Biomedical data is uncertainty made measurable: a neuron either spikes or it does not, a base is one of four, a patient either responds or does not. Entropy gives that uncertainty a single number in bits — the average amount of information you gain by making one observation. It is the quantity underneath mutual information, KL divergence, cross-entropy loss, decision-tree splits, and the capacity of a neural code, so it is the right place to start.",
        objectives: [
            "Explain what Shannon entropy measures, and why a logarithm appears in the definition.",
            "Turn the equation H(X) = −Σ p log p into an algorithm with explicit numerical edge cases.",
            "Implement entropy, joint entropy, and conditional entropy in plain Python — no scientific libraries.",
            "Estimate entropy from a finite sample and recognize the downward bias that introduces.",
            "Apply the estimator to binned spike trains and interpret the result as an information rate.",
            "Say when entropy is the wrong tool for the data in front of you.",
        ],
        prerequisites: [
            {
                label: "Probability Theory",
                href: "/math-class/core-foundations/probability-theory",
                description:
                    "Discrete distributions, expectation, and independence — entropy is an expectation.",
            },
            {
                label: "Information Theory",
                href: "/math-class/computational-mathematics/information-theory",
                description:
                    "Self-information, entropy, and the chain rule, developed from first principles.",
            },
        ],
    },

    // ---------------------------------------------------------------- 2
    problem: {
        question:
            "How can we compress the uncertainty in a whole probability distribution into a single number?",
        statement:
            "Given a discrete random variable X over outcomes x₁ … x_K with probabilities p₁ … p_K, produce one scalar that is large when the outcome is hard to predict and zero when it is certain — and that behaves sensibly when we combine independent sources.",
        difficulties: [
            "Variance measures spread along an ordered numeric axis. Most biomedical variables are categorical — genotype, cell type, spike-word — where 'spread' has no meaning.",
            "The answer must not depend on how the outcomes are labeled or ordered. Renaming category 3 to category 1 cannot change how uncertain we are.",
            "Uncertainty from independent sources should add. Two independent fair coins should be exactly twice as uncertain as one.",
            "In practice we never have p — only a finite sample from it. Any measure has to survive being estimated from counts.",
        ],
        naiveApproaches: [
            {
                approach: "Count the outcomes: uncertainty = K, or log K (Hartley, 1928).",
                whyItFails:
                    "It ignores that outcomes are not equally likely. A coin landing heads 99% of the time still has two outcomes but is nearly certain.",
            },
            {
                approach: "Take the variance of the probability vector.",
                whyItFails:
                    "It depends on an arbitrary numbering of the outcomes and is not additive across independent variables.",
            },
            {
                approach: "Report 1 − max p, how often the best guess is wrong.",
                whyItFails:
                    "It throws away the shape of the rest of the distribution: one dominant outcome plus 2 alternatives scores the same as one plus 200.",
            },
        ],
        assumptions: [
            "Outcomes are discrete, mutually exclusive, and exhaustive.",
            "Probabilities are non-negative and sum to one (counts are normalized before use).",
            "Samples, where used, are i.i.d. draws from a stationary source.",
        ],
    },

    // ---------------------------------------------------------------- 3
    mathReview: {
        summary:
            "Entropy falls out of one requirement: surprise from independent events should add. Probabilities of independent events multiply, and the only continuous function turning multiplication into addition is the logarithm — so surprise is a log, and entropy is its average.",
        definitions: [
            {
                term: "Self-information (surprisal)",
                formula: "I(x) = −log₂ p(x)",
                description:
                    "Bits of surprise on seeing outcome x. A certain event (p = 1) carries 0 bits; a one-in-a-million event carries ≈ 20.",
            },
            {
                term: "Shannon entropy",
                formula: "H(X) = −Σₓ p(x) log₂ p(x) = E[I(X)]",
                description:
                    "The average surprise per observation — the expected number of yes/no questions needed to pin down the outcome.",
            },
            {
                term: "Bounds",
                formula: "0 ≤ H(X) ≤ log₂ K",
                description:
                    "Zero when one outcome is certain; maximal, log₂ K bits, when all K outcomes are equally likely.",
            },
            {
                term: "Joint entropy",
                formula: "H(X, Y) = −Σₓ Σᵧ p(x, y) log₂ p(x, y)",
                description:
                    "Uncertainty in the pair. Equals H(X) + H(Y) exactly when X and Y are independent.",
            },
            {
                term: "Conditional entropy (chain rule)",
                formula: "H(Y | X) = H(X, Y) − H(X)",
                description:
                    "What is left uncertain about Y once X is known. Never larger than H(Y): knowing more never hurts on average.",
            },
        ],
        intuition: [
            "The log turns products into sums, which is exactly why entropy is additive over independent sources.",
            "H is the average code length, in bits, of the best possible code for the source — the content of Shannon's source coding theorem.",
            "Entropy is a property of the distribution, not of any single outcome. A skewed distribution has low entropy even though its rare outcomes are individually very surprising.",
            "Flattening a distribution always raises H; concentrating it always lowers H.",
        ],
        inputs: [
            "A probability vector p of length K, or raw counts over K observed outcomes.",
            "A logarithm base: 2 for bits, e for nats, 10 for bans.",
        ],
        outputs: [
            "A single non-negative scalar H in the chosen units, bounded above by log K.",
        ],
        assumptions: [
            "p(x) ≥ 0 for all x and Σ p(x) = 1 after normalization.",
            "0 · log 0 is taken as 0, the limit of p log p as p → 0.",
            "For sample-based estimates, every outcome with non-zero probability has a chance of appearing in the sample.",
        ],
        mathClass: {
            label: "Math Class — Information Theory",
            href: "/math-class/computational-mathematics/information-theory",
            description:
                "Entropy and Information · Divergence and Mutual Information · Source Coding.",
        },
    },

    // ---------------------------------------------------------------- 4
    algorithm: {
        summary:
            "The equation is a sum over outcomes, so the algorithm is a single pass. The engineering is entirely in the guards: reject negative inputs, normalize so counts and probabilities are both accepted, skip the zero-probability terms that would evaluate log 0, and convert the base only once at the end.",
        pipeline: [
            "Probability distribution (or raw counts)",
            "Validate — non-negative, at least one positive value",
            "Normalize so the values sum to 1",
            "For each outcome with p > 0, compute −p log p",
            "Accumulate the terms",
            "Convert from nats to the requested base",
            "Entropy H, in bits",
        ],
        pseudocode: `function ENTROPY(values, base = 2):
    # values may be probabilities or raw counts
    if any value < 0:
        error "negative value"

    total ← SUM(values)
    if total ≤ 0:
        error "distribution has no mass"

    H ← 0                                  # accumulated in nats
    for each value in values:
        if value > 0:                      # 0·log 0 = 0, by continuity
            p ← value / total
            H ← H − p × ln(p)

    H ← MAX(H, 0)                          # round-off can go slightly negative
    return H / ln(base)                    # nats → bits when base = 2`,
        complexity: {
            time: "Θ(K) — one pass over the K outcomes, one logarithm each.",
            space: "Θ(1) beyond the input (Θ(K) if the sum is accumulated exactly).",
            note: "Estimating H from N samples costs Θ(N) to tally plus Θ(K) to sum. The cost is never the bottleneck — the sample size needed for an unbiased estimate is.",
        },
    },

    // ---------------------------------------------------------------- 5
    implementation: {
        summary:
            "Plain Python: the standard library's math module and nothing else. Every guard in the pseudocode appears explicitly, so the numerical behavior is visible rather than hidden inside a library call.",
        samples: [
            {
                id: "entropy",
                caption: "Entropy of a distribution",
                language: "python",
                code: `from math import fsum, log


def entropy(values, base=2):
    """Shannon entropy of a discrete distribution.

    \`values\` may be probabilities or raw counts — anything non-negative.
    They are normalized internally, so the caller never has to.
    """
    if any(value < 0 for value in values):
        raise ValueError("values must be non-negative")

    total = fsum(values)
    if total <= 0:
        raise ValueError("distribution has no mass")

    # Terms with p = 0 contribute 0 (the limit of p·log p as p -> 0),
    # so they are skipped rather than evaluated -- log(0) is undefined.
    terms = []
    for value in values:
        if value > 0:
            p = value / total
            terms.append(-p * log(p))

    # fsum keeps the rounding error from growing with the outcome count.
    nats = fsum(terms)

    # A near-deterministic distribution can round to a tiny negative number.
    return max(nats, 0.0) / log(base)`,
                explanation:
                    "Accepting counts as well as probabilities removes the single most common caller-side bug — forgetting to normalize — and costs one extra division per outcome.",
                runnable: {
                    demo: `for label, values in [
    ("fair coin", [0.5, 0.5]),
    ("fair die", [1] * 6),
    ("loaded die", [5, 1, 1, 1, 1, 1]),
    ("certain outcome", [1, 0, 0]),
]:
    print(f"{label:<16}{entropy(values):.4f} bits")`,
                },
            },
            {
                id: "estimators",
                caption: "Estimating entropy from a finite sample",
                language: "python",
                code: `def tally(samples):
    """Count occurrences of each outcome. Outcomes need only be hashable."""
    table = {}
    for outcome in samples:
        table[outcome] = table.get(outcome, 0) + 1
    return table


def plugin_entropy(samples, base=2):
    """Maximum-likelihood ("plug-in") estimate: tally, then apply entropy().

    Biased *downward*. Outcomes that never appeared contribute nothing, so a
    finite sample always looks more predictable than the source really is.
    """
    return entropy(list(tally(samples).values()), base)


def miller_madow_entropy(samples, base=2):
    """Plug-in estimate plus the first-order bias correction.

    Adds (K - 1) / (2N) nats, where K is the number of *observed* outcomes
    and N the sample size. Cheap, and removes most of the bias when N >> K.
    """
    table = tally(samples)
    n = sum(table.values())
    k = len(table)
    correction = (k - 1) / (2 * n) / log(base)
    return plugin_entropy(samples, base) + correction`,
                explanation:
                    "The gap between these two functions is the whole practical difficulty of entropy estimation: the equation is exact, the estimate is not.",
                runnable: {
                    requires: ["entropy"],
                    demo: `import random

random.seed(7)

# A uniform source over 8 outcomes: exactly 3 bits, by construction.
truth = entropy([1] * 8)

print(f"{'N':>6}{'plug-in':>12}{'Miller-Madow':>15}{'truth':>9}")
for n in (20, 100, 1000, 10000):
    draws = [random.randrange(8) for _ in range(n)]
    print(
        f"{n:>6}{plugin_entropy(draws):>12.4f}"
        f"{miller_madow_entropy(draws):>15.4f}{truth:>9.4f}"
    )`,
                },
            },
            {
                id: "joint-conditional",
                caption: "Joint entropy, conditional entropy, and mutual information",
                language: "python",
                code: `def joint_entropy(pairs, base=2):
    """H(X, Y) from paired observations [(x1, y1), (x2, y2), ...].

    A pair is just another outcome, so this is plugin_entropy on the pairs.
    """
    return plugin_entropy(list(pairs), base)


def conditional_entropy(pairs, base=2):
    """H(Y | X) = H(X, Y) - H(X) -- the chain rule, applied directly.

    Averaging per-x entropies gives the same number, but the chain rule
    reuses code that is already tested.
    """
    pairs = list(pairs)
    xs = [x for x, _ in pairs]
    return joint_entropy(pairs, base) - plugin_entropy(xs, base)


def mutual_information(pairs, base=2):
    """I(X; Y) = H(Y) - H(Y | X) -- how many bits X reveals about Y."""
    pairs = list(pairs)
    ys = [y for _, y in pairs]
    return plugin_entropy(ys, base) - conditional_entropy(pairs, base)`,
                explanation:
                    "Everything in this lab's domain — mutual information, information gain, feature ranking — is built from the one entropy function above. Get it right once.",
                runnable: {
                    requires: ["entropy", "estimators"],
                    demo: `pairs = [("a", 0), ("a", 0), ("a", 1), ("b", 1), ("b", 1), ("b", 1)]

xs = [x for x, _ in pairs]
ys = [y for _, y in pairs]

print(f"H(X)      {plugin_entropy(xs):.4f} bits")
print(f"H(Y)      {plugin_entropy(ys):.4f} bits")
print(f"H(X, Y)   {joint_entropy(pairs):.4f} bits")
print(f"H(Y | X)  {conditional_entropy(pairs):.4f} bits")
print(f"I(X; Y)   {mutual_information(pairs):.4f} bits")

# The chain rule, checked rather than asserted: H(X) + H(Y|X) == H(X, Y).
print(f"\\nchain rule: {plugin_entropy(xs) + conditional_entropy(pairs):.4f}"
      f" == {joint_entropy(pairs):.4f}")`,
                },
            },
            {
                id: "checks",
                caption: "Checking the implementation against what we already know",
                language: "python",
                code: `# A fair coin is exactly one bit of uncertainty.
assert abs(entropy([0.5, 0.5]) - 1.0) < 1e-12

# Certainty carries no information.
assert entropy([1.0, 0.0, 0.0]) == 0.0

# Raw counts are accepted: four equally likely outcomes -> 2 bits.
assert abs(entropy([7, 7, 7, 7]) - 2.0) < 1e-12

# Entropy is maximal for the uniform distribution.
assert entropy([0.7, 0.1, 0.1, 0.1]) < entropy([0.25] * 4)

# Base conversion: bits = nats / ln 2.
from math import e
assert abs(entropy([0.3, 0.7], base=2) - entropy([0.3, 0.7], base=e) / log(2)) < 1e-12

# Knowing X never increases uncertainty about Y.
pairs = [("a", 0), ("a", 0), ("a", 1), ("b", 1), ("b", 1), ("b", 1)]
assert conditional_entropy(pairs) <= plugin_entropy([y for _, y in pairs]) + 1e-12`,
                explanation:
                    "These are not unit tests for their own sake — each one pins down a property from the Mathematical Review, so a failure tells you which piece of the theory the code violates.",
                runnable: {
                    requires: ["entropy", "estimators", "joint-conditional"],
                    demo: `print("all checks passed")

# Try breaking one: drop the max(nats, 0.0) clamp in entropy() and rerun.`,
                },
            },
        ],
        numericalNotes: [
            "log(0) raises ValueError in Python rather than returning −inf, so zero-probability terms must be skipped, not multiplied out.",
            "Naive summation accumulates error proportional to the number of terms; math.fsum is exact to within one rounding and costs almost nothing here.",
            "For a nearly deterministic distribution the sum can land at −1e−17. Clamping at zero keeps downstream code (which assumes H ≥ 0) safe.",
            "Very large count vectors overflow nothing, but repeated division by `total` is the dominant round-off source — normalize once, inside the loop, from a single exact total.",
        ],
    },

    // ---------------------------------------------------------------- 6
    intuition: {
        summary:
            "Before running anything, predict the answer. The gap between your prediction and the output is where intuition actually forms.",
        probes: [
            {
                question: "What happens to H as one outcome's probability grows toward 1?",
                expectation:
                    "H falls monotonically to 0. The dominant term −p log p shrinks because log p → 0, and every other term shrinks because p → 0.",
            },
            {
                question:
                    "You add 100 new outcomes, each with probability 10⁻⁶. How much does H change?",
                expectation:
                    "Barely — about 0.002 bits. Since p log p → 0 as p → 0, rare outcomes are almost free. Entropy is dominated by the bulk of the distribution, not its tail.",
            },
            {
                question:
                    "You estimate H from 50 samples over 100 possible outcomes. Is the estimate too high or too low?",
                expectation:
                    "Too low, badly. Unobserved outcomes contribute nothing, so the sample looks more predictable than the source. The bias is roughly −(K−1)/(2N) nats — here about −0.7 bits.",
            },
            {
                question: "You halve the bin width when discretizing a continuous EEG signal. What happens to H?",
                expectation:
                    "It rises by about one bit per halving and keeps rising forever. Discrete entropy of a continuous signal is not a fixed quantity — only differences of entropies (mutual information, KL divergence) are stable under rebinning.",
            },
            {
                question: "The signal is non-stationary — its distribution drifts over the recording. What does H mean now?",
                expectation:
                    "The pooled estimate measures the mixture, which is more uncertain than the source at any single moment. Entropy will be overestimated relative to the instantaneous distribution.",
            },
            {
                question: "You shuffle the outcome labels. What happens to H?",
                expectation:
                    "Nothing at all. Entropy sees only the multiset of probabilities. That invariance is the point — and the limitation, since it also means entropy has no notion of two outcomes being 'close'.",
            },
        ],
    },

    // ---------------------------------------------------------------- 7
    experiment: {
        status: "live",
        summary:
            "Shape a distribution by hand and watch its entropy respond, then switch to sampling from that same distribution to see the estimator's bias appear and slowly disappear as N grows.",
        controls: [
            {
                id: "family",
                label: "Distribution family",
                kind: "dropdown",
                range: "uniform · peaked · two-cluster · power-law",
                description: "The source distribution to analyze.",
                initial: "uniform",
                options: [
                    { value: "uniform", label: "Uniform" },
                    { value: "peaked", label: "Peaked" },
                    { value: "two-cluster", label: "Two-cluster" },
                    { value: "power-law", label: "Power-law" },
                ],
            },
            {
                id: "outcomes",
                label: "Number of outcomes K",
                kind: "slider",
                range: "2 – 64",
                description: "Sets the ceiling log₂K that entropy is measured against.",
                min: 2,
                max: 64,
                step: 1,
                initial: 8,
            },
            {
                id: "skew",
                label: "Skew",
                kind: "slider",
                range: "0 (uniform) – 1 (deterministic)",
                description: "Concentrates mass on one outcome, sweeping H from log₂K down to 0.",
                min: 0,
                max: 1,
                step: 0.01,
                initial: 0,
            },
            {
                id: "samples",
                label: "Sample size N",
                kind: "slider",
                range: "10 – 10,000 (log scale)",
                description: "How many draws the plug-in estimator sees.",
                min: 10,
                max: 10000,
                logarithmic: true,
                initial: 200,
            },
            {
                id: "estimate",
                label: "Estimate from samples",
                kind: "checkbox",
                description:
                    "Switch between the exact entropy of p and the estimate from N draws, with and without the Miller–Madow correction.",
                initial: false,
            },
            {
                id: "resample",
                label: "Draw new sample",
                kind: "generator",
                description: "Redraws at fixed parameters to expose estimator variance.",
            },
        ],
        visualizations: [
            {
                title: "Distribution bar chart",
                description:
                    "The probability of each outcome, with the −p log p contribution of each bar overlaid — showing which outcomes actually carry the entropy.",
            },
            {
                title: "Entropy meter",
                description: "H in bits against the log₂K ceiling for the current K.",
            },
            {
                title: "Convergence curve",
                description:
                    "Estimated H against sample size N, with the true H as a horizontal line — the downward bias, and how slowly it closes.",
            },
        ],
        readouts: [
            "H(X) in bits",
            "Maximum possible entropy log₂K",
            "Efficiency H / log₂K",
            "Estimator bias (estimate − truth)",
        ],
    },

    // ---------------------------------------------------------------- 8
    dataset: {
        name: "Binned extracellular spike trains",
        modality: "Neural electrophysiology (single-unit / multi-unit recordings)",
        description:
            "A spike train is a list of times at which one neuron fired. Discretize the recording into bins of width Δt and each bin becomes a binary symbol — 1 if the neuron spiked, 0 if it did not. Group L consecutive bins into a 'word' and the recording becomes a sample of words drawn from a 2^L-symbol alphabet.",
        task: "Estimate the entropy of the word distribution at several word lengths L, divide by L·Δt to get an entropy rate in bits per second, then repeat on repeated presentations of the same stimulus to get the noise entropy. The difference is the information the spike train carries about the stimulus — the 'direct method' of Strong et al. (1998).",
        interpretation:
            "Total entropy is the capacity of the code: how many distinguishable messages this neuron could send. Noise entropy is how much of that variability is unrelated to the stimulus. Their difference is what the neuron actually communicates. Watch the sampling problem bite here: the alphabet grows as 2^L while the sample size stays fixed, so estimates must be extrapolated to N → ∞ rather than read off directly.",
        sources: [
            {
                label: "CRCNS — public neurophysiology datasets",
                href: "https://crcns.org/data-sets",
                note: "Candidate source for the bundled sample; spike-time data across visual, auditory, and hippocampal recordings.",
            },
            {
                label: "PhysioNet — physiologic signal archives",
                href: "https://physionet.org/",
                note: "EEG and ECG alternatives if you would rather bin a continuous signal than a point process.",
            },
        ],
    },

    // ---------------------------------------------------------------- 9
    assessment: {
        strengths: [
            "Distribution-free — it assumes nothing about shape, only that the outcomes are discrete.",
            "Invariant to relabeling, so it applies to categorical data where variance is meaningless.",
            "Additive over independent sources, which makes the chain rule and mutual information possible.",
            "Units are interpretable: bits, directly comparable to log₂K and to code lengths.",
            "Θ(K) to compute — the theory is the hard part, never the computation.",
        ],
        limitations: [
            "It measures the distribution, not your data. Everything depends on how well p is estimated.",
            "The plug-in estimator is biased downward, and the bias grows with the alphabet size.",
            "Continuous signals must be discretized, and the value depends on the bin width you chose.",
            "It ignores any ordering or distance between outcomes: for an ordered variable, confusing adjacent bins costs the same as confusing extremes.",
            "It assumes stationarity. A drifting source has no single distribution to measure.",
            "A scalar hides structure — two very different distributions can share an entropy.",
        ],
        failureCases: [
            {
                scenario: "Alphabet size K is comparable to sample size N (long spike words, rare genotypes).",
                consequence:
                    "Severe downward bias — often reported as a real effect. Use Miller–Madow, NSB, or extrapolate over N before trusting the number.",
            },
            {
                scenario: "Bin width chosen for convenience when discretizing a continuous signal.",
                consequence:
                    "H shifts by log(1/Δ) with the choice, so absolute values are not comparable across studies. Report differences of entropies instead.",
            },
            {
                scenario: "Zero-probability outcomes passed through a naive −Σ p log p.",
                consequence: "log(0) raises, or silently produces NaN, and the whole sum is destroyed.",
            },
            {
                scenario: "Unnormalized counts passed to a function that assumes probabilities.",
                consequence:
                    "A meaningless number, frequently negative, with no error raised. This is why entropy() normalizes rather than trusting its caller.",
            },
        ],
    },

    // ---------------------------------------------------------------- 10
    exercises: [
        {
            id: "e1",
            kind: "complete-the-code",
            prompt:
                "Fill in a `surprisal(p)` helper returning −log₂ p, and rewrite entropy() so it is literally the expectation Σ p · surprisal(p). Confirm both versions agree to 1e−12 across random distributions.",
            hint: "The zero-probability guard has to move into whichever function does the summing.",
        },
        {
            id: "e2",
            kind: "modify",
            prompt:
                "Compute H for the same distribution in bits, nats, and bans. Verify H_bits = H_nats / ln 2 = H_bans · log₂10, and explain why the base is a unit choice rather than a modeling choice.",
        },
        {
            id: "e3",
            kind: "improve",
            prompt:
                "Replace math.fsum with the built-in sum in entropy() and compare results on a uniform distribution over 10⁶ outcomes. How large is the error, and does it matter at the precision you would report?",
            hint: "Compare against the exact answer, log₂(10⁶).",
        },
        {
            id: "e4",
            kind: "compare",
            prompt:
                "Draw N samples from a known 32-outcome distribution for N = 10, 100, 1000, 10000. Plot plug-in and Miller–Madow estimates against the true entropy. At what N does the bias drop below 0.05 bits for each?",
        },
        {
            id: "e5",
            kind: "analyze",
            prompt:
                "Bin a spike train at Δt = 1, 2, 5, 10, 20 ms and plot entropy rate (bits/second) against bin width. Explain the trend — and identify which part of it is real structure and which is estimator bias.",
        },
        {
            id: "e6",
            kind: "open-ended",
            prompt:
                "Using only the functions in this lab, rank a set of candidate features by the mutual information each carries about a binary label. Then break your own ranking: construct a feature that scores highly and is useless.",
            hint: "A feature that is unique per sample (an ID) has maximal mutual information with anything.",
        },
    ],

    // ---------------------------------------------------------------- 11
    nextPaths: {
        mathClass: [
            {
                label: "Information Theory",
                href: "/math-class/computational-mathematics/information-theory",
                description: "The full theory: divergence, source coding, channel capacity.",
            },
            {
                label: "Probability Theory",
                href: "/math-class/core-foundations/probability-theory",
                description: "Solidify expectation, independence, and conditioning.",
            },
        ],
        codingLabs: [
            {
                label: "Mutual Information",
                href: "/coding-labs/information-theory",
                description: "Measure the dependence between two variables, built from this entropy code.",
            },
            {
                label: "Kullback–Leibler Divergence",
                href: "/coding-labs/information-theory",
                description: "The cost of using the wrong distribution — and where cross-entropy loss comes from.",
            },
        ],
        researchApplications: [
            {
                label: "Neural Coding",
                href: "/research-applications",
                description: "Information transmission and coding principles in neuronal populations.",
            },
            {
                label: "Genomics",
                href: "/research-applications",
                description: "Entropy-based scoring of sequence conservation and regulatory motifs.",
            },
        ],
    },

    // ---------------------------------------------------------------- 12
    reading: [
        {
            label: "Shannon (1948) — A Mathematical Theory of Communication",
            href: "https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf",
            note: "The original. Section 6 derives entropy from three axioms in under two pages.",
        },
        {
            label: "colah — Visual Information Theory",
            href: "https://colah.github.io/posts/2015-09-Visual-Information/",
            note: "The best pictorial account of why the logarithm is there.",
        },
        {
            label: "MacKay — Information Theory, Inference, and Learning Algorithms",
            href: "https://www.inference.org.uk/mackay/itila/",
            note: "Free full text. Chapters 1–4 cover everything in this lab and more.",
        },
        {
            label: "Cover & Thomas — Elements of Information Theory (2nd ed.)",
            note: "Chapter 2 is the standard reference for entropy, joint entropy, and the chain rule.",
        },
        {
            label: "Strong, Koberle, de Ruyter van Steveninck & Bialek (1998) — Entropy and Information in Neural Spike Trains",
            href: "https://doi.org/10.1103/PhysRevLett.80.197",
            note: "The direct method used in the Biomedical Dataset section.",
        },
        {
            label: "Paninski (2003) — Estimation of Entropy and Mutual Information",
            note: "Neural Computation 15(6). The definitive treatment of estimator bias in the undersampled regime.",
        },
    ],

    // ---------------------------------------------------------------- 13
    notes: [
        {
            id: "why-the-logarithm",
            title: "Why a logarithm?",
            body: [
                "Shannon asked for a measure H(p₁ … p_K) satisfying three requirements: it is continuous in the probabilities; for uniform distributions it increases with K; and it is consistent under grouping — measuring uncertainty in two stages must give the same total as measuring it in one.",
                "Those three requirements have exactly one solution up to a positive constant: H = −C Σ p log p. The constant is the choice of base, which is only a choice of unit. Nothing else about the form is free.",
                "The shortest intuition: independent probabilities multiply, and we want independent uncertainties to add. The logarithm is the unique continuous map from multiplication to addition.",
            ],
        },
        {
            id: "zero-log-zero",
            title: "0 · log 0 = 0",
            body: [
                "The expression is undefined as written, but the limit is not: p log p → 0 as p → 0⁺, because p vanishes faster than log p diverges. Entropy adopts that limit by convention, which is what makes H continuous as an outcome's probability falls to zero.",
                "Numerically this is why the implementation skips zero terms rather than computing them. It is not a hack around a library quirk — it is the definition.",
            ],
        },
        {
            id: "bits-nats-bans",
            title: "Bits, nats, and bans",
            body: [
                "Base 2 gives bits, the natural unit when outcomes are encoded as binary strings. Base e gives nats, which is the convenient base for calculus — derivatives of entropy are cleanest there, so machine-learning losses are usually written in nats.",
                "Base 10 gives bans (or hartleys), the unit Turing's team used at Bletchley Park. Converting is a single division: H_base_b = H_nats / ln b.",
            ],
        },
        {
            id: "differential-entropy",
            title: "The continuous case, and why it is different",
            body: [
                "For a continuous density f, differential entropy h(X) = −∫ f log f looks like the obvious analogue, but it is a different object. It can be negative, it changes under a change of variables, and it is not the limit of the discrete entropy — discretizing at resolution Δ gives H ≈ h(X) + log(1/Δ), which diverges as Δ → 0.",
                "The practical consequence: never compare absolute entropies computed at different bin widths. Differences of entropies — mutual information, KL divergence — have the divergent term cancel, and those are safe.",
            ],
        },
        {
            id: "estimator-bias",
            title: "Why the plug-in estimator is biased downward",
            body: [
                "Entropy is a concave function of the distribution, and the empirical distribution is a noisy version of the true one. By Jensen's inequality, the expected entropy of a noisy distribution is below the entropy of its mean — so E[Ĥ] < H, always.",
                "To first order the bias is −(K−1)/(2N) nats, where K is the number of outcomes with non-zero probability and N the sample size. Miller–Madow simply adds that term back, using the observed number of outcomes as a stand-in for K — which is itself an underestimate, so the correction is partial.",
                "When K is comparable to N, no correction is reliable. The standard responses are the NSB estimator, which places a prior over distributions, or extrapolating Ĥ against 1/N to the N → ∞ intercept, as the direct method does for spike trains.",
            ],
        },
    ],
};
