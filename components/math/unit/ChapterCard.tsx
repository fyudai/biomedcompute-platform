import { AccentBar, accentCardClass } from "@/components/ui/Card";
import CardEyebrow from "@/components/ui/CardEyebrow";
import NumberedRow from "@/components/ui/NumberedRow";

interface Props {
    chapter: {
        id: string;
        title: string;
        lectures: {
            id: string;
            title: string;
        }[];
    },
    index: number;
}

export default function ChapterCard({
    chapter,
    index,
}: Props) {
    return (
        <section id={chapter.id} className={`${accentCardClass} p-8`}>
            <AccentBar />

            <CardEyebrow
                left={`Chapter ${String(index + 1).padStart(2, "0")}`}
                right={`${chapter.lectures.length} Lectures`}
                accentLeft
                hoverRule
            />

            {/* Title */}
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                {chapter.title}
            </h3>

            {/* Lectures */}
            <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                {chapter.lectures.map((lec, i) => (
                    <NumberedRow key={lec.id} index={i}>
                        {lec.title}
                    </NumberedRow>
                ))}
            </ul>
        </section>
    );
}
