import Link from "next/link";

export interface Crumb {
    label: string;
    /** Omitted on the last crumb — you are already there. */
    href?: string;
}

/**
 * Where this page sits, above its `<h1>`.
 *
 * The site is three levels deep now, and the fixed navbar only ever shows the
 * top one. The sidebar used to carry the rest, but it can be collapsed — and
 * when it is, nothing else on a lab page says which domain you are in. This is
 * page-level rather than part of the navbar on purpose: the bar is `fixed`, so
 * anything added to it changes the height every anchor jump has to clear
 * (`--nav-offset` in globals.css).
 *
 * The last crumb is the current page: rendered as text, marked `aria-current`,
 * never a link to where you already are.
 */
export default function Breadcrumb({ items }: { items: Crumb[] }) {
    if (items.length === 0) return null;

    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.14em]">
                {items.map((crumb, index) => {
                    const last = index === items.length - 1;
                    return (
                        <li key={crumb.label} className="flex items-center gap-2">
                            {index > 0 && (
                                <span aria-hidden className="text-hairline">
                                    /
                                </span>
                            )}
                            {crumb.href && !last ? (
                                <Link
                                    href={crumb.href}
                                    className="text-faint transition-colors hover:text-brand"
                                >
                                    {crumb.label}
                                </Link>
                            ) : (
                                <span
                                    aria-current={last ? "page" : undefined}
                                    className="text-brand"
                                >
                                    {crumb.label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
