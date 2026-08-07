import type { ChapterDefinition, UnitHub } from "../../types"

export const informationTheoryData: ChapterDefinition[] = [
    {
        id: "entropy-and-information",
        title: "Entropy and Information",
        lectures: [
            { id: "self-information", title: "Self-information" },
            { id: "shannon-entropy", title: "Shannon entropy" },
            { id: "joint-and-conditional-entropy", title: "Joint and conditional entropy" },
            { id: "cross-entropy", title: "Cross-entropy" },
        ],
    },
    {
        id: "divergence-and-mutual-information",
        title: "Divergence and Mutual Information",
        lectures: [
            { id: "kullback-leibler-divergence", title: "Kullback–Leibler divergence" },
            { id: "mutual-information", title: "Mutual information" },
            { id: "information-gain", title: "Information gain" },
            { id: "application-feature-selection", title: "Application: feature selection" },
        ],
    },
    {
        id: "source-coding",
        title: "Source Coding",
        lectures: [
            { id: "shannons-source-coding-theorem", title: "Shannon's source coding theorem" },
            { id: "huffman-coding", title: "Huffman coding" },
            { id: "data-compression", title: "Data compression" },
        ],
    },
    {
        id: "channels-and-applications",
        title: "Channels and Applications",
        lectures: [
            { id: "channel-capacity", title: "Channel capacity" },
            { id: "the-noisy-channel-coding-theorem", title: "The noisy-channel coding theorem" },
            { id: "information-theory-in-machine-learning-losses", title: "Information theory in machine-learning losses" },
        ],
    },
]

