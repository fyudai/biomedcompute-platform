import type { ApproachStep } from "@/features/pillars/types";

interface Props {
    steps: ApproachStep[];
    heading?: string;
}

// The numbered "approach" step trio shared by every framework page.
export default function ApproachSection({
    steps,
    heading = "The approach",
}: Props) {
    return (
        <div className="mt-20">
            <h2 className="font-display text-2xl font-medium text-ink">
                {heading}
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
                {steps.map((step, index) => (
                    <div
                        key={step.title}
                        className="rounded-2xl border bg-card p-6"
                    >
                        <div className="text-sm font-semibold tabular-nums text-brand">
                            0{index + 1}
                        </div>
                        <h3 className="mt-3 text-lg font-semibold text-ink">
                            {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                            {step.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
