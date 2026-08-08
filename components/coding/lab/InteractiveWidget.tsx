"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FigureView from "@/components/ui/figure";
import {
    EXPERIMENTS,
    initialParams,
    type ExperimentModule,
    type ExperimentParams,
    type ExperimentResult,
} from "@/features/coding-content/experiment";
import type { InteractiveControl, InteractiveSpec } from "@/features/coding-content/types";

/**
 * The Explore stage: controls on the left of a recompute, figures on the right.
 *
 * **Why this measures itself instead of declaring a worker.** The roadmap's 4d
 * entry said expensive controls belong in a Web Worker behind a commit button.
 * The measurement that settled Q7 says otherwise for the labs that exist: the
 * PCA widget's worst case, at its capped 120 features, is ~85 ms — long enough
 * to drop frames on a drag, nowhere near long enough to justify a worker, a
 * serialization protocol, and a second build path for the experiment modules.
 *
 * So the widget times its own first `run()`. Under the budget it recomputes as
 * you drag; over it, it switches that lab to commit mode and waits for Update.
 * The threshold is measured on the learner's machine rather than guessed on
 * ours, which is strictly better than a flag an author has to set correctly. If
 * a future lab lands genuinely far over the line, a worker becomes worth it and
 * this is where it goes.
 */

/** Over this, a recompute is not something to do on every pointer-move. */
const DRAG_BUDGET_MS = 50;

