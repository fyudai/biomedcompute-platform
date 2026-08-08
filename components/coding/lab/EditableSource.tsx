"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { SourceBox, sourceHeight } from "./CodeSource";

// `ssr: false` from inside a Client Component, which is the only place this
// Next accepts it. The editor is ~3 MB served from `public/monaco/` — nothing
// about it should be in the bundle a learner downloads to *read* a lab.
const MonacoEditor = dynamic(() => import("./MonacoEditor"), { ssr: false });

/**
 * The source of a runnable listing, and the handover between its two surfaces.
 *
 * The server renders the highlighted `<pre>` — every listing is in the static
 * HTML, readable before hydration and with JavaScript off. Monaco is fetched
 * when the listing scrolls into view, or immediately if the learner presses
 * Edit first, and replaces the `<pre>` only once it has painted.
 *
 * Until then it is mounted but invisible, laid over the `<pre>` at `opacity-0`.
 * It needs real dimensions to measure a line of text, so it cannot be hidden
 * with `display: none` while it boots — and the `<pre>` is what should be on
 * screen in the meantime. Because the two agree on font, size and line height
 * (`CODE_BOX` and the constants beside it) and on how every word is colored
 * (`lib/monaco/python.ts` reads its word lists from `lib/syntax/python.ts`),
 * the moment they trade places is not visible.
 *
 * Note that Run does not need the editor at all: the runtime executes what is
 * in `PythonRuntime`'s state, which the `<pre>` renders and the editor writes
 * to. A learner who never edits never blocks on Monaco.
 */
export default function EditableSource({
    code,
    language,
    label,
    editable,
    onChange,
    onRun,
}: {
    code: string;
    language: string;
    label: string;
    /** False until the learner asks to edit; the editor mounts read-only. */
    editable: boolean;
    onChange: (next: string) => void;
    onRun: () => void;
}) {
    const [inView, setInView] = useState(false);
    const [ready, setReady] = useState(false);
    const box = useRef<HTMLDivElement>(null);

    // Derived rather than latched in an effect. `ready` is in the expression so
    // that an editor which has already taken over stays mounted even if Revert
    // clears `editable` under it.
    const mounted = inView || editable || ready;

    useEffect(() => {
        if (mounted) return;
        const element = box.current;
        if (!element || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setInView(true);
                }
            },
            // Roughly a screen ahead, so the handover has happened by the time
            // the listing is being read rather than while it is.
            { rootMargin: "400px" },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [mounted]);

    return (
        <div
            ref={box}
            className="relative"
            // Reserves the listing's height for the absolutely-positioned
            // editor before it has any of its own. Dropped once Monaco is in
            // flow, so deleting lines actually shrinks the box.
            style={ready ? undefined : { minHeight: sourceHeight(code) }}
        >
            {!ready && <SourceBox code={code} language={language} />}

            {mounted && (
                <MonacoEditor
                    value={code}
                    label={label}
                    readOnly={!editable}
                    onChange={onChange}
                    onRun={onRun}
                    onReady={() => setReady(true)}
                    className={ready ? undefined : "absolute inset-0 opacity-0"}
                />
            )}
        </div>
    );
}
