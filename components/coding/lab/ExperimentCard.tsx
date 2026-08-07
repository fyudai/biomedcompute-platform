import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader } from "@/components/ui/primitives";
import type { InteractiveSpec } from "@/features/coding-content/types";

interface Props {
    index: number;
    experiment?: InteractiveSpec;
}

const KIND_LABEL: Record<string, string> = {
    slider: "Slider",
    dropdown: "Dropdown",
    checkbox: "Toggle",
    generator: "Generator",
};

// Section 7 — until the execution runtime ships (Phase 4 of the roadmap), the
// InteractiveSpec renders as a preview of the widget rather than the widget.
export default function ExperimentCard({ index, experiment }: Props) {
    const planned = experiment?.status === "planned";

    return (
        <ContentSection
            id="experiment"
            index={index}
            label="Interactive Experimentation"
            meta={planned ? "Runtime in development" : undefined}
            lead={experiment?.summary}
            authored={Boolean(experiment)}
        >
            {experiment && (
                <>
                    {planned && (
                        <p className="mt-6 rounded-xl border border-dashed border-hairline px-5 py-4 text-sm leading-relaxed text-muted">
                            The controls and plots below are specified but not yet
                            executable. This is what the widget will do once the
                            in-page execution runtime lands.
                        </p>
                    )}

                    {/* Controls */}
                    <div className="mt-8">
                        <MinorHeader
                            label="Controls"
                            trailing={`${experiment.controls.length}`}
                        />
                        <ul className="mt-3 space-y-3">
                            {experiment.controls.map((control) => (
                                <li
                                    key={control.id}
                                    className="rounded-xl border border-hairline p-4 transition-colors hover:border-brand"
                                >
                                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                        <span className="text-sm font-medium text-ink">
                                            {control.label}
                                        </span>
                                        <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
                                            {KIND_LABEL[control.kind] ?? control.kind}
                                        </span>
                                        {control.range && (
                                            <span className="font-mono text-xs text-faint">
                                                {control.range}
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {control.description}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Visualizations */}
                    <div className="mt-8">
                        <MinorHeader label="Visualizations" />
                        <ul className="mt-3 space-y-3">
                            {experiment.visualizations.map((visualization) => (
                                <li
                                    key={visualization.title}
                                    className="border-l-2 border-hairline pl-4 transition-colors hover:border-brand"
                                >
                                    <p className="text-sm font-medium text-ink">
                                        {visualization.title}
                                    </p>
                                    <p className="mt-1 text-sm leading-relaxed text-muted">
                                        {visualization.description}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Readouts */}
                    {experiment.readouts && (
                        <div className="mt-8">
                            <MinorHeader label="Readouts" />
                            <div className="mt-3 flex flex-wrap gap-2">
                                {experiment.readouts.map((readout) => (
                                    <span
                                        key={readout}
                                        className="rounded-full border border-hairline px-3 py-1 font-mono text-xs text-muted"
                                    >
                                        {readout}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </ContentSection>
    );
}
