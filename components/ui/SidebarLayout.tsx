import type { ReactNode } from "react";

import SidebarToggleButton from "@/components/ui/SidebarToggleButton";
import { SIDEBAR_REGION_ID } from "@/lib/sidebar";

/**
 * The two-column shell used by every page that carries a curriculum sidebar:
 * the math category and unit pages, and the coding domain and lab pages.
 *
 * Below `lg` the two columns stack, sidebar first — the sidebar collapses
 * itself to a single disclosure button there (see `SidebarPanel`), so it costs
 * one line rather than a screenful.
 *
 * At `lg` and above the sidebar can be collapsed to give the content the full
 * width — worth having on lab pages, where a code listing is the widest thing
 * on the page. It defaults to open, and the choice is remembered: see
 * `lib/sidebar.ts` and the `data-sidebar` rules in globals.css.
 *
 * The collapse is expressed as `data-sidebar-column` / `data-sidebar-content`
 * hooks for those rules rather than as React state, so this stays a Server
 * Component and the layout is correct at first paint. Only the buttons are
 * client-side, and only to flip an attribute.
 *
 * `min-w-0` on the content column is load-bearing: grid items default to
 * `min-width: auto`, so a code listing that does not wrap would otherwise
 * stretch the column and push the whole page into horizontal scroll instead of
 * scrolling inside its own `overflow-x-auto` box.
 */
export default function SidebarLayout({
    sidebar,
    children,
}: {
    sidebar: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Collapsing is an `lg`-only affordance: below that this column is
                the one-line disclosure button, which is already as small as it
                gets and is the only way to reach the curriculum on a phone. */}
            <div
                id={SIDEBAR_REGION_ID}
                data-sidebar-column
                className="lg:col-span-3"
            >
                {sidebar}
            </div>

            <div data-sidebar-content className="min-w-0 lg:col-span-9">
                {/* The way back, shown only while collapsed, and sticky so it
                    is reachable at any scroll depth — the sidebar's own toggle
                    is, and this is the only route back to the curriculum once
                    the sidebar is gone. It sits outside the spacing wrapper
                    below so that hiding it leaves no gap behind (`space-y-*`
                    counts a `display: none` child, and would reserve a slot
                    for a button nobody can see) and so that its sticky range
                    is the whole column rather than part of it. Its position
                    and its margin travel with the rule that reveals it. */}
                <SidebarToggleButton variant="show" />

                <div className="space-y-8">{children}</div>
            </div>
        </div>
    );
}
