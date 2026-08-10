"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
    type ReactNode,
} from "react";
import {
    PYODIDE_INDEX_URL,
    PYODIDE_WORKER_URL,
    type ResultMessage,
    type WorkerMessage,
    type WorkerRequest,
} from "@/lib/pyodide/runtime";
import type { CodeSample } from "@/features/coding-content/types";

/* -------------------------------------------------------------------------
   One interpreter per lab page, shared by every runnable listing in it.

   The provider owns the code as well as the runtime, because the two are
   coupled: a learner who edits listing 1 and then runs listing 3 must get
   their edit, not the authored original. `executedSource` records what was
   last successfully run for each listing, which answers both "has this
   dependency run yet?" and "has it changed since?" with one comparison.
   ------------------------------------------------------------------------- */

export interface RunResult {
    ok: boolean;
    output: string;
    error?: string;
    /** ids executed to satisfy `requires`, for the "also ran" note. */
    ranFirst: string[];
}

type Status = "idle" | "booting" | "running";

interface RuntimeValue {
    status: Status;
    /** The listing currently executing — the others keep their Run buttons. */
    activeId: string | null;
    /** False until mounted, and on browsers without Worker. */
    ready: boolean;
    results: Record<string, RunResult>;
    sources: Record<string, string>;
    edited: (id: string) => boolean;
    setSource: (id: string, code: string) => void;
    revertSource: (id: string) => void;
    run: (id: string) => void;
    cancel: () => void;
}

const RuntimeContext = createContext<RuntimeValue | null>(null);

/**
 * The key a listing's demo occupies in `sources`.
 *
 * The demo is authored inside `runnable`, but it is rendered as a second
 * editable surface with its own dirty state, so it needs an entry of its own.
 * Namespacing it off the listing's id keeps everything in one map — `setSource`,
 * `revertSource` and `edited` operate on a demo without knowing it is one — and
 * `::` cannot collide with an authored listing id.
 */
export const demoKey = (id: string) => `${id}::demo`;

export function usePythonRuntime() {
    const value = useContext(RuntimeContext);
    if (!value) {
        throw new Error("usePythonRuntime must be used inside PythonRuntime");
    }
    return value;
}

