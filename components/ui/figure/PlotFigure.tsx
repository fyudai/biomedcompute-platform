import Axes from "./Axes";
import Figure, { labelSide, LABEL_HALO, PLOT, SERIES_COLOR } from "./Figure";
import { extent, linearScale, niceDomain } from "@/lib/figure/scale";
import type { PlotFigure as Spec } from "@/features/math-content/types";

/** Minimum vertical separation between two end labels, in viewBox units. */
const LABEL_GAP = 14;

/**
 * Curves over a continuous domain — the largest figure family in the
 * curriculum by a factor of three.
 *
 * The y domain is nicened but the x domain is not: an author who sampled from
 * 0.01 to 1 chose those endpoints, and rounding them outward to 0 would put
 * the curve's start in empty space (and, for a log, imply a value that does
 * not exist). Vertically the reverse is true — a rounded axis is easier to
 * read off than one ending at 6.6438.
 */
export default function PlotFigureView({ id, spec }: { id: string; spec: Spec }) {
    const xs = spec.series.flatMap((series) => series.points.map((p) => p.x));
    const ys = spec.series.flatMap((series) => series.points.map((p) => p.y));

    const x = linearScale(extent(xs), [0, PLOT.width]);
    // SVG y grows downward, so the range is inverted here rather than at
    // every call site.
    const y = linearScale(niceDomain(extent(ys)), [PLOT.height, 0]);

    /* End labels, deconflicted.

       Each series is named at its last point so identity does not rest on the
       legend alone — which works until two series *end* in the same place. The
       entropy lab's convergence curve is three estimators all converging on the
       same value, so all three labels landed on the same pixel and only the
       last one drawn was readable.

       Resolved by pushing labels apart along y, in drawing order, which is
       stable and keeps each label nearest its own curve. Not a layout solver:
       it fixes the systematic case (curves that meet) and leaves genuinely
       crowded figures to the author. */
    const endLabels = spec.series
        .map((series, index) => {
            const last = series.points[series.points.length - 1];
            return last
                ? { index, label: series.label, x: x(last.x) - 4, y: y(last.y) - 8 }
                : null;
        })
        .filter((entry) => entry !== null);

    const placed = [...endLabels].sort((a, b) => a.y - b.y);
    for (let i = 1; i < placed.length; i += 1) {
        const gap = placed[i].y - placed[i - 1].y;
        if (gap < LABEL_GAP) placed[i].y = placed[i - 1].y + LABEL_GAP;
    }

    return (
        <Figure
            id={id}
            caption={spec.caption}
            description={spec.description}
            legend={spec.series.map((series) => series.label)}
        >
            <Axes x={x} y={y} xLabel={spec.xLabel} yLabel={spec.yLabel} />

            {spec.series.map((series, index) => {
                const d = series.points
                    .map(
                        (point, i) =>
                            `${i === 0 ? "M" : "L"} ${x(point.x).toFixed(2)} ${y(point.y).toFixed(2)}`,
                    )
                    .join(" ");

                return (
                    <g key={series.label}>
                        <path
                            d={d}
                            fill="none"
                            stroke={SERIES_COLOR[index]}
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray={series.dashed ? "5 4" : undefined}
                        />

                        {/* Authored points of interest, marked and named. */}
                        {series.points
                            .filter((point) => point.label)
                            .map((point) => {
                                const side = labelSide(x(point.x));

                                return (
                                    <g key={`${series.label}-${point.x}`}>
                                        <circle
                                            cx={x(point.x)}
                                            cy={y(point.y)}
                                            r={5}
                                            fill={SERIES_COLOR[index]}
                                            stroke="var(--card)"
                                            strokeWidth={2}
                                        />
                                        <text
                                            x={side.x}
                                            y={y(point.y) - 8}
                                            textAnchor={side.anchor}
                                            fill="var(--muted)"
                                            fontSize={11}
                                            {...LABEL_HALO}
                                        >
                                            {point.label}
                                        </text>
                                    </g>
                                );
                            })}
                    </g>
                );
            })}

            {/* The end labels, in their own layer so a later curve cannot draw
                over an earlier curve's name. */}
            {placed.map((entry) => (
                <text
                    key={entry.label}
                    x={entry.x}
                    y={entry.y}
                    textAnchor="end"
                    fill="var(--muted)"
                    fontSize={11}
                    {...LABEL_HALO}
                >
                    {entry.label}
                </text>
            ))}
        </Figure>
    );
}
