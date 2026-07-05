import type { MathCategory } from "./types"
import type { ApproachStep } from "@/features/pillars/types"

import { coreFoundationData } from "./core-foundations/data"
import { computationalMethodsData } from "./computational-methods/data"
import { advancedModelingData } from "./advanced-modeling/data"

// How the Math Class teaches — mirrors the roadmap philosophy:
// "Understand the mathematics → Develop intuition → Connect to computation."
// Motivation and intuition come before formalism; derivations stay optional.
export const mathApproach: ApproachStep[] = [
    {
        title: "Understand",
        description:
            "Begin with the scientific question that motivated the mathematics, then its core concepts — motivation before equations.",
    },
    {
        title: "Intuit",
        description:
            "Build intuition by seeing each idea geometrically and statistically, grasping what the equations mean rather than memorizing them.",
    },
    {
        title: "Connect",
        description:
            "Bridge every concept to the algorithms it becomes and the biomedical problems it helps solve — from linear algebra to optimization.",
    },
]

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
