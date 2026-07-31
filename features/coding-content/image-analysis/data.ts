import type { CodingLab, LabDefinition } from "../types";

const DOMAIN = "image-analysis";

const labs: LabDefinition[] = [
    {
        id: "convolution-and-filtering",
        title: "Convolution and Image Filtering",
        status: "planned",
        level: "Introductory",
        language: "Python",
        summary:
            "Implement 2-D convolution by hand, then denoise microscopy images with Gaussian and median kernels.",
    },
    {
        id: "edge-detection",
        title: "Edge Detection",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Build the Sobel and Canny pipelines step by step, and find cell boundaries in a noisy field.",
    },
    {
        id: "segmentation",
        title: "Thresholding and Segmentation",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "From Otsu's method to watershed — separate touching nuclei and quantify how each approach fails.",
    },
    {
        id: "morphology",
        title: "Morphological Operations",
        status: "planned",
        level: "Intermediate",
        language: "Python",
        summary:
            "Erosion, dilation, opening, and closing as set operations, used to clean up binary segmentation masks.",
    },
];

export const imageAnalysisLabs: CodingLab[] = labs.map((lab, index) => ({
    ...lab,
    lab: index + 1,
    href: `/coding-labs/${DOMAIN}/${lab.id}`,
}));
