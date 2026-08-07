import type { MathUnit } from "../types"
import { withLectureRoutes } from "../lectures"

import { bayesianInferenceData } from "./bayesian-inference/data"
import { variationalMethodsData } from "./variational-methods/data"
import { informationGeometoryData } from "./information-geometory/data"
import { manifoldLearningData } from "./manifold-learning/data"
import { controlTheoryData } from "./control-theory/data"

const CATEGORY = "advanced-modeling"

const units = [
    {
        id: "bayesian-inference",
        title: "Bayesian Inference",
        objective: "Reason about model parameters with full probabilistic uncertainty.",
        chapters: bayesianInferenceData,
    },
    {
        id: "variational-methods",
        title: "Variational Methods",
        objective: "Turn intractable inference problems into tractable optimization.",
        chapters: variationalMethodsData,
    },
    {
        id: "information-geometry",
        title: "Information Geometry",
        objective: "Treat families of probability distributions as geometric spaces.",
        chapters: informationGeometoryData,
    },
    {
        id: "manifold-learning",
        title: "Manifold Learning",
        objective: "Uncover the low-dimensional structure hidden in high-dimensional biomedical data.",
        chapters: manifoldLearningData,
    },
    {
        id: "control-theory",
        title: "Control Theory",
        objective: "Steer dynamic biological systems toward desired states with feedback.",
        chapters: controlTheoryData,
    },
]

export const advancedModelingData: MathUnit[] = units.map((unit, index) => {
    const href = `/math-class/${CATEGORY}/${unit.id}`

    return {
        ...unit,
        unit: index + 1,
        href,
        chapters: withLectureRoutes(href, unit.chapters),
    }
})
