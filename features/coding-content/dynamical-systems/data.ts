import type { CodingLab, LabDefinition } from "../types";

const DOMAIN = "dynamical-systems";

const labs: LabDefinition[] = [
    {
        id: "numerical-integration",
        title: "Numerical Integration of ODEs",
        status: "planned",
        level: "Introductory",
        language: "Python",
        summary:
            "Write Euler and Runge–Kutta integrators from scratch and measure how error accumulates with step size.",
    },
    {
        id: "hodgkin-huxley",
        title: "Simulating the Hodgkin–Huxley Neuron",
        status: "planned",
        level: "Advanced",
        language: "Python",
        summary:
            "Turn four coupled differential equations into a spiking neuron, and find the current threshold for firing.",
    },
    {
        id: "stability-and-bifurcation",
        title: "Stability and Bifurcation Analysis",
        status: "planned",
        level: "Advanced",
        language: "Python",
        summary:
            "Locate fixed points, linearize around them, and trace how behavior changes as a parameter is swept.",
    },
    {
        id: "chaos-and-lyapunov",
        title: "Chaos and Lyapunov Exponents",
        status: "planned",
        level: "Advanced",
        language: "Python",
        summary:
            "Quantify sensitivity to initial conditions, and see what it implies for predicting biological systems.",
    },
];

export const dynamicalSystemsLabs: CodingLab[] = labs.map((lab, index) => ({
    ...lab,
    lab: index + 1,
    href: `/coding-labs/${DOMAIN}/${lab.id}`,
}));
