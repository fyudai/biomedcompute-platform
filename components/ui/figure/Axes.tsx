import { PLOT } from "./Figure";
import {
    formatTick,
    niceTicks,
    tickPrecision,
    type Scale,
} from "@/lib/figure/scale";

/**
 * Gridlines, ticks, and axis labels — the recessive layer.
 *
 * Everything here is deliberately quieter than the data: the grid is
 * `--hairline`, tick numerals are `--faint`, axis names are `--muted`. None of
 * it ever takes a series colour, because a reader should be able to tell at a
 * glance which marks are the measurement and which are the ruler.
 */
/** Where a continuous axis puts its ticks, and what they read. */
function linearTicks(x: Scale) {
    const values = niceTicks(x.domain);
    const step = tickPrecision(values);
    return values.map((value) => ({ at: x(value), label: formatTick(value, step) }));
}

export default function Axes({
    x,
    y,
    xLabel,
    yLabel,
    xTicks,
}: {
    /** Omitted for a categorical x, which has no distance to scale. */
    x?: Scale;
    y: Scale;
    xLabel: string;
    yLabel: string;
    /**
     * Explicit x ticks, already positioned in plot pixels.
     *
     * A bar chart's axis is a list of names, not a number line, so it brings
     * its own ticks rather than having them derived. It also brings only the
     * ones that fit — thinning is the caller's job because only the caller
     * knows how wide a band is.
     */
    xTicks?: { at: number; label: string }[];
}) {
    const xMarks = xTicks ?? (x ? linearTicks(x) : []);
    const yTicks = niceTicks(y.domain);
    const yStep = tickPrecision(yTicks);

    return (
        <g>
            {/* Horizontal gridlines, one per y tick. */}
            {yTicks.map((tick) => (
                <line
                    key={`gy-${tick}`}
                    x1={0}
                    x2={PLOT.width}
                    y1={y(tick)}
                    y2={y(tick)}
                    stroke="var(--hairline)"
                    strokeWidth={1}
                />
            ))}

            {/* Axis lines. */}
            <line
                x1={0}
                x2={PLOT.width}
                y1={PLOT.height}
                y2={PLOT.height}
                stroke="var(--hairline)"
                strokeWidth={1}
            />
            <line
                x1={0}
                x2={0}
                y1={0}
                y2={PLOT.height}
                stroke="var(--hairline)"
                strokeWidth={1}
            />

            {/* Tick labels. */}
            {xMarks.map((tick) => (
                <text
                    key={`tx-${tick.at}-${tick.label}`}
                    x={tick.at}
                    y={PLOT.height + 18}
                    textAnchor="middle"
                    fill="var(--faint)"
                    fontSize={11}
                >
                    {tick.label}
                </text>
            ))}
            {yTicks.map((tick) => (
                <text
                    key={`ty-${tick}`}
                    x={-10}
                    y={y(tick)}
                    textAnchor="end"
                    dominantBaseline="middle"
                    fill="var(--faint)"
                    fontSize={11}
                >
                    {formatTick(tick, yStep)}
                </text>
            ))}

            {/* Axis names. */}
            <text
                x={PLOT.width / 2}
                y={PLOT.height + 40}
                textAnchor="middle"
                fill="var(--muted)"
                fontSize={12}
            >
                {xLabel}
            </text>
            <text
                transform={`translate(-42, ${PLOT.height / 2}) rotate(-90)`}
                textAnchor="middle"
                fill="var(--muted)"
                fontSize={12}
            >
                {yLabel}
            </text>
        </g>
    );
}
