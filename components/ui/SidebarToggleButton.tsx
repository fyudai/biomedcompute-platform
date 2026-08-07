"use client";

import { SIDEBAR_REGION_ID, toggleSidebar } from "@/lib/sidebar";

/**
 * The control that collapses or restores the curriculum sidebar.
 *
 * Both variants are always rendered — the "hide" one inside the sidebar's
 * sticky header, the "show" one at the top of the content column — and the
 * `data-sidebar` rules in globals.css reveal whichever matches the current
 * state. Rendering both is what keeps the choice out of JavaScript: the right
 * button is already on screen at first paint, with no hydration step.
 *
 * That is also why `aria-expanded` can be a literal here. Each button has one
 * fixed meaning, and only one of them is ever visible.
 *
 * The "show" variant is sticky (see globals.css), so the page scrolls beneath
 * it — hence the opaque background and shadow it does not share with "hide",
 * which sits above a nav that does its own scrolling and never passes under.
 */
export default function SidebarToggleButton({
    variant,
}: {
    variant: "hide" | "show";
}) {
    const hiding = variant === "hide";

    return (
        <button
            type="button"
            data-sidebar-toggle={variant}
            onClick={toggleSidebar}
            aria-expanded={hiding}
            aria-controls={SIDEBAR_REGION_ID}
            className={`items-center gap-2 self-start rounded-full border px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-brand hover:text-brand ${
                hiding ? "" : "bg-card shadow-sm"
            }`}
        >
            <span aria-hidden>{hiding ? "«" : "»"}</span>
            {hiding ? "Hide curriculum" : "Show curriculum"}
        </button>
    );
}
