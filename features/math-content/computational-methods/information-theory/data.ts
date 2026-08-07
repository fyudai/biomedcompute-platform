import type { ChapterDefinition } from "../../types"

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
