"use client";

import { useState } from "react";
import CodeBlock from "./CodeBlock";
import EditableSource from "./EditableSource";
import { demoKey, usePythonRuntime } from "./PythonRuntime";
import type { CodeSample } from "@/features/coding-content/types";

const BUTTON =
    "rounded-full px-3 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/**
 * A listing the learner can execute and edit in place — in two panes.
 *
 * The upper pane is the implementation. The lower one is its `demo`: the few
 * lines that actually call it, which is what produces everything in the output
 * panel. That demo used to be invisible — appended to the source at run time
 * and never rendered — which left the learner reading a table of numbers whose
 * columns, sample sizes and random seed were defined in code they could not
 * see, and able to edit the answer but not the question.
 *
 * **Two panes rather than one merged listing.** `PythonRuntime` runs a
 * dependency for its definitions only and appends the demo of the listing that
 * was actually clicked; merging them would make running listing 3 replay
 * listings 1 and 2's output as well.
 *
 * **The demo pane is editable without pressing Edit.** Reading is the default
 * for an implementation, which is why the upper pane stays locked until asked.
 * The demo is the learner's own question put to it — there is nothing there to
 * protect, and gating it would keep half of the original problem.
 */
export default function RunnableCode({ sample }: { sample: CodeSample }) {
    const {
        status,
        activeId,
        ready,
        results,
        sources,
        edited,
        setSource,
        revertSource,
        run,
        cancel,
    } = usePythonRuntime();

    const [editing, setEditing] = useState(false);

    const source = sources[sample.id] ?? sample.code;
    const result = results[sample.id];
    const isActive = activeId === sample.id;

    // A listing without a demo already prints on its own — see `runsOnItsOwn`
    // in tests/content.test.ts — and gets no second pane.
    const demoId = demoKey(sample.id);
    const demoSource = sources[demoId];

    const listingDirty = edited(sample.id);
    const demoDirty = demoSource !== undefined && edited(demoId);
    // Revert restores the whole listing, so it appears for either pane.
    const isDirty = listingDirty || demoDirty;
    // Reading stays the default; the editor mounts read-only and unlocks once
    // the learner asks for it, or once they have already changed it.
    const isEditable = editing || listingDirty;
    const canRun = ready && status === "idle";

    // ⌘↵ from inside either editor is the Run button, and is ignored in exactly
    // the cases where the button is disabled.
    const runFromEditor = () => {
        if (canRun) run(sample.id);
    };

    return (
        <CodeBlock
            {...sample}
            code={source}
            body={
                <>
                    <EditableSource
                        code={source}
                        language={sample.language}
                        label={sample.caption}
                        editable={isEditable}
                        onChange={(next) => setSource(sample.id, next)}
                        onRun={runFromEditor}
                    />

                    {demoSource !== undefined && (
                        <>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-hairline bg-brand-soft/20 px-5 py-2">
                                <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                                    Try it
                                </span>
                                <span className="min-w-0 flex-1 text-xs text-faint">
                                    Runs after the listing above. Edit it to ask
                                    a different question.
                                </span>
                            </div>
                            <EditableSource
                                code={demoSource}
                                language={sample.language}
                                label={`${sample.caption} — try it`}
                                editable
                                onChange={(next) => setSource(demoId, next)}
                                onRun={runFromEditor}
                            />
                        </>
                    )}
                </>
            }
            actions={
                <span className="flex items-center gap-1.5">
                    {isDirty && (
                        <button
                            type="button"
                            onClick={() => {
                                revertSource(sample.id);
                                if (demoSource !== undefined) {
                                    revertSource(demoId);
                                }
                                setEditing(false);
                            }}
                            className={`${BUTTON} text-muted hover:text-ink`}
                        >
                            Revert
                        </button>
                    )}

                    {!isEditable && (
                        <button
                            type="button"
                            onClick={() => setEditing(true)}
                            className={`${BUTTON} text-muted hover:text-ink`}
                        >
                            Edit
                        </button>
                    )}

                    {isActive ? (
                        <button
                            type="button"
                            onClick={cancel}
                            className={`${BUTTON} border border-hairline text-ink hover:border-brand`}
                        >
                            Stop
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => run(sample.id)}
                            disabled={!canRun}
                            className={`${BUTTON} bg-brand text-white hover:bg-brand-strong`}
                        >
                            Run
                        </button>
                    )}
                </span>
            }
            footer={
                isActive || result ? (
                    <div className="border-t border-hairline px-5 py-4">
                        {isActive ? (
                            <Progress status={status} />
                        ) : (
                            result && <Result {...result} />
                        )}
                    </div>
                ) : undefined
            }
        />
    );
}

function Progress({ status }: { status: "idle" | "booting" | "running" }) {
    return (
        <p className="text-sm text-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-brand align-middle" />
            {status === "booting"
                ? "Starting Python — this happens once, and takes a few seconds."
                : "Running…"}
        </p>
    );
}

function Result({
    ok,
    output,
    error,
    ranFirst,
}: {
    ok: boolean;
    output: string;
    error?: string;
    ranFirst: string[];
}) {
    return (
        <>
            {ranFirst.length > 0 && (
                <p className="mb-3 text-xs text-faint">
                    Also ran {ranFirst.join(", ")} first — this listing builds
                    on them.
                </p>
            )}

            {output && (
                <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-body">
                    {output}
                </pre>
            )}

            {ok && !output && (
                <p className="text-sm text-muted">
                    Ran without error, and printed nothing.
                </p>
            )}

            {!ok && error && (
                <div className={output ? "mt-3" : undefined}>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-danger">
                        Error
                    </p>
                    <pre className="mt-2 overflow-x-auto font-mono text-[13px] leading-relaxed text-danger">
                        {error}
                    </pre>
                </div>
            )}
        </>
    );
}