export default function PythonRuntime({
    samples,
    children,
}: {
    samples: CodeSample[];
    children: ReactNode;
}) {
    // Both surfaces of every listing: the definitions, and the demo underneath
    // them. Written as a loop rather than a `flatMap` so the entries stay
    // tuples rather than widening to string[].
    const authored = useMemo(() => {
        const entries: [string, string][] = [];
        for (const sample of samples) {
            entries.push([sample.id, sample.code]);
            if (sample.runnable?.demo) {
                entries.push([demoKey(sample.id), sample.runnable.demo]);
            }
        }
        return Object.fromEntries(entries);
    }, [samples]);
    const byId = useMemo(
        () => new Map(samples.map((s) => [s.id, s])),
        [samples],
    );

    const [sources, setSources] = useState<Record<string, string>>(authored);
    const [results, setResults] = useState<Record<string, RunResult>>({});
    const [status, setStatus] = useState<Status>("idle");
    const [activeId, setActiveId] = useState<string | null>(null);

    // Server render and first client render must agree, so the buttons start
    // disabled and unlock on hydration. useSyncExternalStore gives that
    // without a setState-in-effect cascade.
    const ready = useSyncExternalStore(
        () => () => {},
        () => typeof Worker !== "undefined",
        () => false,
    );

    const workerRef = useRef<Worker | null>(null);
    const pending = useRef(new Map<number, (m: ResultMessage) => void>());
    const nextId = useRef(0);
    // What is currently defined in the interpreter, and from which source.
    // Cleared whenever the worker is torn down, because the namespace goes
    // with it.
    const executedSource = useRef(new Map<string, string>());
    // Bumped on every teardown. A `run` loop that was in flight when the
    // interpreter went away compares against its captured value and abandons,
    // so a cancelled run can never write results or reset the status of the
    // run that replaced it.
    const generation = useRef(0);

    /**
     * Drop the interpreter. The namespace dies with it, so what we believe is
     * defined has to be forgotten too. Does not touch `pending`: callers decide
     * whether in-flight requests are failures to report or runs to abandon.
     */
    const discardWorker = useCallback(() => {
        workerRef.current?.terminate();
        workerRef.current = null;
        executedSource.current.clear();
    }, []);

    /** Discard the interpreter *and* abandon whatever was running on it. */
    const teardown = useCallback(() => {
        discardWorker();
        generation.current += 1;

        // Settle anything in flight rather than dropping the resolvers: an
        // unresolved promise would park its `run` loop forever. The generation
        // bump above is what stops those loops from writing stale results.
        for (const [id, resolve] of pending.current) {
            resolve({ id, type: "result", ok: false, output: "" });
        }
        pending.current.clear();
    }, [discardWorker]);

    // The worker is created lazily on the first run, so this effect exists
    // only to tear one down if the learner navigates away mid-execution.
    useEffect(() => () => teardown(), [teardown]);

    const send = useCallback(
        (request: Omit<WorkerRequest, "id">) =>
            new Promise<ResultMessage>((resolve) => {
                if (!workerRef.current) {
                    const worker = new Worker(PYODIDE_WORKER_URL, {
                        type: "module",
                    });
                    worker.onmessage = ({
                        data,
                    }: MessageEvent<WorkerMessage>) => {
                        if (data.type === "booting") {
                            setStatus("booting");
                            return;
                        }
                        const resolver = pending.current.get(data.id);
                        pending.current.delete(data.id);
                        resolver?.(data);
                    };
                    worker.onerror = (event) => {
                        // A worker-level failure (asset 404, module workers
                        // unsupported) produces no message, so settle every
                        // in-flight request by hand — and report it rather
                        // than abandoning it, or the learner is left watching
                        // a spinner that never resolves.
                        const message =
                            event.message ||
                            "The Python runtime failed to start.";
                        for (const [id, resolver] of pending.current) {
                            resolver({
                                id,
                                type: "result",
                                ok: false,
                                output: "",
                                error: message,
                            });
                        }
                        pending.current.clear();
                        discardWorker();
                    };
                    workerRef.current = worker;
                }

                const id = nextId.current++;
                pending.current.set(id, resolve);
                workerRef.current.postMessage({
                    ...request,
                    id,
                } as WorkerRequest);
            }),
        [discardWorker],
    );

    const run = useCallback(
        async (id: string) => {
            const sample = byId.get(id);
            if (!sample?.runnable || status !== "idle") return;

            const gen = generation.current;
            setActiveId(id);

            // Dependencies first — but only those missing from the namespace
            // or changed since they last ran.
            const ranFirst: string[] = [];
            for (const requiredId of sample.runnable.requires ?? []) {
                const code = sources[requiredId];
                if (code === undefined) continue;
                if (executedSource.current.get(requiredId) === code) continue;
                ranFirst.push(requiredId);
            }

            const chain = [...ranFirst, id];
            let last: ResultMessage | null = null;

            for (const stepId of chain) {
                const isTarget = stepId === id;
                // From `sources`, not from the authored sample: the demo is a
                // pane the learner can edit, and a run has to execute what is
                // on screen.
                const demo = sources[demoKey(stepId)];
                // A dependency contributes definitions only. The demo belongs
                // to the listing the learner actually clicked.
                const code =
                    isTarget && demo
                        ? `${sources[stepId]}\n\n${demo}`
                        : sources[stepId];

                // No worker yet means this request pays the boot cost; say so
                // up front rather than after the worker gets around to
                // reporting it.
                setStatus(workerRef.current ? "running" : "booting");
                last = await send({
                    type: "run",
                    code,
                    filename: `${stepId}.py`,
                    indexURL: PYODIDE_INDEX_URL,
                });

                // Cancelled (or unmounted) while this step was running — the
                // interpreter and the result both belong to a past life.
                if (generation.current !== gen) return;

                if (!last.ok) break;
                executedSource.current.set(stepId, sources[stepId]);
            }

            const settled = last;
            if (settled) {
                setResults((prev) => ({
                    ...prev,
                    [id]: {
                        ok: settled.ok,
                        output: settled.output,
                        error: settled.error,
                        ranFirst,
                    },
                }));
            }
            setStatus("idle");
            setActiveId(null);
        },
        [byId, send, sources, status],
    );

    const cancel = useCallback(() => {
        teardown();
        if (activeId) {
            setResults((prev) => ({
                ...prev,
                [activeId]: {
                    ok: false,
                    output: "",
                    error: "Stopped. The interpreter was reset — the next run starts it again.",
                    ranFirst: [],
                },
            }));
        }
        setStatus("idle");
        setActiveId(null);
    }, [activeId, teardown]);

    const value = useMemo<RuntimeValue>(
        () => ({
            status,
            activeId,
            ready,
            results,
            sources,
            edited: (id) => sources[id] !== authored[id],
            setSource: (id, code) =>
                setSources((prev) => ({ ...prev, [id]: code })),
            revertSource: (id) =>
                setSources((prev) => ({ ...prev, [id]: authored[id] })),
            run: (id) => {
                void run(id);
            },
            cancel,
        }),
        [activeId, authored, cancel, ready, results, run, sources, status],
    );

    return (
        <RuntimeContext.Provider value={value}>
            {children}
        </RuntimeContext.Provider>
    );
}
