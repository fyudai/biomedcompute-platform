import type { ReactNode } from "react";
import CodeSource, { CODE_BOX } from "./CodeSource";
import type { CodeSample } from "@/features/coding-content/types";

// The chrome around a code listing. The source itself is highlighted by
// `CodeSource` — no highlighting library, and nothing extra shipped to the
// client; see lib/syntax/python.ts for why.
//
// The slots let `RunnableCode` add a Run button, an output panel, and an
// editable source layer without restating any of this. A listing that is not
// runnable passes none of them and stays a server component.
interface Props extends CodeSample {
    /** Rendered at the right of the caption bar. */
    actions?: ReactNode;
    /** Replaces the read-only source — see `CodeEditor`. */
    body?: ReactNode;
    /** Rendered between the source and the explanation. */
    footer?: ReactNode;
}

export default function CodeBlock({
    caption,
    language,
    code,
    explanation,
    actions,
    body,
    footer,
}: Props) {
    return (
        <figure className="overflow-hidden rounded-xl border border-hairline">
            {/* Caption bar */}
            <figcaption className="flex items-center gap-3 border-b border-hairline bg-brand-soft/40 px-4 py-2.5">
                <span className="flex-1 text-sm font-medium text-ink">
                    {caption}
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
                    {language}
                </span>
                {actions}
            </figcaption>

            {/* Source */}
            {body ?? (
                <div className="overflow-x-auto">
                    <pre className={`${CODE_BOX} min-w-full text-body`}>
                        <code>
                            <CodeSource code={code} language={language} />
                        </code>
                    </pre>
                </div>
            )}

            {footer}

            {explanation && (
                <p className="border-t border-hairline px-5 py-3 text-sm leading-relaxed text-muted">
                    {explanation}
                </p>
            )}
        </figure>
    );
}
