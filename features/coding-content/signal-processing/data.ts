import type { CodingLab, LabDefinition } from "../types";

const DOMAIN = "signal-processing";

const labs: LabDefinition[] = [
    {
        id: "discrete-fourier-transform",
        title: "The Discrete Fourier Transform",
        status: "planned",
        level: "Introductory",
        language: "Python",
        summary:
            "Implement the DFT directly from its definition, then the radix-2 FFT, and see where the O(N log N) saving comes from.",
    },
    {
        id: "digital-filtering",
        title: "Digital Filters From Scratch",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Build FIR and IIR filters by convolution and recursion, and remove line noise from a raw EEG trace.",
    },
    {
        id: "spectral-analysis",
        title: "Power Spectral Density",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Estimate spectra with the periodogram and Welch's method, and confront the variance–resolution trade-off.",
    },
    {
        id: "time-frequency",
        title: "Time–Frequency Analysis",
        status: "planned",
        level: "Advanced",
        language: "Python",
        summary:
            "Track spectra that change over time with the short-time Fourier transform and the continuous wavelet transform.",
    },
];

export const signalProcessingLabs: CodingLab[] = labs.map((lab, index) => ({
    ...lab,
    lab: index + 1,
    href: `/coding-labs/${DOMAIN}/${lab.id}`,
}));
