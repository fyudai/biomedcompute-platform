import type { MathChapter } from "../../types"

export const informationTheoryData: MathChapter[] = [
    {
        id: "entropy-and-information",
        title: "Entropy and Information",
        lectures: [
            { id: "l1", title: "Self-information" },
            { id: "l2", title: "Shannon entropy" },
            { id: "l3", title: "Joint and conditional entropy" },
            { id: "l4", title: "Cross-entropy" },
        ],
    },
    {
        id: "divergence-and-mutual-information",
        title: "Divergence and Mutual Information",
        lectures: [
            { id: "l1", title: "Kullback–Leibler divergence" },
            { id: "l2", title: "Mutual information" },
            { id: "l3", title: "Information gain" },
            { id: "l4", title: "Application: feature selection" },
        ],
    },
    {
        id: "source-coding",
        title: "Source Coding",
        lectures: [
            { id: "l1", title: "Shannon's source coding theorem" },
            { id: "l2", title: "Huffman coding" },
            { id: "l3", title: "Data compression" },
        ],
    },
    {
        id: "channels-and-applications",
        title: "Channels and Applications",
        lectures: [
            { id: "l1", title: "Channel capacity" },
            { id: "l2", title: "The noisy-channel coding theorem" },
            { id: "l3", title: "Information theory in machine-learning losses" },
        ],
    },
]
