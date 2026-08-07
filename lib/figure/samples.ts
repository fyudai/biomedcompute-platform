import type { FigurePoint } from "@/features/math-content/types";

/**
 * Evaluate a function across an interval, producing the literal points a
 * `FigureSpec` holds.
 *
 * This is what lets a curve be authored without an expression parser, a
 * `eval`, or a registry of named generators. The content model is TypeScript —
 * decided for the Coding Lab and inherited here — so an author writes the
 * function directly and the compiler checks it:
 *
 *     samples((p) => -Math.log2(p), { from: 0.01, to: 1, n: 120 })
 *
 * It runs once, at module load, so the points are in the prerendered page and
 * nothing is computed in a browser.
 *
 * A non-finite result throws rather than being dropped. Every one of them is
 * an authoring mistake — a singularity inside the interval, a log of zero —
 * and silently omitting the point would leave a gap in the curve that looks
 * like data. Same reasoning as `throwOnError` in `Formula`: loud and early.
 */
export function samples(
    fn: (x: number) => number,
    { from, to, n = 100 }: { from: number; to: number; n?: number },
): FigurePoint[] {
    if (!(n >= 2)) {
        throw new Error(`samples() needs at least 2 points, got n=${n}`);
    }
    if (!Number.isFinite(from) || !Number.isFinite(to)) {
        throw new Error(`samples() needs a finite interval, got [${from}, ${to}]`);
    }

    const points: FigurePoint[] = [];
    const step = (to - from) / (n - 1);

    for (let i = 0; i < n; i += 1) {
        // Index arithmetic rather than accumulation, so the last point lands
        // exactly on `to` instead of near it.
        const x = i === n - 1 ? to : from + i * step;
        const y = fn(x);

        if (!Number.isFinite(y)) {
            throw new Error(
                `samples() produced a non-finite value at x=${x}: ${y}. ` +
                    `Narrow the interval past the singularity.`,
            );
        }
        points.push({ x, y });
    }

    return points;
}
