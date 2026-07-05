import Link from "next/link"
import { MathCategory } from "@/features/math-content/types"
import { AccentBar, accentCardClass } from "@/components/ui/Card"
import CardEyebrow from "@/components/ui/CardEyebrow"
import NumberedRow from "@/components/ui/NumberedRow"

interface Props {
    category: MathCategory
}

export default function MathCurriculumCard({ category }: Props) {

    return (
        <article className={`${accentCardClass} h-full p-7 hover:-translate-y-1`}>
            <AccentBar />

            <CardEyebrow
                left={`${String(category.units.length).padStart(2, "0")} Units`}
                hoverRule
            />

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
                    <NumberedRow key={unit.id} index={index} href={unit.href} arrow="right">
                        {unit.title}
                    </NumberedRow>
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
