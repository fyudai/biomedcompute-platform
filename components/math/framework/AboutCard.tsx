interface Props {
    objective: string;
    units: {
        title: string;
        id: string;
    }[];
}

export default function AboutCard({
    objective,
    units,
}: Props) {
    return (
        <div className="rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8">
            {/* Eyebrow */}
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                About this class
            </span>

            {/* Objective — lead paragraph */}
            <p className="mt-4 text-lg leading-relaxed text-body">
                {objective}
            </p>

            {/* Units */}
            <div className="mt-8">
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                    <span className="tabular-nums">
                        {String(units.length).padStart(2, "0")} Units
                    </span>
                    <span className="h-px flex-1 bg-hairline" />
                </div>

                <ul className="mt-2 divide-y divide-hairline">
                    {units.map((unit, index) => (
                        <li key={unit.id}>
                            <a
                                href={`#${unit.id}`}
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
                                    ↓
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
