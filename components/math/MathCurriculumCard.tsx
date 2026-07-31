import Link from "next/link"
import type { MathCategory } from "@/features/math-content/types"

interface Props {
    category: MathCategory
}

export default function MathCarriculumCard({ category }: Props) {

    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand/5">
            {/* Accent bar that fills in on hover */}
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

            {/* Eyebrow */}
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                <span className="tabular-nums">
                    {String(category.units.length).padStart(2, "0")} Units
                </span>
                <span className="h-px flex-1 bg-hairline transition-colors duration-300 group-hover:bg-brand/40" />
            </div>

            {/* Category Title */}
            <Link href={category.href} className="mt-4 block">
                <h2 className="font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                    {category.title}
                </h2>
            </Link>

            {/* Description */}
            <p className="mt-3 text-sm leading-relaxed text-muted">
                {category.description}
            </p>

            {/* Units */}
            <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                {category.units.map((unit, index) => (
                    <li key={unit.id}>
                        <Link
                            href={unit.href}
                            className="group/unit flex items-center gap-3 py-2.5 text-sm transition-colors"
                        >
                            <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint transition-colors group-hover/unit:text-brand">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="flex-1 text-body transition-colors group-hover/unit:text-brand">
                                {unit.title}
                            </span>
                            <span
                                aria-hidden
                                className="-translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/unit:translate-x-0 group-hover/unit:opacity-100"
                            >
                                →
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>

            {/* Footer link into the category */}
            <Link
                href={category.href}
                className="group/cta mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-brand"
            >
                Explore category
                <span aria-hidden className="transition-transform duration-300 group-hover/cta:translate-x-1">
                    →
                </span>
            </Link>
        </article>
    )
}