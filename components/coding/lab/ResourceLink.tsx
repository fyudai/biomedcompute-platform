import Link from "next/link";

import type { LabResource } from "@/features/coding-content/types";

// Renders an internal resource with next/link, an external one as a safe
// new-tab anchor (marked with ↗), and a reference with no URL as plain text.
export default function ResourceLink({ label, href, note }: LabResource) {
    const className = "text-body transition hover:text-brand";

    const link = !href ? (
        <span className="text-body">{label}</span>
    ) : /^https?:\/\//.test(href) ? (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
        >
            {label} <span aria-hidden="true">↗</span>
        </a>
    ) : (
        <Link href={href} className={className}>
            {label}
        </Link>
    );

    return (
        <div>
            {link}
            {note && (
                <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p>
            )}
        </div>
    );
}
