"use client";

import { useState } from "react";
import CodeBlock from "./CodeBlock";
import EditableSource from "./EditableSource";
import { usePythonRuntime } from "./PythonRuntime";
import type { CodeSample } from "@/features/coding-content/types";

const BUTTON =
    "rounded-full px-3 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40";

/** A listing the learner can execute and edit in place. */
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
    const isDirty = edited(sample.id);
    // Reading stays the default; the editor mounts read-only and unlocks once
    // the learner asks for it, or once they have already changed it.
    const isEditable = editing || isDirty;
    const canRun = ready && status === "idle";

    return (
        <CodeBlock
            {...sample}
            code={source}
            body={
                <EditableSource
                    code={source}
                    language={sample.language}
                    label={sample.caption}
                    editable={isEditable}
                    onChange={(next) => setSource(sample.id, next)}
                    // ⌘↵ from inside the editor is the Run button, and is
                    // ignored in exactly the cases where the button is disabled.
                    onRun={() => {
                        if (canRun) run(sample.id);
                    }}
                />
            }
            actions={
                <span className="flex items-center gap-1.5">
                    {isDirty && (
                        <button
                            type="button"
                            onClick={() => {
                                revertSource(sample.id);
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
