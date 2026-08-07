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
export default function Axes({
    x,
    y,
    xLabel,
    yLabel,
}: {
    x: Scale;
    y: Scale;
    xLabel: string;
    yLabel: string;
}) {
    const xTicks = niceTicks(x.domain);
    const yTicks = niceTicks(y.domain);
    const xStep = tickPrecision(xTicks);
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
            {xTicks.map((tick) => (
                <text
                    key={`tx-${tick}`}
                    x={x(tick)}
                    y={PLOT.height + 18}
                    textAnchor="middle"
                    fill="var(--faint)"
                    fontSize={11}
                >
                    {formatTick(tick, xStep)}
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
