import Axes from "./Axes";
import Figure, { labelSide, LABEL_HALO, PLOT, SERIES_COLOR } from "./Figure";
import { extent, linearScale, niceDomain } from "@/lib/figure/scale";
import type { ScatterFigure as Spec } from "@/features/math-content/types";

/**
 * Point clouds: samples in a feature space, embeddings, residuals.
 *
 * Both axes are nicened here, unlike a plot — a scatter's domain comes from
 * the data rather than from an interval anybody chose, so there is no endpoint
 * worth preserving exactly.
 *
 * Segments draw *under* the points so a distance line never covers the two
 * things it connects, and every dot carries a 2px ring in the surface colour
 * so overlapping points stay countable.
 */

/**
 * Where a segment's label sits, as a fraction along the segment.
 *
 * The midpoint is the right default: for a distance segment it reads as
 * belonging to the whole span rather than to either endpoint. It is wrong for
 * axes drawn through a shared centre — principal components, a pair of basis
 * vectors — where every midpoint is the *same* point and the labels stack
 * exactly on top of each other. So a label with no room slides along its own
 * segment instead, which is the one direction that keeps it reading as a
 * label for that line.
 *
 * Found by rendering the PCA lecture's first figure and looking at it, the
 * same way `labelSide` and `LABEL_HALO` were.
 */
const LABEL_FRACTIONS = [0.5, 0.78, 0.22];

/** Below this gap in px, two labels are touching rather than merely close. */
const LABEL_CLEARANCE = 28;

function labelAnchors(
    segments: NonNullable<Spec["segments"]>,
    x: (value: number) => number,
    y: (value: number) => number,
) {
    const placed: { x: number; y: number }[] = [];

    return segments.map((segment) => {
        const x1 = x(segment.from.x);
        const y1 = y(segment.from.y);
        const x2 = x(segment.to.x);
        const y2 = y(segment.to.y);

        const candidates = LABEL_FRACTIONS.map((t) => ({
            x: x1 + (x2 - x1) * t,
            y: y1 + (y2 - y1) * t,
        }));

        // Only labelled segments reserve space, so an unlabelled one never
        // pushes a label off its own midpoint.
        const anchor =
            candidates.find((candidate) =>
                placed.every(
                    (taken) =>
                        Math.hypot(taken.x - candidate.x, taken.y - candidate.y) >=
                        LABEL_CLEARANCE,
                ),
            ) ?? candidates[candidates.length - 1];

        if (segment.label) placed.push(anchor);
        return anchor;
    });
}
export default function ScatterFigureView({
    id,
    spec,
}: {
    id: string;
    spec: Spec;
}) {
    const points = spec.groups.flatMap((group) => group.points);
    const segmentPoints = (spec.segments ?? []).flatMap((segment) => [
        segment.from,
        segment.to,
    ]);
    const all = [...points, ...segmentPoints];

    const x = linearScale(niceDomain(extent(all.map((p) => p.x))), [0, PLOT.width]);
    const y = linearScale(niceDomain(extent(all.map((p) => p.y))), [PLOT.height, 0]);

    const anchors = labelAnchors(spec.segments ?? [], x, y);

    return (
        <Figure
            id={id}
            caption={spec.caption}
            description={spec.description}
            legend={spec.groups.map((group) => group.label)}
        >
            <Axes x={x} y={y} xLabel={spec.xLabel} yLabel={spec.yLabel} />

            {spec.segments?.map((segment, index) => {
                const anchor = anchors[index];

                return (
                    <g key={`segment-${index}`}>
                        <line
                            x1={x(segment.from.x)}
                            y1={y(segment.from.y)}
                            x2={x(segment.to.x)}
                            y2={y(segment.to.y)}
                            stroke="var(--muted)"
                            strokeWidth={1.5}
                            strokeDasharray={segment.dashed ? "5 4" : undefined}
                        />
                        {segment.label && (
                            <text
                                x={anchor.x + 8}
                                y={anchor.y - 6}
                                fill="var(--muted)"
                                fontSize={11}
                                {...LABEL_HALO}
                            >
                                {segment.label}
                            </text>
                        )}
                    </g>
                );
            })}

            {spec.groups.map((group, index) => (
                <g key={group.label}>
                    {group.points.map((point) => {
                        const side = labelSide(x(point.x));

                        return (
                            <g key={`${group.label}-${point.x}-${point.y}`}>
                                <circle
                                    cx={x(point.x)}
                                    cy={y(point.y)}
                                    r={5}
                                    fill={SERIES_COLOR[index]}
                                    stroke="var(--card)"
                                    strokeWidth={2}
                                />
                                {point.label && (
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
                                )}
                            </g>
                        );
                    })}
                </g>
            ))}
        </Figure>
    );
}
