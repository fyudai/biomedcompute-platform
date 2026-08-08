/**
 * What a lab's Explore stage computes, and how the widget reaches it.
 *
 * Roadmap §7 settled that this runs in TypeScript rather than re-running the
 * learner's Python: section 5 asks *how the method works* and answers it with
 * one readable implementation; section 7 asks *how it behaves* and needs a
 * hundred parameterizations, which pure Python cannot deliver at the ranges the
 * specs declare (4.5 s at d=100, ~40 s at d=200). The two are separate
 * implementations on purpose, and the shared numerics live in `lib/experiment/`
 * so a lab only authors what is specific to it.
 *
 * **The module is imported by the widget, never passed to it.** A lab page is a
 * Server Component and functions do not cross that boundary, so a `run` on the
 * content object would be unserializable. The registry below is the way across:
 * the client looks its lab up by key and dynamically imports the module, which
 * also keeps every lab's compute out of every other lab's bundle.
 */
import type { FigureSpec } from "@/features/math-content/types";

/** Control id → its current value, straight off the widget's state. */
export type ExperimentParams = Record<string, number | string | boolean>;

export interface ExperimentResult {
    /**
     * Rendered with the same `FigureView` a lecture uses. The reason `bar` and
     * `heatmap` went into the shared union rather than a widget-only one: an
     * Explore figure and a lecture figure should be the same object.
     */
    figures: FigureSpec[];
    /** The numbers under the plots — small, scannable, and always present. */
    readouts: { label: string; value: string }[];
}

export interface ExperimentModule {
    /**
     * Compute everything the widget shows, from scratch.
     *
     * `seed` is separate from `params` because redrawing at *fixed* parameters
     * is the point of the "Draw new sample" control — estimator variance in the
     * entropy lab, loading instability in the PCA one. A lab that generates
     * data threads this into `seededRng`; one that does not may ignore it.
     *
     * Synchronous and pure: same params and seed, same result. The widget
     * relies on that to decide whether it needs to recompute at all.
     */
    run(params: ExperimentParams, seed: number): ExperimentResult;
}

/**
 * Lab key → its experiment module.
 *
 * Keyed by `<domain>/<lab>`, which is what the route already carries, so the
 * widget needs one string from the server and no other plumbing. A literal
 * `import()` per entry rather than a computed specifier, because the bundler
 * has to see them to split them.
 */
// `Partial` because the key comes from a route param: a lookup can miss, and
// the type should say so rather than letting the widget call `undefined()`.
export const EXPERIMENTS: Partial<
    Record<string, () => Promise<ExperimentModule>>
> = {
    "information-theory/entropy": () =>
        import("./information-theory/entropy/experiment"),
    "machine-learning/principal-component-analysis": () =>
        import("./machine-learning/principal-component-analysis/experiment"),
};

/** The starting parameter set a spec's controls describe. */
export function initialParams(
    controls: { id: string; kind: string; initial?: number | string | boolean }[],
): ExperimentParams {
    const params: ExperimentParams = {};
    for (const control of controls) {
        // A generator carries no value — it bumps the seed instead.
        if (control.kind === "generator") continue;
        if (control.initial !== undefined) params[control.id] = control.initial;
    }
    return params;
}
