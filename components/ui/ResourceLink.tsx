import Link from "next/link";

interface Props {
    label: string;
    /**
     * Optional: a printed textbook or a paper behind a paywall may have no
     * canonical URL, and is then rendered as plain text rather than dropped.
     */
    href?: string;
    note?: string;
    /**
     * The Math Class renders its resources on `--muted` and the Coding Lab on
     * `--body`. The two components this was merged from had drifted apart on
     * that one class; each call site keeps the colour it had, because
     * unifying them is a visual decision rather than part of this move.
     */
    tone?: "body" | "muted";
}

// Renders an internal resource with next/link, an external one as a safe
// new-tab anchor (marked with ↗), and a reference with no URL as plain text.
//
// Structural, not feature-specific: `MathResource` and `LabResource` both
// satisfy these props, so this stays out of both content models.
export default function ResourceLink({ label, href, note, tone = "body" }: Props) {
    const className = `${
        tone === "muted" ? "text-muted" : "text-body"
    } transition hover:text-brand`;

    const link = !href ? (
        <span className={tone === "muted" ? "text-muted" : "text-body"}>
            {label}
        </span>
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
