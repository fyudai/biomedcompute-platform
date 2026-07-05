interface Props {
    eyebrow: string;
    title: string;
    description: string;
}

// The shared framework-page hero: brand eyebrow, tagline, lead paragraph, and
// a status badge. Used by every pillar page and the Math Class.
export default function PillarHero({ eyebrow, title, description }: Props) {
    return (
        <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-ink text-balance">
                {title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
                {description}
            </p>
            <span className="mt-6 inline-block rounded-full bg-brand-soft px-4 py-1.5 text-sm font-medium text-brand">
                In active development
            </span>
        </div>
    );
}
