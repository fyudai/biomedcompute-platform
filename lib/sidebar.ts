/**
 * The collapsed/expanded state of the curriculum sidebar.
 *
 * Like the theme, this is stored on `<html>` and in `localStorage`, and
 * applied by the inline script in `app/layout.tsx` before first paint — the
 * sidebar is part of the first paint, so a reader who collapsed it would
 * otherwise watch it appear and then vanish on every navigation.
 *
 * React does not own it. The CSS in `globals.css` keyed on `data-sidebar` does
 * all the work, which is why the correct layout is on screen before any of
 * this module has run. All this does is flip the attribute and remember it.
 */

export const SIDEBAR_STORAGE_KEY = "bmc-sidebar";

/** One curriculum sidebar per page, so the `aria-controls` target is fixed. */
export const SIDEBAR_REGION_ID = "curriculum-sidebar";

export type SidebarState = "open" | "closed";

export function toggleSidebar() {
    const root = document.documentElement;
    const next: SidebarState =
        root.getAttribute("data-sidebar") === "closed" ? "open" : "closed";

    root.setAttribute("data-sidebar", next);
    try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, next);
    } catch {
        /* storage unavailable — the attribute still applies for this page */
    }
}
