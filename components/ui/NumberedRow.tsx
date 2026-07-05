import Link from "next/link";
import type { ReactNode } from "react";

interface Props {
    // Zero-based position; rendered as a two-digit ordinal (01, 02, …).
    index: number;
    children: ReactNode;
    // When set, the row becomes a link. `#…` targets render as a plain anchor
    // (jump link); route paths render with next/link.
    href?: string;
    // Arrow affordance shown on hover for link rows.
    arrow?: "right" | "down";
}

function ordinal(index: number) {
    return String(index + 1).padStart(2, "0");
}

function RowArrow({ arrow }: { arrow: "right" | "down" }) {
    return (
        <span
            aria-hidden
            className="-translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/row:translate-x-0 group-hover/row:opacity-100"
        >
            {arrow === "right" ? "→" : "↓"}
        </span>
    );
}

// A numbered list row used inside the platform's cards. Static by default;
// interactive (hover tint + arrow) when `href` is provided.
export default function NumberedRow({ index, children, href, arrow }: Props) {
    if (!href) {
        return (
            <li className="flex items-start gap-3 py-2.5 text-sm">
                <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint">
                    {ordinal(index)}
                </span>
                <span className="flex-1 text-body">{children}</span>
            </li>
        );
    }

    const className =
        "group/row flex items-center gap-3 py-2.5 text-sm transition-colors";
    const inner = (
        <>
            <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint transition-colors group-hover/row:text-brand">
                {ordinal(index)}
            </span>
            <span className="flex-1 text-body transition-colors group-hover/row:text-brand">
                {children}
            </span>
            {arrow && <RowArrow arrow={arrow} />}
        </>
    );

    return (
        <li>
            {href.startsWith("#") ? (
                <a href={href} className={className}>
                    {inner}
                </a>
            ) : (
                <Link href={href} className={className}>
                    {inner}
                </Link>
            )}
        </li>
    );
}
