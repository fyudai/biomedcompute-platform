import Axes from "./Axes";
import Figure, { LABEL_HALO, PLOT, SERIES_COLOR } from "./Figure";
import { bandScale, extent, linearScale, niceDomain } from "@/lib/figure/scale";
import type { BarFigure as Spec } from "@/features/math-content/types";

/**
 * Discrete magnitudes over named categories.
 *
 * The distribution-bar family in the §13 survey, and what the entropy lab's
 * Explore widget draws a probability mass function with.
 *
 * Three layout rules, and all three come from the same place the scatter's
 * label rules did — drawing it and looking at it. The entropy widget's `K`
 * control runs to 64 outcomes against two measures, which is 128 bars in 520
 * pixels, so every one of them is about what happens when the bars get thin:
 * the rounding, the gap, and the labels each have to stand down at a different
 * width rather than all being tuned for the eight-bar case.
 */

/** Below this, a bar is too narrow to carry a rounded end or a value label. */
const MIN_ROUNDED_WIDTH = 6;
/** A tick label needs about this much room before its neighbours collide. */
const LABEL_PITCH = 34;
/** The dataviz spec's data-end radius, when the bar is wide enough to take it. */
const CORNER = 4;

/**
 * A bar with its data-end rounded and its baseline end square.
 *
 * `rx` on a `<rect>` would round all four corners, which detaches the bar from
 * the axis it is measured against — the baseline end is not data, it is the
 * origin, and it should meet the axis flat.
 *
 * Which end is which depends on the sign, and getting that backwards is not
 * subtle once you look at it: a negative bar drawn by the naive version has a
 * rounded top where it leaves the axis and a square bottom where the value is.
 */
function barPath(
    x: number,
    width: number,
    baseline: number,
    dataEnd: number,
    radius: number,
) {
    const height = Math.abs(dataEnd - baseline);
    if (height <= 0) return "";

    const r = Math.max(0, Math.min(radius, width / 2, height));
    // Signed so the corner arc bends back toward the baseline whichever
    // direction the bar grew in.
    const inward = dataEnd < baseline ? r : -r;

    return [
        `M ${x} ${baseline}`,
        `L ${x} ${dataEnd + inward}`,
        `Q ${x} ${dataEnd} ${x + r} ${dataEnd}`,
        `L ${x + width - r} ${dataEnd}`,
        `Q ${x + width} ${dataEnd} ${x + width} ${dataEnd + inward}`,
        `L ${x + width} ${baseline}`,
        "Z",
    ].join(" ");
}

export default function BarFigureView({ id, spec }: { id: string; spec: Spec }) {
    const values = [
        ...spec.series.flatMap((series) => series.values),
        ...(spec.line?.values ?? []),
    ];

    // The baseline is always in view: a bar chart whose axis starts above zero
    // shows a ratio that is not there, which is the first entry in anyone's
    // list of chart mistakes.
    const [low, high] = extent(values);
    const y = linearScale(niceDomain([Math.min(0, low), Math.max(0, high)]), [
        PLOT.height,
        0,
    ]);

    const band = bandScale(spec.categories.length, [0, PLOT.width]);
    // Series sit side by side inside a category rather than stacked, so two
    // measures of the same outcome can be compared against the same baseline.
    const slot = band.width / spec.series.length;
    const barWidth = Math.max(1, slot - (slot > MIN_ROUNDED_WIDTH ? 2 : 0.5));

    // Thin the labels to what fits, rather than overlapping 64 of them.
    const stride = Math.max(1, Math.ceil(LABEL_PITCH / band.step));
    const ticks = spec.categories
        .map((label, index) => ({ at: band.center(index), label }))
        .filter((_, index) => index % stride === 0);

    /* A value on every bar is noise; a value on every bar of an eight-bar chart
       is the fastest way to read it. The width decides, not a count.

       Suppressed entirely when a curve is overlaid, for two reasons. The chart
       already carries two readings per category, and a number on each of them
       is exactly the "label every point" the guidance warns against — but the
       concrete one is that a cumulative curve's first point is always equal to
       the first bar, so it lands precisely on that bar's label every single
       time. Both values stay available in the marks' tooltips. */
    const showValues = barWidth >= 24 && !spec.line;
    const baseline = y(0);

    return (
        <Figure
            id={id}
            caption={spec.caption}
            description={spec.description}
            legend={[
                ...spec.series.map((series) => series.label),
                ...(spec.line ? [spec.line.label] : []),
            ]}
        >
            <Axes y={y} xTicks={ticks} xLabel={spec.xLabel} yLabel={spec.yLabel} />

            {spec.series.map((series, seriesIndex) => (
                <g key={series.label}>
                    {series.values.map((value, index) => {
                        const left = band(index) + seriesIndex * slot;
                        const dataEnd = y(value);
                        const category = spec.categories[index] ?? String(index);

                        return (
                            <g key={`${series.label}-${index}`}>
                                <path
                                    d={barPath(
                                        left,
                                        barWidth,
                                        baseline,
                                        dataEnd,
                                        barWidth >= MIN_ROUNDED_WIDTH ? CORNER : 0,
                                    )}
                                    fill={SERIES_COLOR[seriesIndex]}
                                >
                                    {/* A native tooltip, which is how a
                                        server-rendered figure can answer "what
                                        is this bar exactly" without shipping an
                                        interaction layer to do it. */}
                                    <title>{`${category} — ${series.label}: ${value}`}</title>
                                </path>

                                {showValues && dataEnd !== baseline && (
                                    // Outside the bar on the data side: above a
                                    // positive one, below a negative one. Inside
                                    // it, the label sits on the fill and the
                                    // halo turns into an outline.
                                    <text
                                        x={left + barWidth / 2}
                                        y={
                                            dataEnd < baseline
                                                ? dataEnd - 6
                                                : dataEnd + 13
                                        }
                                        textAnchor="middle"
                                        fill="var(--muted)"
                                        fontSize={10}
                                        {...LABEL_HALO}
                                    >
                                        {formatValue(value)}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </g>
            ))}

            {/* The overlaid curve, drawn through the band centres so it lines
                up with the categories rather than with the bars of any one
                series. Above the bars, because it is read against them. */}
            {spec.line && (
                <g>
                    <path
                        d={spec.line.values
                            .map(
                                (value, index) =>
                                    `${index === 0 ? "M" : "L"} ${band.center(index).toFixed(2)} ${y(value).toFixed(2)}`,
                            )
                            .join(" ")}
                        fill="none"
                        stroke={SERIES_COLOR[spec.series.length]}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {spec.line.values.map((value, index) => (
                        <circle
                            key={index}
                            cx={band.center(index)}
                            cy={y(value)}
                            r={3}
                            fill={SERIES_COLOR[spec.series.length]}
                            stroke="var(--card)"
                            strokeWidth={1.5}
                        >
                            <title>{`${spec.categories[index] ?? index} — ${spec.line?.label}: ${value}`}</title>
                        </circle>
                    ))}
                </g>
            )}

            {/* The baseline itself, over the bars, so a negative bar reads as
                hanging from it rather than as floating. */}
            <line
                x1={0}
                x2={PLOT.width}
                y1={baseline}
                y2={baseline}
                stroke="var(--hairline)"
                strokeWidth={1}
            />
        </Figure>
    );
}

/** Enough precision to distinguish neighbouring bars, and no more. */
function formatValue(value: number): string {
    if (value === 0) return "0";
    const magnitude = Math.abs(value);
    if (magnitude >= 100) return value.toFixed(0);
    if (magnitude >= 1) return value.toFixed(1);
    return value.toFixed(2);
}
