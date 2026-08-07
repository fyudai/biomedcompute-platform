import type { MathUnit } from "../types"
import { withLectureRoutes } from "../lectures"

import { linearAlgebraData, linearAlgebraHub } from "./linear-algebra/data"
import { probabilityTheoryData } from "./probability-theory/data"
import { statisticsData } from "./statistics/data"
import { calculusData } from "./calculus/data"
import { optimizationData } from "./optimization/data"
import { numericalMethodData } from "./numerical-methods/data"

const CATEGORY = "core-foundations"

const units = [
    {
        id: "linear-algebra",
        title: "Linear Algebra",
        objective: "Represent biomedical data as vectors and matrices, and understand the transformations that power dimensionality reduction and modeling.",
        chapters: linearAlgebraData,
        // The 6 authored hub sections; see the unit's own data file.
        ...linearAlgebraHub,
        resources: {
            reading: [
                { label: "MIT 18.06 Linear Algebra (OCW)", href: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/" },
                { label: "3Blue1Brown — Essence of Linear Algebra", href: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" },
            ],
            notes: [
                { label: "Immersive Linear Algebra (interactive book)", href: "http://immersivemath.com/ila/index.html" },
            ],
        },
    },
    {
        id: "probability-theory",
        title: "Probability Theory",
        objective: "Quantify uncertainty in biological measurements and reason about random events.",
        chapters: probabilityTheoryData,
    },
    {
        id: "statistics",
        title: "Statistics",
        objective: "Draw reliable conclusions from noisy experimental and clinical data.",
        chapters: statisticsData,
    },
    {
        id: "calculus",
        title: "Calculus",
        objective: "Understand rates of change and accumulation that underlie continuous models and learning algorithms.",
        chapters: calculusData,
    },
    {
        id: "optimization",
        title: "Optimization",
        objective: "Find the best parameters for models by minimizing objective functions.",
        chapters: optimizationData,
    },
    {
        id: "numerical-methods",
        title: "Numerical Methods",
        objective: "Compute reliably with finite-precision arithmetic and approximate solutions to hard problems.",
        chapters: numericalMethodData,
    },
]

// Derive `unit` numbering and `href` from ids so routes and links never drift,
// and hand each unit's href down so its lectures extend it rather than rebuild
// the path shape a second time.
export const coreFoundationData: MathUnit[] = units.map((unit, index) => {
    const href = `/math-class/${CATEGORY}/${unit.id}`

    return {
        ...unit,
        unit: index + 1,
        href,
        chapters: withLectureRoutes(href, unit.chapters),
    }
})
