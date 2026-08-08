/**
 * Reproducible randomness for the experiment widgets.
 *
 * Every widget has a "Draw new sample" control, and its whole pedagogical point
 * is that redrawing at *fixed parameters* moves the answer — estimator variance
 * in the entropy lab, loading instability in the PCA one. That only teaches
 * anything if a learner can say which draw they are looking at, so the seed is
 * explicit and the sequence is a pure function of it: a widget state can be
 * quoted, reproduced, and checked against the Python listing by hand.
 *
 * `Math.random()` cannot do that. It is also the reason this is not a one-line
 * wrapper around it.
 *
 * The generator is mulberry32 — 32 bits of state, four operations per draw.
 * Chosen because the alternatives are worse in both directions: a linear
 * congruential generator has visible lattice structure in low dimensions (a
 * scatter plot of consecutive draws would show it, and this code exists to
 * draw scatter plots), and anything cryptographic is orders of magnitude
 * slower for randomness nobody is attacking.
 */

export interface Rng {
    /** A uniform draw in [0, 1). */
    (): number;
    /** A normal deviate. */
    gaussian(mean?: number, sd?: number): number;
    /** An integer in [0, max). */
    int(max: number): number;
    /** An index drawn in proportion to `weights`. */
    categorical(weights: number[]): number;
}

export function seededRng(seed: number): Rng {
    // `>>> 0` because the arithmetic below is defined on unsigned 32-bit words,
    // and a negative or fractional seed would otherwise poison the state.
    let state = seed >>> 0;

    const next = () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    // Marsaglia's polar method produces normals in pairs; holding the second
    // one back halves the work rather than throwing it away.
    let spare: number | null = null;

    const rng = next as Rng;

    rng.gaussian = (mean = 0, sd = 1) => {
        if (spare !== null) {
            const value = spare;
            spare = null;
            return mean + sd * value;
        }

        // Rejection-sample the unit disc. Polar rather than Box–Muller because
        // Box–Muller needs `log(u)` on a `u` that this generator can return as
        // exactly zero — here `s` is strictly positive by construction, so
        // there is no infinity to guard against.
        let x: number;
        let y: number;
        let s: number;
        do {
            x = next() * 2 - 1;
            y = next() * 2 - 1;
            s = x * x + y * y;
        } while (s === 0 || s >= 1);

        const scale = Math.sqrt((-2 * Math.log(s)) / s);
        spare = y * scale;
        return mean + sd * x * scale;
    };

    rng.int = (max) => Math.floor(next() * max);

    rng.categorical = (weights) => {
        let total = 0;
        for (const weight of weights) {
            // A negative weight is an authoring mistake that would otherwise
            // show up as a silently skewed sample rather than as an error.
            if (!(weight >= 0)) {
                throw new Error(`categorical() needs non-negative weights, got ${weight}`);
            }
            total += weight;
        }
        if (total <= 0) {
            throw new Error("categorical() needs at least one positive weight");
        }

        let target = next() * total;
        for (let i = 0; i < weights.length; i += 1) {
            target -= weights[i];
            if (target < 0) return i;
        }
        // Only reachable through floating-point accumulation landing exactly on
        // the total; the last outcome is the right answer there.
        return weights.length - 1;
    };

    return rng;
}
