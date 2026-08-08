"use client";

import { useEffect, useRef } from "react";
import { CODE_FONT_SIZE, CODE_LINE_HEIGHT, CODE_PADDING } from "./CodeSource";
import { loadMonaco, type Monaco } from "@/lib/monaco/editor";
import { PYTHON_LANGUAGE_ID, registerPython } from "@/lib/monaco/python";
import { MONACO_THEME, installTheme } from "@/lib/monaco/theme";

type Editor = ReturnType<Monaco["editor"]["create"]>;

/**
 * Past this the listing scrolls instead of growing.
 *
 * Set against the corpus rather than picked: the longest authored listing is 78
 * lines, which is 1678px at `CODE_LINE_HEIGHT`, so nothing anyone has written
 * comes near this. That is the point — the `<pre>` this replaces shows the
 * whole listing, and an editor that turned a 78-line derivation into a
 * twenty-line porthole would be a worse way to read the same code. The cap is
 * only a guard against a learner pasting something enormous and pushing the Run
 * button off the screen.
 */
const MAX_HEIGHT = 2400;

/**
 * Monaco, mounted over one listing.
 *
 * Loaded through `next/dynamic` with `ssr: false` from `EditableSource`, which
 * is already a Client Component — `ssr: false` is rejected in a Server
 * Component in this Next (see `01-app/02-guides/lazy-loading.md` in
 * `node_modules/next/dist/docs/`).
 */
export default function MonacoEditor({
    value,
    label,
    readOnly,
    onChange,
    onRun,
    onReady,
    className,
}: {
    value: string;
    label: string;
    readOnly: boolean;
    onChange: (next: string) => void;
    onRun: () => void;
    /** Fired once the editor has painted, so the `<pre>` under it can go. */
    onReady: () => void;
    className?: string;
}) {
    const host = useRef<HTMLDivElement>(null);
    const editor = useRef<Editor | null>(null);

    // The editor is created once; props change on every render. This is what
    // the keybindings and the change listener read, so they act on current
    // props without the editor being torn down and rebuilt to deliver them.
    const latest = useRef({ readOnly, onChange, onRun, onReady });
    useEffect(() => {
        latest.current = { readOnly, onChange, onRun, onReady };
    });

    useEffect(() => {
        let disposed = false;

        void (async () => {
            const monaco = await loadMonaco();
            // Unmounted while the ~3 MB of editor was in flight.
            if (disposed || !host.current) return;

            registerPython(monaco);
            installTheme(monaco);

            const instance = monaco.editor.create(host.current, {
                value,
                language: PYTHON_LANGUAGE_ID,
                theme: MONACO_THEME,
                // Reading stays the default. `EditableSource` mounts the editor
                // early so the swap is over before anyone reaches for it, and
                // unlocks it on Edit.
                readOnly: latest.current.readOnly,
                ariaLabel: `${label} — editable source`,

                // Metrics, from the same constants as the `<pre>` this replaces
                // — including the font stack, which is read off the host rather
                // than restated here so `font-mono` stays the one definition.
                fontFamily: getComputedStyle(host.current).fontFamily,
                fontSize: CODE_FONT_SIZE,
                lineHeight: CODE_LINE_HEIGHT,
                padding: { top: CODE_PADDING, bottom: CODE_PADDING },
                lineDecorationsWidth: CODE_PADDING,

                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: "off",
                tabSize: 4,
                insertSpaces: true,
                // The corpus is authored at four spaces. Guessing per listing
                // would let a snippet that happens to open at two indent the
                // learner's next line differently from its neighbour.
                detectIndentation: false,

                // Chrome the read-only listing does not have, and does not
                // need: no line numbers, no minimap, no folding, no ruler.
                lineNumbers: "off",
                glyphMargin: false,
                folding: false,
                minimap: { enabled: false },
                overviewRulerLanes: 0,
                overviewRulerBorder: false,
                hideCursorInOverviewRuler: true,
                renderLineHighlight: "none",
                stickyScroll: { enabled: false },
                contextmenu: false,
                // Indentation is Python's block syntax, so the guides are
                // reading aid rather than decoration. They are drawn on
                // `--hairline` by lib/monaco/theme.ts.
                guides: { indentation: true, bracketPairs: false },
                bracketPairColorization: { enabled: false },

                // Without a language server these offer nothing but words
                // already on screen, which is actively misleading next to an
                // API the learner is meeting for the first time.
                quickSuggestions: false,
                suggestOnTriggerCharacters: false,
                wordBasedSuggestions: "off",
                parameterHints: { enabled: false },

                // The page scrolls through the listing rather than the listing
                // swallowing the wheel.
                scrollbar: { alwaysConsumeMouseWheel: false },
            });
            editor.current = instance;

            instance.onDidChangeModelContent(() => {
                latest.current.onChange(instance.getValue());
            });

            // The box is sized by its content, up to the cap — a listing should
            // not open with an empty half-screen under it.
            const fit = () => {
                if (!host.current) return;
                host.current.style.height = `${Math.min(instance.getContentHeight(), MAX_HEIGHT)}px`;
                instance.layout();
            };
            instance.onDidContentSizeChange(fit);
            fit();

            // Per-instance, and deliberately not `addCommand`. Standalone
            // editors created on the same page share one keybinding service, so
            // five listings registering ⌘↵ leaves five identical rules in it and
            // the resolver picks one — pressing ⌘↵ in listing 1 would run
            // whichever listing registered last. `onKeyDown` fires only for the
            // editor it belongs to, which is the property this needs.
            instance.onKeyDown((event) => {
                if (
                    event.keyCode === monaco.KeyCode.Enter &&
                    (event.metaKey || event.ctrlKey)
                ) {
                    // Stops Monaco's own ⌘↵ (`insertLineAfter`) from adding a
                    // blank line on the way past.
                    event.preventDefault();
                    event.stopPropagation();
                    latest.current.onRun();
                } else if (event.keyCode === monaco.KeyCode.Escape) {
                    // Escape leaves, so the editor is never a keyboard trap.
                    event.preventDefault();
                    event.stopPropagation();
                    (document.activeElement as HTMLElement | null)?.blur();
                }
            });

            latest.current.onReady();
        })();

        return () => {
            disposed = true;
            // The model is not disposed with the editor, so a lab page that is
            // navigated away from and back would otherwise leak one per listing.
            editor.current?.getModel()?.dispose();
            editor.current?.dispose();
            editor.current = null;
        };
        // Created once. `value` seeds it; the effect below carries later
        // changes, and re-running this on every keystroke would rebuild the
        // editor under the caret.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        const instance = editor.current;
        // Only when the value moved underneath us — a Revert, or a run that
        // rewrote the source. Writing back what the editor already holds would
        // reset the caret to the end on every keystroke.
        if (instance && instance.getValue() !== value) instance.setValue(value);
    }, [value]);

    useEffect(() => {
        editor.current?.updateOptions({ readOnly });
    }, [readOnly]);

    return <div ref={host} className={`font-mono ${className ?? ""}`} />;
}
