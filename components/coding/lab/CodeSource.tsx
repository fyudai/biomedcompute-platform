import { tokenizePython, type TokenKind } from "@/lib/syntax/python";

/**
 * Typography and box metrics for a block of source.
 *
 * Shared by the read-only `<pre>` below and by Monaco, which takes the same
 * numbers as options rather than as CSS. They are not an alignment contract any
 * more — Monaco replaces the `<pre>` rather than sitting on top of it — but
 * they are still what makes the replacement invisible: a listing must not
 * change height or reflow at the moment the editor mounts over it.
 *
 * Hence `leading-[21px]` and not `leading-relaxed`: relaxed is 1.625, which at
 * 13px is 21.125px, and Monaco rounds line heights to whole pixels. An eighth
 * of a pixel per line is a two-pixel jump over a twenty-line listing.
 */
export const CODE_FONT_SIZE = 13;
export const CODE_LINE_HEIGHT = 21;
/** `p-5`, as a number, for the editor's `padding` option. */
export const CODE_PADDING = 20;
export const CODE_BOX = "m-0 p-5 font-mono text-[13px] leading-[21px]";

/** The height a listing of `code` occupies, in either surface. */
export function sourceHeight(code: string) {
    return code.split("\n").length * CODE_LINE_HEIGHT + CODE_PADDING * 2;
}

// Plain text for anything unrecognized, so an unhighlighted token still reads
// as code rather than disappearing.
const TOKEN_CLASS: Record<TokenKind, string> = {
    comment: "text-muted italic",
    string: "text-syntax-string",
    number: "text-syntax-number",
    keyword: "text-syntax-keyword",
    builtin: "text-syntax-builtin",
    name: "text-brand",
    plain: "",
};

/**
 * Syntax-highlighted source, with no chrome of its own.
 *
 * Always rendered on the server, including for listings Monaco later takes
 * over: that is what puts every listing in the static HTML, readable before
 * hydration and with JavaScript off. `lib/monaco/python.ts` highlights the same
 * words with the same colors, so the handover does not recolor anything.
 */
export default function CodeSource({
    code,
    language,
}: {
    code: string;
    language: string;
}) {
    if (language.toLowerCase() !== "python") return <>{code}</>;

    return (
        <>
            {tokenizePython(code).map((token, index) => {
                const className = TOKEN_CLASS[token.kind];
                return className ? (
                    // Tokens are positional, so the index is the only stable
                    // identity available — and the list is fully replaced on
                    // every edit anyway.
                    <span key={index} className={className}>
                        {token.text}
                    </span>
                ) : (
                    <span key={index}>{token.text}</span>
                );
            })}
        </>
    );
}

/**
 * The read-only listing, with its box.
 *
 * Extracted because two callers must render it byte for byte: `CodeBlock`, for
 * a listing that is not runnable, and `EditableSource`, which shows exactly
 * this until Monaco has loaded and then swaps it out.
 */
export function SourceBox({
    code,
    language,
}: {
    code: string;
    language: string;
}) {
    return (
        <div className="overflow-x-auto">
            <pre className={`${CODE_BOX} min-w-full text-body`}>
                <code>
                    <CodeSource code={code} language={language} />
                </code>
            </pre>
        </div>
    );
}
