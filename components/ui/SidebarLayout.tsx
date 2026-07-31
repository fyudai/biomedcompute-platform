import type { ReactNode } from "react";

/**
 * The two-column shell used by every page that carries a curriculum sidebar:
 * the math category and unit pages, and the coding domain and lab pages.
 *
 * Below `lg` the two columns stack, sidebar first — the sidebar collapses
 * itself to a single disclosure button there (see `SidebarPanel`), so it costs
 * one line rather than a screenful.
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
            <div className="lg:col-span-3">{sidebar}</div>
            <div className="min-w-0 space-y-8 lg:col-span-9">{children}</div>
        </div>
    );
}
