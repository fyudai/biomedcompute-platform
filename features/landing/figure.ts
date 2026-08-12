import {
    initialParams,
    type ExperimentParams,
} from "@/features/coding-content/experiment";
import { getLab } from "@/features/coding-content/registry";
import * as entropyExperiment from "@/features/coding-content/information-theory/entropy/experiment";
import * as pcaExperiment from "@/features/coding-content/machine-learning/principal-component-analysis/experiment";
import type { FigureSpec, PlotFigure } from "@/features/math-content/types";

/**
 * The figures in the hero, as a stack.
 *
 * The landing page had no figure on it at all — five screens of type and
 * hairlines for a platform whose entire claim is that computation is something
 * you look at. One curve fixed that; a stack answers the next question, which
 * is what *else* this thing draws.
 *
 * **Three of the four are computed by the labs themselves, at build time.**
 * Both live labs export `run(params, seed)` from their `experiment.ts` — pure,
 * synchronous, returning the same `FigureSpec[]` their Explore widget renders
 * in the browser. So the hero calls them and shows the result. Nothing here is
 * a mock-up of what the platform produces; it is what the platform produces,
 * and if a lab's numerics change the hero changes with them.
 *
 * Two of those three run at the lab's own authored starting parameters. The
 * third is moved deliberately, because at its defaults the figure contradicts
 * its own caption — see the note on it below.
 *
 * That is also why the imports are static rather than the `EXPERIMENTS`
 * registry's dynamic ones. The registry splits each lab's compute out of every
 * other lab's *client* bundle; this module is only ever imported by a Server
 * Component, so the code runs at build time and ships to no one.
 *
 * **The fourth is authored here, and is the one that anchors the section.**
 * Binary entropy is the function the runnable listing directly below computes,
 * so a visitor who presses Run gets 1.0000 bits for the fair coin and can find
 * that exact number labelled on the curve. It leads the stack for that reason.
 *
 * Together they cover all four figure kinds the renderer supports — plot, bar,
 * scatter, heatmap — which is the honest version of "look what this draws".
 */

