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
        <section
            id={chapter.id}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8 transition-all duration-300 hover:border-brand hover:shadow-lg hover:shadow-brand/5"
        >
            {/* Accent bar that fills in on hover */}
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />

            {/* Eyebrow */}
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                <span className="tabular-nums text-brand">
                    Chapter {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-hairline transition-colors duration-300 group-hover:bg-brand/40" />
                <span className="tabular-nums">
                    {chapter.lectures.length} Lectures
                </span>
            </div>

            {/* Title */}
            <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                {chapter.title}
            </h3>

            {/* Lectures */}
            <ul className="mt-6 divide-y divide-hairline border-t border-hairline">
                {chapter.lectures.map((lec, i) => (
                    <li key={lec.id} className="flex items-start gap-3 py-2.5 text-sm">
                        <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-body">
                            {lec.title}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
