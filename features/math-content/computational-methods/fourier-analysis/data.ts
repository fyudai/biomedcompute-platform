import type { MathChapter } from "../../types"

export const fourierAnalysisData: MathChapter[] = [
    {
        id: "fourier-series",
        title: "Fourier Series",
        lectures: [
            { id: "l1", title: "Periodic signals" },
            { id: "l2", title: "The Fourier series" },
            { id: "l3", title: "Convergence" },
        ],
    },
    {
        id: "fourier-transform",
        title: "The Fourier Transform",
        lectures: [
            { id: "l1", title: "The continuous Fourier transform" },
            { id: "l2", title: "Properties and symmetries" },
            { id: "l3", title: "The convolution theorem" },
        ],
    },
    {
        id: "dft-and-fft",
        title: "The DFT and the FFT",
        lectures: [
            { id: "l1", title: "The discrete Fourier transform" },
            { id: "l2", title: "The fast Fourier transform" },
            { id: "l3", title: "Spectral leakage and windowing" },
        ],
    },
    {
        id: "signal-applications",
        title: "Signal Applications",
        lectures: [
            { id: "l1", title: "Frequency-domain filtering" },
            { id: "l2", title: "Spectrograms" },
            { id: "l3", title: "Application: EEG and ECG spectral analysis" },
        ],
    },
]
