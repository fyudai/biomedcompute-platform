import Figure, { DIVERGING, PLOT, rampColor } from "./Figure";
import { bandScale } from "@/lib/figure/scale";
import type { HeatmapFigure as Spec } from "@/features/math-content/types";

/**
 * A grid of cells, coloured by magnitude.
 *
 * This is the kind that made the `scale` slot on `Figure` necessary. Every
 * other figure here encodes *identity* with colour — three fixed slots, a
 * legend listing them — and a heatmap encodes *magnitude*, which is a
 * continuum. A row of swatches cannot say what a value between two of them
 * means, so the legend is replaced by the ramp itself.
 *
 * No `Axes`: there are no gridlines to draw under a solid field and no numbers
 * on either axis, so the recessive layer here is just two lists of names. That
 * is a real difference in kind rather than a shortcut — sharing `Axes` would
 * have meant passing it two categorical scales and asking it to draw nothing.
 */

/** Under this, a cell cannot carry the surface gap that separates it. */
const MIN_GAPPED_CELL = 8;
/** Room a rotated column label needs before its neighbours collide. */
const COLUMN_LABEL_PITCH = 14;
/** Room a row label needs. */
const ROW_LABEL_PITCH = 12;
/**
 * Height reserved below the grid for the rotated column labels.
 *
 * The grid gives this up rather than the figure growing, because the bottom
 * margin is shared with every other kind and a heatmap is the only one whose
 * x labels are diagonal. Without it the labels run straight through the axis
 * name — which is what they did the first time this was drawn.
 */
const COLUMN_LABEL_BAND = 34;
/**
 * Longest column label drawn, in characters.
 *
 * A diagonal label is as tall as it is long, so an unbounded one both collides
 * with the axis name below and runs off the left of the viewBox — a gene symbol
 * like `IGHV3-23-variant` rendered as `-23-variant`, clipped at x=0, which
 * looks like a different gene rather than like a truncation. The full text
 * stays in the cell's tooltip.
 */
const MAX_LABEL_CHARS = 8;

function truncate(label: string): string {
    return label.length > MAX_LABEL_CHARS
        ? `${label.slice(0, MAX_LABEL_CHARS - 1)}…`
        : label;
}

