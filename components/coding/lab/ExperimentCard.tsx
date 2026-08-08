import ContentSection from "@/components/ui/ContentSection";
import { MinorHeader } from "@/components/ui/primitives";
import InteractiveWidget from "./InteractiveWidget";
import type { InteractiveSpec } from "@/features/coding-content/types";

interface Props {
    index: number;
    experiment?: InteractiveSpec;
    /** `<domain>/<lab>` — how the widget finds its experiment module. */
    labKey: string;
}

const KIND_LABEL: Record<string, string> = {
    slider: "Slider",
    dropdown: "Dropdown",
    checkbox: "Toggle",
    generator: "Generator",
};

// Section 7 — the Explore stage.
//
// A spec is authored long before its widget: 23 of the 25 labs are `planned`
// and render as a description of the controls and plots they will have. The two
// that are `live` render the widget instead, which is the same spec with
// machine-readable bounds on its controls and a module behind it.
export default function ExperimentCard({ index, experiment, labKey }: Props) {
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
            {experiment && !planned && (
                <InteractiveWidget labKey={labKey} spec={experiment} />
            )}

            {experiment && planned && (
                <>
                    <p className="mt-6 rounded-xl border border-dashed border-hairline px-5 py-4 text-sm leading-relaxed text-muted">
                        The controls and plots below are specified but not yet
                        executable. This is what the widget will do once this
                        lab&rsquo;s experiment module is authored.
                    </p>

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
