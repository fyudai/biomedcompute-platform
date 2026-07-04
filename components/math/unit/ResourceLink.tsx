import Link from "next/link";

interface Props {
    label: string;
    href: string;
}

// Renders an internal resource with next/link and an external one as a safe
// new-tab anchor (marked with ↗).
export default function ResourceLink({ label, href }: Props) {
    const isExternal = /^https?:\/\//.test(href);
    const className = "text-muted transition hover:text-brand";

    if (isExternal) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
            >
                {label} <span aria-hidden="true">↗</span>
            </a>
        );
    }

    return (
        <Link href={href} className={className}>
            {label}
        </Link>
    );
}
