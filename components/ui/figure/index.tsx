import BarFigureView from "./BarFigure";
import HeatmapFigureView from "./HeatmapFigure";
import PlotFigureView from "./PlotFigure";
import ScatterFigureView from "./ScatterFigure";
import type { FigureSpec } from "@/features/math-content/types";

/**
 * Dispatch on `kind`.
 *
 * The switch is exhaustive and the `never` binding is what keeps it that way:
 * adding a kind to the union without adding a renderer is a type error here,
 * not a blank space on a lecture page. `tests/content.test.ts` makes the same
 * assertion from the data side.
 */
export default function FigureView({
    id,
    spec,
}: {
    id: string;
    spec: FigureSpec;
}) {
    switch (spec.kind) {
        case "plot":
            return <PlotFigureView id={id} spec={spec} />;
        case "scatter":
            return <ScatterFigureView id={id} spec={spec} />;
        case "bar":
            return <BarFigureView id={id} spec={spec} />;
        case "heatmap":
            return <HeatmapFigureView id={id} spec={spec} />;
        default: {
            const exhaustive: never = spec;
            return exhaustive;
        }
    }
}