/** H(p) in bits, for a two-outcome distribution. */
export function binaryEntropy(p: number): number {
    // The limit of p·log p as p → 0 is 0, so both ends are exactly 0 rather
    // than NaN. This is the guard the lab's `entropy()` writes out explicitly.
    if (p <= 0 || p >= 1) return 0;
    return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

const STEPS = 50;

const binaryEntropyFigure: PlotFigure = {
    kind: "plot",
    caption:
        "Shannon entropy of a two-outcome distribution. Uncertainty peaks when the outcomes are equally likely, and vanishes when one of them is certain.",
    description:
        "A curve rising from zero at p = 0 to a maximum of one bit at p = 0.5, then falling symmetrically back to zero at p = 1.",
    xLabel: "P(heads)",
    yLabel: "Entropy (bits)",
    series: [
        {
            label: "H(p)",
            points: Array.from({ length: STEPS + 1 }, (_, index) => {
                const p = index / STEPS;
                return {
                    x: Number(p.toFixed(4)),
                    y: Number(binaryEntropy(p).toFixed(6)),
                    // One labelled point: the maximum, which is the whole claim
                    // of the figure. Labelling more would clutter a hero.
                    label: p === 0.5 ? "1 bit — a fair coin" : undefined,
                };
            }),
        },
    ],
};

/**
 * The seed every experiment figure here is drawn at.
 *
 * Fixed, and it has to be: `Math.random()` at module scope would give the
 * prerendered hero a different sample on every build, which is a diff nobody
 * asked for and a figure nobody can quote. The labs' widgets vary this from
 * their "Draw new sample" control; the hero does not have one.
 */
const SEED = 7;

/**
 * Run a lab's experiment at the parameters its own spec starts from.
 *
 * Returns `null` rather than throwing if the lab, its experiment, or the figure
 * kind asked for is not there. The stack then shows one fewer card — the same
 * degradation `LiveNow` and `TryIt` choose, and for the same reason: a landing
 * page should lose a card, never render a broken one.
 */
function labFigure(
    domain: string,
    lab: string,
    module: { run: typeof entropyExperiment.run },
    kind: FigureSpec["kind"],
    overrides: ExperimentParams = {},
): { spec: FigureSpec; href: string; lab: string } | null {
    const found = getLab(domain, lab);
    const experiment = found?.lab.experiment;
    if (!found || experiment?.status !== "live") return null;

    const spec = module
        .run({ ...initialParams(experiment.controls), ...overrides }, SEED)
        .figures.find((figure) => figure.kind === kind);

    // Lab titles carry a subtitle after an em dash — "Entropy — Quantifying
    // Uncertainty" — which reads badly inside a sentence ending in "lab".
    const name = found.lab.title.split("—")[0].trim();

    return spec ? { spec, href: found.lab.href, lab: name } : null;
}

export interface HeroFigure {
    id: string;
    /** The tab label — short enough to sit in a row of four. */
    label: string;
    spec: FigureSpec;
    /** Where the figure comes from, and where it goes on to mean something. */
    source: string;
    href: string;
}

const ENTROPY = { domain: "information-theory", lab: "entropy" } as const;
const PCA = {
    domain: "machine-learning",
    lab: "principal-component-analysis",
} as const;

const entropyLab = getLab(ENTROPY.domain, ENTROPY.lab);

const computed: (HeroFigure | null)[] = [
    entropyLab
        ? {
              id: "binary-entropy",
              label: "Entropy",
              spec: binaryEntropyFigure,
              source: "Derived in the Entropy lab",
              href: entropyLab.lab.href,
          }
        : null,

    /* The one figure here drawn away from its lab's defaults, and not for
       looks.

       Its caption — authored in the lab — says "the tallest probability is not
       the largest contributor". At the lab's starting parameters (uniform over
       K = 8) every bar is identical, so the figure shows sixteen equal bars and
       demonstrates nothing at all; the claim is not merely unillustrated, it is
       invisible. That is not a quirk of the default either. −p·log₂p increases
       in p until p = 1/e ≈ 0.368, so the tallest bar is the largest contributor
       unless some outcome is more likely than that, and a sweep of the control
       space found only 25 of 280 parameterizations where the caption holds.

       This is one of them: a peaked distribution over 7 outcomes at skew 0.75,
       where p₁ ≈ 0.75 and the second outcome carries more entropy than the
       first. Worth flagging back to the lab — a caption that its own defaults
       contradict is a defect in the lab, not in this page. */
    (() => {
        const found = labFigure(
            ENTROPY.domain,
            ENTROPY.lab,
            entropyExperiment,
            "bar",
            { family: "peaked", outcomes: 7, skew: 0.75 },
        );
        return found
            ? {
                  id: "entropy-distribution",
                  label: "Distribution",
                  spec: found.spec,
                  source: `Computed by the ${found.lab} lab`,
                  href: found.href,
              }
            : null;
    })(),

    (() => {
        const found = labFigure(PCA.domain, PCA.lab, pcaExperiment, "scatter");
        return found
            ? {
                  id: "pca-scores",
                  label: "Components",
                  spec: found.spec,
                  source: `Computed by the ${found.lab} lab`,
                  href: found.href,
              }
            : null;
    })(),

    (() => {
        const found = labFigure(PCA.domain, PCA.lab, pcaExperiment, "heatmap");
        return found
            ? {
                  id: "pca-loadings",
                  label: "Loadings",
                  spec: found.spec,
                  source: `Computed by the ${found.lab} lab`,
                  href: found.href,
              }
            : null;
    })(),
];

export const heroFigures: HeroFigure[] = computed.filter(
    (figure): figure is HeroFigure => figure !== null,
);