export default function InteractiveWidget({
    labKey,
    spec,
}: {
    labKey: string;
    spec: InteractiveSpec;
}) {
    const [params, setParams] = useState<ExperimentParams>(() =>
        initialParams(spec.controls),
    );
    const [seed, setSeed] = useState(1);
    const [result, setResult] = useState<ExperimentResult | null>(null);
    const [failed, setFailed] = useState<string | null>(null);
    // Set once the first run is timed; sticky, because a lab that is expensive
    // once is expensive every time.
    const [commitMode, setCommitMode] = useState(false);
    const [stale, setStale] = useState(false);

    const experiment = useRef<ExperimentModule | null>(null);
    // A drag fires `onChange` per pixel. Without coalescing, sweeping the PCA
    // lab's feature slider from 24 to 120 would queue ~96 recomputes, each
    // slower than the last, and the last one is the only one anybody sees.
    const queued = useRef<{ params: ExperimentParams; seed: number } | null>(null);
    const frame = useRef<number | null>(null);

    const compute = useCallback((next: ExperimentParams, nextSeed: number) => {
        const runner = experiment.current;
        if (!runner) return;
        try {
            const started = performance.now();
            const computed = runner.run(next, nextSeed);
            const elapsed = performance.now() - started;
            if (elapsed > DRAG_BUDGET_MS) setCommitMode(true);
            setResult(computed);
            setStale(false);
            setFailed(null);
        } catch (error) {
            // A widget that throws should say so rather than leaving the last
            // good figures on screen, which would read as "this parameter did
            // nothing" instead of "this parameter broke".
            setFailed(error instanceof Error ? error.message : String(error));
        }
    }, []);

    // Derived, not stored: whether a lab has a module registered is a fact
    // about `labKey`, so it is read during render rather than discovered in an
    // effect and written back as state.
    const load = EXPERIMENTS[labKey];

    // The module is fetched on mount rather than with the page: it is the only
    // part of a lab that a reader who never touches a slider does not need.
    useEffect(() => {
        if (!load) return;
        let cancelled = false;

        void load().then(
            (loaded) => {
                if (cancelled) return;
                experiment.current = loaded;
                compute(initialParams(spec.controls), 1);
            },
            (error: unknown) => {
                if (!cancelled) {
                    setFailed(
                        error instanceof Error ? error.message : String(error),
                    );
                }
            },
        );

        return () => {
            cancelled = true;
        };
    }, [load, spec.controls, compute]);

    /** At most one recompute per frame, always with the newest parameters. */
    const schedule = useCallback(
        (next: ExperimentParams, nextSeed: number) => {
            queued.current = { params: next, seed: nextSeed };
            if (frame.current !== null) return;
            frame.current = requestAnimationFrame(() => {
                frame.current = null;
                const pending = queued.current;
                queued.current = null;
                if (pending) compute(pending.params, pending.seed);
            });
        },
        [compute],
    );

    useEffect(
        () => () => {
            if (frame.current !== null) cancelAnimationFrame(frame.current);
        },
        [],
    );

    const change = (id: string, value: number | string | boolean) => {
        const next = { ...params, [id]: value };
        setParams(next);
        if (commitMode) setStale(true);
        else schedule(next, seed);
    };

    const redraw = () => {
        const next = seed + 1;
        setSeed(next);
        // An explicit action, so it recomputes even in commit mode — pressing a
        // button and having nothing happen until you press a second button is
        // not a mode, it is a bug.
        compute(params, next);
    };

    const apply = () => compute(params, seed);

    return (
        <div className="mt-8">
            {/* Controls */}
            <div className="rounded-xl border border-hairline p-5">
                <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {spec.controls.map((control) => (
                        <Control
                            key={control.id}
                            control={control}
                            value={params[control.id]}
                            onChange={(value) => change(control.id, value)}
                            onRedraw={redraw}
                        />
                    ))}
                </div>

                {commitMode && (
                    <div className="mt-5 flex items-center gap-3 border-t border-hairline pt-4">
                        <button
                            type="button"
                            onClick={apply}
                            disabled={!stale}
                            className="rounded-full bg-brand px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-strong disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Update
                        </button>
                        <p className="text-xs text-muted">
                            {stale
                                ? "Parameters changed — update to recompute."
                                : "This lab recomputes on demand: it is too heavy to redraw while you drag."}
                        </p>
                    </div>
                )}
            </div>

            {!load && (
                <p className="mt-4 rounded-xl border border-danger/40 px-5 py-4 text-sm text-danger">
                    No experiment module is registered for &ldquo;{labKey}&rdquo;.
                </p>
            )}

            {failed && (
                <p className="mt-4 rounded-xl border border-danger/40 px-5 py-4 text-sm text-danger">
                    The experiment could not run: {failed}
                </p>
            )}

            {/* Readouts */}
            {result && result.readouts.length > 0 && (
                <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {result.readouts.map((readout) => (
                        <div
                            key={readout.label}
                            className="rounded-xl border border-hairline px-4 py-3"
                        >
                            <dt className="text-xs uppercase tracking-[0.14em] text-faint">
                                {readout.label}
                            </dt>
                            <dd className="mt-1 font-mono text-sm text-ink tabular-nums">
                                {readout.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            )}

            {/* Figures */}
            <div className={stale ? "opacity-50 transition-opacity" : undefined}>
                {result?.figures.map((figure, index) => (
                    <FigureView
                        key={index}
                        id={`${labKey.replace(/\W+/g, "-")}-experiment-${index}`}
                        spec={figure}
                    />
                ))}
            </div>

            {!result && !failed && load && (
                <p className="mt-6 text-sm text-muted">Loading the experiment…</p>
            )}
        </div>
    );
}

function Control({
    control,
    value,
    onChange,
    onRedraw,
}: {
    control: InteractiveControl;
    value: number | string | boolean | undefined;
    onChange: (value: number | string | boolean) => void;
    onRedraw: () => void;
}) {
    const label = (
        <span className="text-sm font-medium text-ink">{control.label}</span>
    );

    if (control.kind === "generator") {
        return (
            <div>
                <button
                    type="button"
                    onClick={onRedraw}
                    className="rounded-full border border-hairline px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand"
                >
                    {control.label}
                </button>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                    {control.description}
                </p>
            </div>
        );
    }

    if (control.kind === "checkbox") {
        return (
            <div>
                <label className="flex items-center gap-2.5">
                    <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(event) => onChange(event.target.checked)}
                        className="h-4 w-4 accent-[var(--brand)]"
                    />
                    {label}
                </label>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                    {control.description}
                </p>
            </div>
        );
    }

    if (control.kind === "dropdown") {
        return (
            <div>
                <label className="block">
                    {label}
                    <select
                        value={String(value ?? "")}
                        onChange={(event) => onChange(event.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-hairline bg-card px-3 py-1.5 text-sm text-ink"
                    >
                        {(control.options ?? []).map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                    {control.description}
                </p>
            </div>
        );
    }

    // Slider. A logarithmic one moves in log space and reports the exponent's
    // value, so the travel is spent where the behaviour changes.
    const min = control.min ?? 0;
    const max = control.max ?? 1;
    const current = Number(value ?? min);
    const log = control.logarithmic === true;

    const toSlider = (v: number) => (log ? Math.log10(v) : v);
    const fromSlider = (v: number) => (log ? 10 ** v : v);
    const step = log ? 0.01 : (control.step ?? 1);

    return (
        <div>
            <label className="block">
                <span className="flex items-baseline justify-between gap-3">
                    {label}
                    <span className="font-mono text-xs text-brand tabular-nums">
                        {format(current, step, log)}
                    </span>
                </span>
                <input
                    type="range"
                    min={toSlider(min)}
                    max={toSlider(max)}
                    step={step}
                    value={toSlider(current)}
                    onChange={(event) => {
                        const raw = fromSlider(Number(event.target.value));
                        // A log slider lands on 3162.27…; the value a learner
                        // reads and the value computed should be the same one.
                        onChange(log ? Math.round(raw) : raw);
                    }}
                    className="mt-1.5 w-full accent-[var(--brand)]"
                />
            </label>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
                {control.description}
            </p>
        </div>
    );
}

/** Enough decimals to show the step moving, and no more. */
function format(value: number, step: number, log: boolean): string {
    if (log || Number.isInteger(step)) return Math.round(value).toLocaleString();
    const decimals = Math.max(0, -Math.floor(Math.log10(step)));
    return value.toFixed(Math.min(decimals, 4));
}