export const informationTheoryHub: UnitHub = {
    overview: {
        motivation:
            "Information theory answers a question that sounds philosophical and turns out to be arithmetic: how much does an observation actually tell you? Shannon's insight was that this can be measured in bits, without knowing what the observation means. That indifference to meaning is what makes the same quantity work on a spike train, a genome, and a diagnostic test.",
        objectives: [
            "Define entropy as the average surprise of a distribution, and read it as a measure of uncertainty rather than of disorder.",
            "Compute mutual information, and use it to detect dependence that a correlation coefficient would miss.",
            "Interpret KL divergence as the cost of modelling one distribution with another, and recognise it inside cross-entropy loss.",
            "State the source coding theorem and explain why entropy is a hard floor on compression.",
            "Apply these quantities to biomedical data, and recognise where finite samples make the estimates unreliable.",
        ],
        prerequisites: [
            {
                label: "Probability Theory",
                href: "/math-class/core-foundations/probability-theory",
                description:
                    "Distributions, expectation, and conditional probability — every quantity in this unit is an expectation over a distribution.",
            },
        ],
    },

    rationale: {
        summary:
            "Information theory was invented to answer an engineering question about telephone lines, and turned out to describe any system where uncertainty is reduced by observation — which includes most of biology.",
        questions: [
            {
                question: "Why was this mathematics developed?",
                answer: "Shannon was asking how much signal could be pushed through a noisy channel. He needed a measure of information that did not depend on what the messages meant, only on how unpredictable they were. Entropy was the answer, and it came with hard limits on compression and transmission that no clever engineering can beat.",
            },
            {
                question: "What scientific problem does it solve?",
                answer: "It quantifies dependence without assuming a functional form. Correlation asks whether two variables move together linearly; mutual information asks whether knowing one reduces your uncertainty about the other at all. For biological relationships that are threshold-like, saturating, or non-monotonic, that is the difference between detecting a relationship and missing it.",
            },
            {
                question: "Why are correlation-based methods insufficient?",
                answer: "A variable can determine another completely while having zero correlation with it — a symmetric U-shaped dependence is the standard example. Gene regulation, dose response, and neural tuning curves are all routinely non-monotonic, so a linear measure will report independence where a strong relationship exists.",
            },
            {
                question: "Why does it matter in biomedical science?",
                answer: "Neural coding, gene regulation, and molecular signalling are all systems that transmit information through noise. Information theory gives a common currency — bits — for asking how much any of them actually carries, and for comparing across systems that share nothing else.",
            },
        ],
    },

    connections: {
        summary:
            "These quantities are short to write and subtle to estimate, which is why implementing them from scratch is worth the effort.",
        methods: [
            {
                name: "Entropy estimation",
                description:
                    "The definition is a one-line sum, but estimating it from a finite sample is biased downward — you systematically see fewer outcomes than exist. Knowing the size of that bias is the difference between a usable estimate and a confident wrong number.",
                lab: {
                    label: "Entropy from scratch",
                    href: "/coding-labs/information-theory/entropy",
                },
            },
            {
                name: "Mutual information for feature selection",
                description:
                    "Ranking features by how much they tell you about the outcome, with no assumption of linearity. The cost is that it needs more data than a correlation does, and binning choices change the answer.",
                lab: {
                    label: "Information Theory labs",
                    href: "/coding-labs/information-theory",
                },
            },
            {
                name: "Cross-entropy as a loss function",
                description:
                    "The loss that trains most classifiers is the KL divergence between the predicted and true label distributions, up to a constant. Deriving it here explains why it is the natural objective rather than an arbitrary choice.",
                lab: {
                    label: "Machine Learning labs",
                    href: "/coding-labs/machine-learning",
                },
            },
            {
                name: "Compression and sequence coding",
                description:
                    "Huffman and arithmetic coding approach the entropy bound, which is why compressibility is used as a proxy for structure in genomic sequences.",
                lab: {
                    label: "Bioinformatics labs",
                    href: "/coding-labs/bioinformatics",
                },
            },
        ],
    },

    biomedical: {
        summary:
            "Bits turn out to be a useful unit in systems that were never designed to transmit anything.",
        applications: [
            {
                area: "Neural coding",
                description:
                    "How much does a spike train tell you about the stimulus that produced it? Mutual information between stimulus and response gives an answer in bits per second, and makes different neurons and different sensory modalities directly comparable.",
            },
            {
                area: "Gene regulatory networks",
                description:
                    "Inferring which genes regulate which from expression data, using mutual information to catch regulatory relationships that saturate or reverse — shapes a correlation would score near zero.",
            },
            {
                area: "Sequence analysis",
                description:
                    "Sequence logos are entropy plots: the height of each position is the reduction in uncertainty relative to background, which is why conserved binding sites stand out visually.",
            },
            {
                area: "Diagnostic test evaluation",
                description:
                    "How much does a test result actually reduce uncertainty about disease status? Framed this way, a test with impressive sensitivity can be shown to carry very little information when the condition is rare.",
            },
        ],
    },

    summary: {
        keyIdeas: [
            "Entropy is the expected surprise of a distribution — maximal when every outcome is equally likely, zero when one outcome is certain.",
            "Mutual information measures how much one variable reduces uncertainty about another, with no assumption that the relationship is linear or even monotonic.",
            "KL divergence is the penalty for using the wrong distribution, and it is not symmetric — which direction you compute matters.",
            "Entropy is a hard floor on lossless compression: no coder beats it, and good coders approach it.",
            "All of these are properties of distributions, so every one of them has to be estimated from finite data, and every estimate is biased.",
        ],
        misconceptions: [
            {
                claim: "High entropy means the data is disordered or low quality.",
                correction:
                    "Entropy measures unpredictability relative to a distribution, not quality. A maximally informative channel and pure noise both have high entropy; what distinguishes them is mutual information with something else.",
            },
            {
                claim: "Zero mutual information means the variables are unrelated.",
                correction:
                    "It means the estimate found no dependence. With limited samples and coarse binning, real dependence routinely estimates to near zero — absence of evidence, and with this estimator the evidence is expensive.",
            },
            {
                claim: "KL divergence is a distance between distributions.",
                correction:
                    "It is not symmetric and does not satisfy the triangle inequality, so it is not a metric. Swapping the arguments can change the answer dramatically, which matters when it appears in a training objective.",
            },
        ],
    },

    nextPaths: {
        codingLabs: [
            {
                label: "Entropy from scratch",
                href: "/coding-labs/information-theory/entropy",
                description:
                    "Implement entropy, watch the finite-sample bias appear, and correct for it.",
            },
            {
                label: "Information Theory labs",
                href: "/coding-labs/information-theory",
                description:
                    "Mutual information, KL divergence, and source coding.",
            },
        ],
        relatedUnits: [
            {
                label: "Probability Theory",
                href: "/math-class/core-foundations/probability-theory",
                description:
                    "The distributions every quantity in this unit is an expectation over.",
            },
            {
                label: "Statistics",
                href: "/math-class/core-foundations/statistics",
                description:
                    "Estimation and bias — the reason these quantities are harder to measure than to define.",
            },
            {
                label: "Bayesian Inference",
                href: "/math-class/advanced-modeling/bayesian-inference",
                description:
                    "KL divergence again, this time as the gap a variational method minimises.",
            },
        ],
    },
}
