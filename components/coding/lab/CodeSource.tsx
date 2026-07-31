import { tokenizePython, type TokenKind } from "@/lib/syntax/python";

/**
 * Typography and box metrics for a block of source.
 *
 * `CodeEditor` lays a transparent textarea over a highlighted `<pre>`, and the
 * caret only lands on the right glyph if the two boxes are metrically
 * identical — so both must use exactly this, and nothing may be added to one
 * that changes the other's line box.
 */
export const CODE_BOX = "m-0 p-5 font-mono text-[13px] leading-relaxed";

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
 * Rendered on the server for static listings and re-rendered on every
 * keystroke behind the editor overlay in `CodeBlock` — the same tokens either
 * way, so a listing does not change color when you start editing it.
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
