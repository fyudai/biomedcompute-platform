/**
 * The coordinate arithmetic every figure kind needs and nothing else provides:
 * mapping a data value onto a position in the SVG's viewBox, and choosing tick
 * values a human would have chosen.
 *
 * Deliberately about 40 lines rather than a charting dependency. Figures here
 * are static, server-rendered, and never more than three series — the parts of
 * a plotting library that earn their weight (interaction, layout solving,
 * dozens of scale types) are all parts we do not use.
 */

export interface Scale {
    (value: number): number;
    domain: readonly [number, number];
    range: readonly [number, number];
}

/**
 * A linear map from data space to pixel space.
 *
 * A zero-width domain would divide by zero, so it is widened by one unit
 * around its value — which is what a single-valued series should look like
 * anyway: a flat line through the middle rather than a crash.
 */
export function linearScale(
    domain: readonly [number, number],
    range: readonly [number, number],
): Scale {
    let [d0, d1] = domain;
    if (d0 === d1) {
        d0 -= 0.5;
        d1 += 0.5;
    }
    const [r0, r1] = range;

    const scale = ((value: number) =>
        r0 + ((value - d0) / (d1 - d0)) * (r1 - r0)) as Scale;

    scale.domain = [d0, d1];
    scale.range = range;
    return scale;
}

/**
 * Positions for a categorical axis: N bands across a range, evenly spaced.
 *
 * `linearScale` cannot do this. A bar or a heatmap cell occupies an *interval*
 * rather than sitting at a point, so what a caller needs back is a left edge
 * and a width, not a coordinate — and the width has to come out of the same
 * arithmetic as the position or the last band overshoots the axis.
 *
 * `padding` is the fraction of each step left as space, which is what puts the
 * surface gap between neighbouring bars. It is a fraction rather than a pixel
 * count so that it survives the axis being 8 categories wide or 64.
 */
export interface Band {
    /** The left edge of band `i`. */
    (index: number): number;
    /** The drawn width of one band, padding already removed. */
    width: number;
    /** The distance from one band's left edge to the next. */
    step: number;
    /** The centre of band `i`, for a tick or a label. */
    center(index: number): number;
}

export function bandScale(
    count: number,
    [start, end]: readonly [number, number],
    { padding = 0.2 }: { padding?: number } = {},
): Band {
    // A zero count would divide by zero; one band filling the range is the
    // sensible reading of "no categories" and keeps the axis drawable.
    const step = (end - start) / Math.max(1, count);
    const width = step * (1 - padding);

    const band = ((index: number) =>
        start + index * step + (step - width) / 2) as Band;

    band.width = width;
    band.step = step;
    band.center = (index) => band(index) + width / 2;
    return band;
}

/** The smallest and largest of `values`, or a unit interval if there are none. */
export function extent(values: number[]): [number, number] {
    if (values.length === 0) return [0, 1];
    return [Math.min(...values), Math.max(...values)];
}

/**
 * Round a domain outward to values a reader would pick, so axes end on 5 or
 * 100 rather than on 4.87.
 */
export function niceDomain(
    [min, max]: readonly [number, number],
    count = 5,
): [number, number] {
    const step = tickStep(min, max, count);
    return [Math.floor(min / step) * step, Math.ceil(max / step) * step];
}

/** Tick values across `domain`, at a step of 1, 2, or 5 times a power of ten. */
export function niceTicks(
    [min, max]: readonly [number, number],
    count = 5,
): number[] {
    const step = tickStep(min, max, count);
    const ticks: number[] = [];

    // Accumulate by index rather than by repeated addition: adding 0.1 to
    // itself ten times does not reach 1, and the tick labels would show it.
    const first = Math.ceil(min / step);
    const last = Math.floor(max / step);
    for (let i = first; i <= last; i += 1) ticks.push(i * step);

    return ticks;
}

function tickStep(min: number, max: number, count: number): number {
    const rough = (max - min) / Math.max(1, count);
    const magnitude = 10 ** Math.floor(Math.log10(rough));
    const normalized = rough / magnitude;

    // 1 / 2 / 5 / 10 — the steps that produce labels people read fluently.
    const factor = normalized >= 7 ? 10 : normalized >= 3 ? 5 : normalized >= 1.5 ? 2 : 1;
    return factor * magnitude;
}

/**
 * A tick's label. Trailing zeros from floating-point arithmetic are the thing
 * being avoided: a step of 0.1 produces 0.30000000000000004.
 */
export function formatTick(value: number, step: number): string {
    const decimals = Math.max(0, -Math.floor(Math.log10(step)));
    return value.toFixed(Math.min(decimals, 6));
}

/** The gap between consecutive ticks, for `formatTick`. */
export function tickPrecision(ticks: number[]): number {
    if (ticks.length < 2) return 1;
    return Math.abs(ticks[1] - ticks[0]);
}
