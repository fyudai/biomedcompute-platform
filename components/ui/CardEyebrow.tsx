import type { ReactNode } from "react";

interface Props {
    // Left-hand label (e.g. "06 Units", "Unit 01", or an anchor link node).
    left: ReactNode;
    // Optional right-hand label (e.g. "5 Chapters").
    right?: ReactNode;
    // Tint the left label with the brand color.
    accentLeft?: boolean;
    // Let the rule react to the enclosing card's `group` hover.
    hoverRule?: boolean;
}

// An uppercase eyebrow row with a trailing hairline rule — the header used
// across every card and panel in the platform's card system.
export default function CardEyebrow({
    left,
    right,
    accentLeft,
    hoverRule,
}: Props) {
    return (
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
            <span className={`tabular-nums${accentLeft ? " text-brand" : ""}`}>
                {left}
            </span>
            <span
                className={`h-px flex-1 bg-hairline${
                    hoverRule
                        ? " transition-colors duration-300 group-hover:bg-brand/40"
                        : ""
                }`}
            />
            {right != null && <span className="tabular-nums">{right}</span>}
        </div>
    );
}
