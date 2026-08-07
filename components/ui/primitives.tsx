import type { ReactNode } from "react";

// The house style for the small structures that repeat inside a section card —
// headers, lists, pairings. Keeping them here is what lets each section card
// stay about its content rather than its chrome.
//
// Shared by the Coding Lab's 13 sections and the Math Class's unit and lecture
// sections, so nothing in here may mention either.

/** Small uppercase header with a trailing hairline rule. */
export function MinorHeader({
    label,
    trailing,
}: {
    label: string;
    trailing?: string;
}) {
    return (
        <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
            <span>{label}</span>
            <span className="h-px flex-1 bg-hairline" />
            {trailing && <span className="tabular-nums">{trailing}</span>}
        </div>
    );
}

/** Numbered list — the house style for anything ordered or enumerable. */
export function NumberedList({ items }: { items: readonly string[] }) {
    return (
        <ul className="mt-2 divide-y divide-hairline">
            {items.map((item, index) => (
                <li key={item} className="flex items-start gap-3 py-2.5 text-sm">
                    <span className="w-6 shrink-0 tabular-nums pt-0.5 text-xs font-semibold text-faint">
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 leading-relaxed text-body">{item}</span>
                </li>
            ))}
        </ul>
    );
}

/** Bulleted list for unordered points. */
export function BulletList({ items }: { items: readonly string[] }) {
    return (
        <ul className="mt-3 space-y-2 text-sm">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                    <span aria-hidden className="pt-1.5 text-brand">
                        •
                    </span>
                    <span className="flex-1 leading-relaxed text-body">{item}</span>
                </li>
            ))}
        </ul>
    );
}

/** A labeled block of prose — used for "why it fails", "consequence", etc. */
export function PairList({
    items,
}: {
    items: readonly { term: string; detail: string }[];
}) {
    return (
        <ul className="mt-3 space-y-4">
            {items.map((item) => (
                <li
                    key={item.term}
                    className="border-l-2 border-hairline pl-4 transition-colors hover:border-brand"
                >
                    <p className="text-sm font-medium text-ink">{item.term}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.detail}
                    </p>
                </li>
            ))}
        </ul>
    );
}

/** Two-column grid used by sections that pair inputs with outputs. */
export function Columns({ children }: { children: ReactNode }) {
    return <div className="mt-6 grid gap-8 sm:grid-cols-2">{children}</div>;
}

/** Muted stand-in for a section that has not been authored yet. */
export function NotAuthored() {
    return (
        <p className="mt-4 text-sm leading-relaxed text-muted">
            Not yet authored.
        </p>
    );
}
