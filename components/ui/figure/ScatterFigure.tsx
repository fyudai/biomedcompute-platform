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

    return (
        <Figure
            id={id}
            caption={spec.caption}
            description={spec.description}
            legend={spec.groups.map((group) => group.label)}
        >
            <Axes x={x} y={y} xLabel={spec.xLabel} yLabel={spec.yLabel} />

            {spec.segments?.map((segment, index) => {
                const midX = (x(segment.from.x) + x(segment.to.x)) / 2;
                const midY = (y(segment.from.y) + y(segment.to.y)) / 2;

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
                                x={midX + 8}
                                y={midY - 6}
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
