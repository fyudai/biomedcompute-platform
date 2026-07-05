import type { ReactNode } from "react";

/**
 * Shared card chrome for the platform's card system.
 *
 * `panelClass`      — a static content panel (no hover).
 * `accentCardClass` — an interactive card that lifts and reveals a brand
 *                     border/accent on hover. Compose with padding and, where
 *                     wanted, `hover:-translate-y-1`. Requires an <AccentBar />
 *                     child and the `group` class (already included here).
 */
export const panelClass =
    "rounded-2xl border border-hairline bg-card p-8 shadow-sm";

export const accentCardClass =
    "group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card shadow-sm transition-all duration-300 hover:border-brand hover:shadow-lg hover:shadow-brand/5";

// The brand accent bar that wipes in along a card's top edge on hover.
export function AccentBar() {
    return (
        <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
    );
}

// Small brand eyebrow label used at the top of static panels.
export function Eyebrow({ children }: { children: ReactNode }) {
    return (
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            {children}
        </span>
    );
}
