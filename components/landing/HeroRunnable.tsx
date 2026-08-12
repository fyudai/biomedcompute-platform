"use client";

import { useState } from "react";

import CodeBlock from "@/components/coding/lab/CodeBlock";
import { SourceBox } from "@/components/coding/lab/CodeSource";
import EditableSource from "@/components/coding/lab/EditableSource";
import { demoKey, usePythonRuntime } from "@/components/coding/lab/PythonRuntime";
import type { CodeSample } from "@/features/coding-content/types";

const BUTTON =
    "rounded-full px-3 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/**
 * The landing page's runnable listing.
 *
 * This is `RunnableCode` with one deliberate difference: **the editor does not
 * mount until it is asked for.** `EditableSource` loads Monaco when a listing
 * scrolls into view, which is right on a lab page — a learner who opened a lab
 * came to edit it — and wrong here, because this listing is above the fold and
 * that policy would put 3.3 MB of editor on the critical path of every visit to
 * the front page, for a visitor who has not asked for anything yet.
 *
 * So the three costs are separated, and each is paid only on the click that
 * needs it:
 *
 * | Reading  | the server-rendered `<pre>` | no JavaScript at all |
 * | Run      | boots Pyodide in a worker  | on the first click   |
 * | Edit     | mounts Monaco              | on the first click   |
 *
 * Run deliberately does not require the editor. `PythonRuntime` executes what
 * is in its own state, which the `<pre>` renders and the editor merely writes
 * to — so pressing Run without ever pressing Edit never loads Monaco. That
 * property already existed; this component is what makes it reachable.
 */
export default function HeroRunnable({ sample }: { sample: CodeSample }) {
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

    const demoId = demoKey(sample.id);
    const demoSource = sources[demoId];

    const isDirty = edited(sample.id) || (demoSource !== undefined && edited(demoId));
    const canRun = ready && status === "idle";

    const runFromEditor = () => {
        if (canRun) run(sample.id);
    };

    return (
        <CodeBlock
            {...sample}
            code={source}
            // The explanation belongs to the lab, where there is room to read
            // it. Here the listing is the argument.
            explanation={undefined}
            body={
                <>
                    {editing ? (
                        <EditableSource
                            code={source}
                            language={sample.language}
                            label={sample.caption}
                            editable
                            onChange={(next) => setSource(sample.id, next)}
                            onRun={runFromEditor}
                        />
                    ) : (
                        <SourceBox code={source} language={sample.language} />
                    )}

                    {demoSource !== undefined && (
                        <>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-hairline bg-brand-soft/20 px-5 py-2">
                                <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                                    Try it
                                </span>
                                <span className="min-w-0 flex-1 text-xs text-faint">
                                    Runs after the listing above.
                                </span>
                            </div>
                            {editing ? (
                                <EditableSource
                                    code={demoSource}
                                    language={sample.language}
                                    label={`${sample.caption} — try it`}
                                    editable
                                    onChange={(next) => setSource(demoId, next)}
                                    onRun={runFromEditor}
                                />
                            ) : (
                                <SourceBox
                                    code={demoSource}
                                    language={sample.language}
                                />
                            )}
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

                    {!editing && (
                        <button
                            type="button"
                            onClick={() => setEditing(true)}
                            disabled={!ready}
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
                            <p className="text-sm text-muted">
                                <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-brand align-middle" />
                                {status === "booting"
                                    ? "Starting Python — this happens once, and takes a few seconds."
                                    : "Running…"}
                            </p>
                        ) : (
                            result && (
                                <>
                                    {result.output && (
                                        <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-body">
                                            {result.output}
                                        </pre>
                                    )}
                                    {result.ok && !result.output && (
                                        <p className="text-sm text-muted">
                                            Ran without error, and printed
                                            nothing.
                                        </p>
                                    )}
                                    {!result.ok && result.error && (
                                        <div
                                            className={
                                                result.output
                                                    ? "mt-3"
                                                    : undefined
                                            }
                                        >
                                            <p className="text-xs font-medium uppercase tracking-[0.14em] text-danger">
                                                Error
                                            </p>
                                            <pre className="mt-2 overflow-x-auto font-mono text-[13px] leading-relaxed text-danger">
                                                {result.error}
                                            </pre>
                                        </div>
                                    )}
                                </>
                            )
                        )}
                    </div>
                ) : undefined
            }
        />
    );
}
