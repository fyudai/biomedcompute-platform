import type { MathCategory } from "./types"

import { coreFoundationData } from "./core-foundations/data"
import { computationalMethodsData } from "./computational-methods/data"
import { advancedModelingData } from "./advanced-modeling/data"

// How the Math Class teaches ("Understand → Intuit → Connect") now lives in
// features/approach/data.ts, alongside the Coding Lab's, because the landing
// page and /about both present them together.

export const mathClassData: MathCategory[] = [
    {
        id: "core-foundations",
        title: "Core Foundations",
        description: "Fundamental mathematics required to understand scientific computing and quantitative modeling.",
        objective: "Build the mathematical bedrock — linear algebra, probability, statistics, calculus, and optimization — that every computational method in biomedical science relies on.",
        href: "/math-class/core-foundations",
        units: coreFoundationData,
    },

    {
        id: "computational-mathematics",
        title: "Computational Mathematics",
        description: "Mathematical frameworks directly used in computational algorithms and signal analysis.",
        objective: "Master the mathematical frameworks — information, frequency, dynamics, and networks — that power the algorithms used to analyze biomedical data.",
        href: "/math-class/computational-mathematics",
        units: computationalMethodsData,
    },

    {
        id: "advanced-modeling",
        title: "Advanced Modeling",
        description: "Modern mathematical frameworks powering cutting-edge biomedical computational research.",
        objective: "Explore the modern mathematical machinery — Bayesian, variational, geometric, and control-theoretic — behind frontier biomedical research.",
        href: "/math-class/advanced-modeling",
        units: advancedModelingData,
    },
]
