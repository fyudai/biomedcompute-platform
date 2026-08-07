import type { ChapterDefinition } from "../../types"

export const fourierAnalysisData: ChapterDefinition[] = [
    {
        id: "fourier-series",
        title: "Fourier Series",
        lectures: [
            { id: "periodic-signals", title: "Periodic signals" },
            { id: "the-fourier-series", title: "The Fourier series" },
            { id: "convergence", title: "Convergence" },
        ],
    },
    {
        id: "fourier-transform",
        title: "The Fourier Transform",
        lectures: [
            { id: "the-continuous-fourier-transform", title: "The continuous Fourier transform" },
            { id: "properties-and-symmetries", title: "Properties and symmetries" },
            { id: "the-convolution-theorem", title: "The convolution theorem" },
        ],
    },
    {
        id: "dft-and-fft",
        title: "The DFT and the FFT",
        lectures: [
            { id: "the-discrete-fourier-transform", title: "The discrete Fourier transform" },
            { id: "the-fast-fourier-transform", title: "The fast Fourier transform" },
            { id: "spectral-leakage-and-windowing", title: "Spectral leakage and windowing" },
        ],
    },
    {
        id: "signal-applications",
        title: "Signal Applications",
        lectures: [
            { id: "frequency-domain-filtering", title: "Frequency-domain filtering" },
            { id: "spectrograms", title: "Spectrograms" },
            { id: "application-eeg-and-ecg-spectral-analysis", title: "Application: EEG and ECG spectral analysis" },
        ],
    },
]
