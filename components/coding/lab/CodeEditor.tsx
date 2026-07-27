"use client";

import { useId, useRef } from "react";
import CodeSource, { CODE_BOX } from "./CodeSource";

const INDENT = "    ";

/**
 * An editable, syntax-highlighted source box.
 *
 * A textarea cannot render colored text, so this is the standard overlay: a
 * highlighted `<pre>` sizes the box and shows the code, and a transparent
 * textarea sits exactly on top holding the caret and the selection. The two
 * share `CODE_BOX` so their line boxes agree; neither wraps, and the textarea's
 * horizontal scroll is mirrored onto the `<pre>`.
 */
export default function CodeEditor({
    value,
    language,
    label,
    onChange,
}: {
    value: string;
    language: string;
    label: string;
    onChange: (next: string) => void;
}) {
    const input = useRef<HTMLTextAreaElement>(null);
    const mirror = useRef<HTMLPreElement>(null);
    // Several listings are editable at once, so the hint needs a unique id.
    const helpId = useId();

    const replaceSelection = (text: string) => {
        const el = input.current;
        if (!el) return;
        const { selectionStart, selectionEnd } = el;
        onChange(value.slice(0, selectionStart) + text + value.slice(selectionEnd));
        // The value lands on the next render, so the caret has to be restored
        // after it rather than in this handler.
        requestAnimationFrame(() => {
            const caret = selectionStart + text.length;
            el.setSelectionRange(caret, caret);
        });
    };

    return (
        <div className="relative">
            {/* The visible layer. Trailing newline so the box keeps a line of
                height for a caret sitting past the last character. */}
            <pre
                ref={mirror}
                aria-hidden
                className={`${CODE_BOX} overflow-hidden text-body`}
            >
                <CodeSource code={value} language={language} />
                {"\n"}
            </pre>

            <textarea
                ref={input}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onScroll={(event) => {
                    const el = mirror.current;
                    if (!el) return;
                    el.scrollLeft = event.currentTarget.scrollLeft;
                    el.scrollTop = event.currentTarget.scrollTop;
                }}
                onKeyDown={(event) => {
                    // Tab indents, as it would in an editor. Escape first
                    // blurs, so the field is never a keyboard trap.
                    if (event.key === "Tab") {
                        event.preventDefault();
                        replaceSelection(INDENT);
                    } else if (event.key === "Escape") {
                        event.currentTarget.blur();
                    }
                }}
                wrap="off"
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                aria-label={`${label} — editable source`}
                aria-describedby={helpId}
                className={`${CODE_BOX} absolute inset-0 resize-none overflow-auto whitespace-pre bg-transparent text-transparent caret-ink outline-none`}
            />
            <p id={helpId} className="sr-only">
                Press Tab to indent, Escape to leave the editor.
            </p>
        </div>
    );
}
