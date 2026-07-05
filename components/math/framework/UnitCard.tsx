import Link from "next/link";
import { AccentBar, accentCardClass } from "@/components/ui/Card";
import CardEyebrow from "@/components/ui/CardEyebrow";
import NumberedRow from "@/components/ui/NumberedRow";

interface Props {
    unit: {
        id: string;
        title: string;
        href: string;
        chapters: {
            id: string;
            title: string;
        }[];
    };
    index: number;
}

export default function UnitCard({
    unit,
    index,
}: Props) {
    return (
        <section id={unit.id} className={`${accentCardClass} p-8`}>
            <AccentBar />

            <CardEyebrow
                left={`Unit ${String(index + 1).padStart(2, "0")}`}
                right={`${unit.chapters.length} Chapters`}
                accentLeft
                hoverRule
            />

            {/* Title */}
            <Link href={unit.href} className="group/title mt-4 flex items-baseline gap-2">
                <h3 className="font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                    {unit.title}
                </h3>
                <span
                    aria-hidden
                    className="text-brand opacity-0 transition-all duration-200 group-hover/title:translate-x-1 group-hover/title:opacity-100"
                >
                    →
                </span>
            </Link>

            {/* Chapters */}
            <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                {unit.chapters.map((chapter, i) => (
                    <NumberedRow key={chapter.id} index={i}>
                        {chapter.title}
                    </NumberedRow>
                ))}
            </ul>
        </section>
    );
}
