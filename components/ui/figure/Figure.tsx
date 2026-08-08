import type { ReactNode } from "react";

/**
 * The chrome every figure kind shares: the frame, the accessible naming, and
 * the legend.
 *
 * The drawing area is a fixed viewBox scaled to the column width, so a figure
 * is crisp at any size and needs no measurement in a browser. Everything here
 * renders on the server; a lecture costs no JavaScript to read.
 *
 * Accessibility is the part that is easy to skip and would matter most. The
 * `<svg>` is `role="img"` named by a `<title>` and described by a `<desc>`,
 * both of which are authored — `description` is a required field on every
 * `FigureSpec` precisely so this cannot be forgotten. The legend is present
 * whenever there is more than one series, so identity is never carried by
 * colour alone for a reader who cannot distinguish the hues.
 */

export const FIGURE = {
    width: 600,
    height: 360,
    margin: { top: 16, right: 24, bottom: 46, left: 56 },
} as const;

export const PLOT = {
    width: FIGURE.width - FIGURE.margin.left - FIGURE.margin.right,
    height: FIGURE.height - FIGURE.margin.top - FIGURE.margin.bottom,
} as const;

/** Slot i → its CSS var. Three slots; a fourth series is an authoring error. */
export const SERIES_COLOR = [
    "var(--figure-1)",
    "var(--figure-2)",
    "var(--figure-3)",
] as const;

/**
 * The two poles of a diverging ramp, and the neutral between them.
 *
 * Slots 1 and 2 — blue and orange — reused rather than a new pair invented.
 * They are already validated against each other, and the dataviz rule for a
 * diverging scale is two hues that read as opposite with a *neutral* midpoint:
 * warm against cool is exactly that, and it is the pair that survives
 * colourblindness best. The midpoint is `--card`, so "zero" is the surface
 * itself — a cell carrying nothing looks like nothing, in either mode, with no
 * third hue invented to sit in the middle.
 *
 * Magnitude is mixed toward the midpoint in OKLab, which keeps the two arms
 * perceptually even; a mix in sRGB would make one arm reach its pole faster
 * than the other and imply an asymmetry the data does not have.
 */
export const DIVERGING = {
    negative: "var(--figure-1)",
    positive: "var(--figure-2)",
    neutral: "var(--card)",
} as const;

/** A point on the ramp: `t` in [0, 1] from the neutral toward `pole`. */
export function rampColor(pole: string, t: number): string {
    const percent = Math.round(Math.min(1, Math.max(0, t)) * 100);
    return `color-mix(in oklab, ${pole} ${percent}%, ${DIVERGING.neutral})`;
}

/**
 * Which side of a mark its label sits on.
 *
 * Labels default to the right, and turn inward in the last quarter of the
 * plot. Without this a point near the right edge either runs past the viewBox
 * or lands on top of its neighbour — both of which happened on the first
 * figure drawn with this code, which is the argument for the rule rather than
 * for eyeballing each figure.
 *
 * This is a heuristic, not a layout solver: it fixes the failure that is
 * systematic (the right edge) and leaves genuinely crowded regions to the
 * author, who can drop a label or move a point.
 */
/**
 * Lifts a label off whatever it lies over.
 *
 * `paint-order: stroke` draws the stroke first and the glyph on top, so a wide
 * stroke in the surface colour reads as a halo rather than an outline. It is
 * the text equivalent of the surface ring on overlapping dots, and it is what
 * keeps a point label legible where a curve or a segment runs behind it — a
 * case that cannot be avoided by placement alone.
 *
 * Spread onto marks' labels only. Axis text has nothing behind it.
 */
export const LABEL_HALO = {
    stroke: "var(--card)",
    strokeWidth: 3,
    paintOrder: "stroke" as const,
    strokeLinejoin: "round" as const,
};

export function labelSide(px: number): {
    x: number;
    anchor: "start" | "end";
} {
    return px > PLOT.width * 0.75
        ? { x: px - 10, anchor: "end" }
        : { x: px + 10, anchor: "start" };
}

export default function Figure({
    id,
    caption,
    description,
    legend,
    scale,
    children,
}: {
    /** Base for the `<title>`/`<desc>` ids the svg points at. */
    id: string;
    caption: string;
    description: string;
    /** One entry per series, in slot order. Rendered only when there are 2+. */
    legend?: string[];
    /**
     * A continuous colour ramp, for kinds that encode magnitude rather than
     * identity. Takes the legend's place: a heatmap has no series to list, and
     * a row of swatches cannot say what a value *between* two of them means.
     */
    scale?: ReactNode;
    /** The marks, already positioned inside the plot area. */
    children: ReactNode;
}) {
    return (
        <figure className="mt-6">
            <div className="overflow-x-auto rounded-xl border border-hairline bg-card p-4">
                <svg
                    viewBox={`0 0 ${FIGURE.width} ${FIGURE.height}`}
                    role="img"
                    aria-labelledby={`${id}-title ${id}-desc`}
                    className="h-auto w-full min-w-[420px]"
                >
                    <title id={`${id}-title`}>{caption}</title>
                    <desc id={`${id}-desc`}>{description}</desc>
                    <g
                        transform={`translate(${FIGURE.margin.left}, ${FIGURE.margin.top})`}
                    >
                        {children}
                    </g>
                </svg>
            </div>

            {scale}

            {legend && legend.length > 1 && (
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {legend.map((label, index) => (
                        <li
                            key={label}
                            className="flex items-center gap-2 text-xs text-muted"
                        >
                            <span
                                aria-hidden
                                className="h-0.5 w-4 shrink-0 rounded-full"
                                style={{ background: SERIES_COLOR[index] }}
                            />
                            {label}
                        </li>
                    ))}
                </ul>
            )}

            <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                {caption}
            </figcaption>
        </figure>
    );
}
