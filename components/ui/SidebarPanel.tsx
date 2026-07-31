"use client";

import { useId, useState } from "react";
import { usePathname } from "next/navigation";

import SidebarToggleButton from "@/components/ui/SidebarToggleButton";

/**
 * The responsive shell shared by the three sidebars — the math curriculum, the
 * coding curriculum, and the in-lab section nav.
 *
 * At `lg` and above it is what it always was: a sticky column that scrolls
 * independently of the page. Below that a full curriculum is a screenful of
 * links standing between the reader and the page they asked for, so it
 * collapses to one button.
 *
 * `lg:contents` is what keeps that from costing a second copy of the markup:
 * the wrapper is a real box on small screens (border, padding, hidden when
 * closed) and no box at all on large ones, so the heading and the nav become
 * direct flex children of the <aside> — which is what lets the heading stay
 * put while the nav scrolls under it.
 */
export default function SidebarPanel({
    label,
    current,
    children,
}: {
    /** The mobile button's label — what this nav is. */
    label: string;
    /** Where the reader is now, shown on the collapsed button. */
    current?: string;
    children: React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const panelId = useId();

    // Arriving somewhere new closes the panel: the destination is behind it.
    // Adjusted during render rather than in an effect — React applies it
    // before the browser paints, so the panel never flashes open on the new
    // page. (https://react.dev/learn/you-might-not-need-an-effect)
    const [renderedFor, setRenderedFor] = useState(pathname);
    if (renderedFor !== pathname) {
        setRenderedFor(pathname);
        setOpen(false);
    }

    return (
        <aside className="lg:sticky lg:top-24 lg:flex lg:max-h-[calc(100vh-8rem)] lg:flex-col">
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center gap-3 rounded-xl border bg-card px-4 py-3 text-left transition-colors hover:border-brand lg:hidden"
            >
                <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium uppercase tracking-[0.14em] text-faint">
                        {label}
                    </span>
                    {current && (
                        <span className="mt-0.5 block truncate text-sm font-medium text-ink">
                            {current}
                        </span>
                    )}
                </span>
                <span
                    aria-hidden
                    className={`shrink-0 text-brand transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                    }`}
                >
                    ▾
                </span>
            </button>

            {/* Collapse control, `lg` only — below that the disclosure button
                above already does this job, and hiding the sidebar entirely
                would leave no way to reach the curriculum at all. */}
            <SidebarToggleButton variant="hide" />

            <div
                id={panelId}
                // Following any link inside closes the panel. The pathname
                // effect above cannot do this alone: the section nav links are
                // in-page anchors, which leave the pathname untouched, and an
                // open panel would then cover the section just jumped to.
                onClick={(event) => {
                    if ((event.target as HTMLElement).closest("a")) {
                        setOpen(false);
                    }
                }}
                className={`${
                    open ? "block" : "hidden"
                } mt-3 rounded-xl border bg-card p-5 lg:mt-0 lg:contents`}
            >
                {children}
            </div>
        </aside>
    );
}