export default function HeatmapFigureView({ id, spec }: { id: string; spec: Spec }) {
    const diverging = (spec.scale ?? "diverging") === "diverging";
    const flat = spec.values.flat();

    // Diverging scales are anchored at zero and symmetric, so the same
    // magnitude reads the same on either side. An asymmetric one would make a
    // −0.8 loading look weaker than a +0.8 for no reason but the sample.
    const extreme = Math.max(...flat.map(Math.abs), Number.EPSILON);
    const highest = Math.max(...flat, Number.EPSILON);

    const gridHeight = PLOT.height - COLUMN_LABEL_BAND;
    const column = bandScale(spec.columns.length, [0, PLOT.width], { padding: 0 });
    const row = bandScale(spec.rows.length, [0, gridHeight], { padding: 0 });

    // The dataviz spec's surface gap between adjacent fills — drawn as a stroke
    // in the surface colour rather than as a smaller rect, so the cells stay on
    // an exact grid. Dropped once the cells are small enough that the gap would
    // be most of the cell.
    const gapped = Math.min(column.step, row.step) >= MIN_GAPPED_CELL;

    // Ungapped cells overlap their neighbour by half a pixel. Band edges land
    // on fractions — 120 columns across 520px is 4.33 each — and two abutting
    // rects at fractional coordinates leave an antialiased seam between them,
    // which tiles a solid field with white pinstripes that read as data. The
    // overlap is invisible because the fills are opaque.
    const bleed = gapped ? 0 : 0.5;

    const columnStride = Math.max(1, Math.ceil(COLUMN_LABEL_PITCH / column.step));
    const rowStride = Math.max(1, Math.ceil(ROW_LABEL_PITCH / row.step));

    const fill = (value: number) => {
        if (!diverging) return rampColor(DIVERGING.positive, value / highest);
        const pole = value >= 0 ? DIVERGING.positive : DIVERGING.negative;
        return rampColor(pole, Math.abs(value) / extreme);
    };

    return (
        <Figure
            id={id}
            caption={spec.caption}
            description={spec.description}
            scale={
                <Ramp
                    diverging={diverging}
                    low={diverging ? -extreme : 0}
                    high={diverging ? extreme : highest}
                />
            }
        >
            {spec.values.map((cells, r) =>
                cells.map((value, c) => (
                    <rect
                        key={`${r}-${c}`}
                        x={column(c)}
                        y={row(r)}
                        width={column.step + bleed}
                        height={row.step + bleed}
                        style={{ fill: fill(value) }}
                        stroke={gapped ? "var(--card)" : undefined}
                        strokeWidth={gapped ? 2 : undefined}
                    >
                        <title>{`${spec.rows[r]} × ${spec.columns[c]}: ${value.toFixed(3)}`}</title>
                    </rect>
                )),
            )}

            {/* The grid's outer edge, so a field of near-neutral cells still
                reads as a matrix rather than as empty space. */}
            <rect
                x={0}
                y={0}
                width={PLOT.width}
                height={gridHeight}
                fill="none"
                stroke="var(--hairline)"
                strokeWidth={1}
            />

            {spec.rows.map((label, r) =>
                r % rowStride === 0 ? (
                    <text
                        key={`r-${label}`}
                        x={-10}
                        y={row.center(r)}
                        textAnchor="end"
                        dominantBaseline="middle"
                        fill="var(--faint)"
                        fontSize={11}
                    >
                        {label}
                    </text>
                ) : null,
            )}

            {spec.columns.map((label, c) =>
                c % columnStride === 0 ? (
                    <text
                        key={`c-${label}`}
                        // Rotated about its own anchor: column labels are the
                        // ones that collide, because a feature name is wider
                        // than the cell it belongs to at any realistic count.
                        transform={`translate(${column.center(c)}, ${gridHeight + 12}) rotate(-45)`}
                        textAnchor="end"
                        fill="var(--faint)"
                        fontSize={10}
                    >
                        {truncate(label)}
                    </text>
                ) : null,
            )}

            <text
                x={PLOT.width / 2}
                y={PLOT.height + 40}
                textAnchor="middle"
                fill="var(--muted)"
                fontSize={12}
            >
                {spec.xLabel}
            </text>
            <text
                transform={`translate(-42, ${gridHeight / 2}) rotate(-90)`}
                textAnchor="middle"
                fill="var(--muted)"
                fontSize={12}
            >
                {spec.yLabel}
            </text>
        </Figure>
    );
}

/**
 * The colour ramp, with its ends named.
 *
 * A CSS gradient rather than an SVG one: it lives outside the plot's viewBox,
 * and this way it inherits the same `--figure-*` and `--card` variables the
 * cells do, so the ramp and the field cannot drift apart when the theme
 * changes.
 */
function Ramp({
    diverging,
    low,
    high,
}: {
    diverging: boolean;
    low: number;
    high: number;
}) {
    const gradient = diverging
        ? `linear-gradient(to right, ${DIVERGING.negative}, ${DIVERGING.neutral}, ${DIVERGING.positive})`
        : `linear-gradient(to right, ${DIVERGING.neutral}, ${DIVERGING.positive})`;

    return (
        <div className="mt-3 flex items-center gap-3 text-xs text-muted">
            <span className="tabular-nums">{low.toFixed(2)}</span>
            <span
                aria-hidden
                className="h-2 w-40 rounded-full border border-hairline"
                style={{ background: gradient }}
            />
            <span className="tabular-nums">{high.toFixed(2)}</span>
            {diverging && <span className="text-faint">centred at 0</span>}
        </div>
    );
}
