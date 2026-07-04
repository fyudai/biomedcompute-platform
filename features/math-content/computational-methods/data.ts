import type { MathUnit } from "../types"

import { informationTheoryData } from "./information-theory/data"
import { fourierAnalysisData } from "./fourier-analysis/data"
import { differentialEquationsData } from "./differential-equations/data"
import { dynamicalSystemsData } from "./dynamical-systems/data"
import { stochasticProcessesData } from "./stochastic-processes/data"
import { graphTheoryData } from "./graph-theory/data"

const CATEGORY = "computational-mathematics"

const units = [
    {
        id: "information-theory",
        title: "Information Theory",
        objective: "Learn how to quantify information and uncertainty.",
        chapters: informationTheoryData,
    },
    {
        id: "fourier-analysis",
        title: "Fourier Analysis",
        objective: "Decompose signals into frequencies to analyze biomedical time series.",
        chapters: fourierAnalysisData,
    },
    {
        id: "differential-equations",
        title: "Differential Equations",
        objective: "Model how biological quantities change continuously over time and space.",
        chapters: differentialEquationsData,
    },
    {
        id: "dynamical-systems",
        title: "Dynamical Systems",
        objective: "Understand the long-term behavior of nonlinear biological systems.",
        chapters: dynamicalSystemsData,
    },
    {
        id: "stochastic-processes",
        title: "Stochastic Processes",
        objective: "Model randomness that evolves over time, from spike trains to molecular diffusion.",
        chapters: stochasticProcessesData,
    },
    {
        id: "graph-theory",
        title: "Graph Theory",
        objective: "Represent and analyze biological networks and their structure.",
        chapters: graphTheoryData,
    },
]

export const computationalMethodsData: MathUnit[] = units.map((unit, index) => ({
    ...unit,
    unit: index + 1,
    href: `/math-class/${CATEGORY}/${unit.id}`,
}))
