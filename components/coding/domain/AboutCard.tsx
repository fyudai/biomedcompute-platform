import type { CodingLab } from "@/features/coding-content/types";

interface Props {
    objective: string;
    labs: CodingLab[];
}

export default function AboutCard({ objective, labs }: Props) {
    const available = labs.filter((lab) => lab.status === "available").length;

    return (
        <div className="rounded-2xl border border-hairline bg-card p-6 shadow-sm sm:p-8">
            {/* Eyebrow */}
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                About this domain
            </span>

            {/* Objective — lead paragraph */}
            <p className="mt-4 text-lg leading-relaxed text-body">{objective}</p>

            {/* Labs */}
            <div className="mt-8">
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-faint">
                    <span className="tabular-nums">
                        {String(labs.length).padStart(2, "0")} Labs
                    </span>
                    <span className="h-px flex-1 bg-hairline" />
                    <span className="tabular-nums">
                        {available} available
                    </span>
                </div>

                <ul className="mt-2 divide-y divide-hairline">
                    {labs.map((lab, index) => (
                        <li key={lab.id}>
                            <a
                                href={`#${lab.id}`}
                                className="group/lab flex items-center gap-3 py-2.5 text-sm transition-colors"
                            >
                                <span className="w-6 shrink-0 tabular-nums text-xs font-semibold text-faint transition-colors group-hover/lab:text-brand">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="flex-1 text-body transition-colors group-hover/lab:text-brand">
                                    {lab.title}
                                </span>
                                {lab.status !== "available" && (
                                    <span className="text-xs uppercase tracking-[0.14em] text-faint">
                                        Planned
                                    </span>
                                )}
                                <span
                                    aria-hidden
                                    className="-translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/lab:translate-x-0 group-hover/lab:opacity-100"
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
