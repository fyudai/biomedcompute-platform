/**
 * A small Python tokenizer for the Coding Lab's code listings.
 *
 * Why not a real highlighter (Shiki, Prism)? This one runs on the server, so
 * every listing is highlighted in the static HTML — readable before hydration
 * and with JavaScript off. Shiki would put a TextMate grammar plus an Oniguruma
 * wasm build on the client to reach the same place.
 *
 * The editing half is Monaco's (`lib/monaco/python.ts`), and the two share the
 * KEYWORDS and BUILTINS below rather than each carrying their own — which is
 * what stops a listing from changing color the moment the editor mounts over
 * it. This file is not extended to cover editing; it stays a server-side
 * renderer.
 *
 * Every listing in every lab is Python (`features/coding-content/**`), so a
 * single-grammar tokenizer covers the whole corpus. It is deliberately
 * approximate: this colors teaching code, it does not parse Python.
 *
 * Known simplification: an f-string's `{...}` interpolations are emitted as
 * plain text rather than tokenized as expressions — enough to separate them
 * from the surrounding literal, without a nested parser.
 */

export type TokenKind =
    | "comment"
    | "string"
    | "number"
    | "keyword"
    | "builtin"
    | "name"
    | "plain";

export interface Token {
    kind: TokenKind;
    text: string;
}

/**
 * The word lists, exported because `lib/monaco/python.ts` builds its Monarch
 * grammar from exactly these two Sets.
 *
 * One list, two consumers — the read-only renderer below and the editor — so a
 * listing cannot be highlighted one way in the static HTML and another way once
 * Monaco takes over it.
 */
export const KEYWORDS = new Set([
    "and", "as", "assert", "async", "await", "break", "class", "continue",
    "def", "del", "elif", "else", "except", "finally", "for", "from", "global",
    "if", "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass",
    "raise", "return", "try", "while", "with", "yield",
    // Constants read as keywords in every editor, and Python treats them as
    // reserved words too.
    "False", "None", "True",
]);

export const BUILTINS = new Set([
    "abs", "all", "any", "bool", "dict", "divmod", "enumerate", "filter",
    "float", "format", "frozenset", "getattr", "hasattr", "hash", "int",
    "isinstance", "issubclass", "iter", "len", "list", "map", "max", "min",
    "next", "object", "open", "ord", "pow", "print", "range", "repr",
    "reversed", "round", "set", "setattr", "sorted", "str", "sum", "tuple",
    "type", "zip",
    // Exceptions the labs raise or catch.
    "Exception", "IndexError", "KeyError", "NotImplementedError",
    "RuntimeError", "StopIteration", "TypeError", "ValueError",
    "ZeroDivisionError",
    // Not builtins, but conventional and worth setting apart from locals.
    "self", "cls",
]);

// Order matters: comments and strings must win over everything, and strings
// over numbers/identifiers so a prefix like the `f` in f"..." is consumed as
// part of the literal rather than read as a name.
//
// Numbered groups rather than named ones because tsconfig targets ES2017.
const COMMENT = 1;
const STRING = 2;
const NUMBER = 3;
const NAME = 4;

const TOKEN =
    /(#[^\n]*)|([rRbBuUfF]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?))|(\b(?:0[xXoObB][0-9a-fA-F_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?)\b)|([A-Za-z_]\w*)/g;

/** Splits an f-string so its `{...}` holes read as code, not as literal text. */
function splitInterpolations(text: string): Token[] {
    const tokens: Token[] = [];
    const HOLE = /\{\{|\}\}|\{[^{}]*\}/g;
    let cursor = 0;

    for (let hole = HOLE.exec(text); hole; hole = HOLE.exec(text)) {
        // `{{` and `}}` are escaped braces — literal text, not a hole.
        if (hole[0].length === 2) continue;
        if (hole.index > cursor) {
            tokens.push({ kind: "string", text: text.slice(cursor, hole.index) });
        }
        tokens.push({ kind: "plain", text: hole[0] });
        cursor = hole.index + hole[0].length;
    }

    if (cursor < text.length) {
        tokens.push({ kind: "string", text: text.slice(cursor) });
    }
    return tokens;
}

export function tokenizePython(source: string): Token[] {
    const tokens: Token[] = [];
    let cursor = 0;
    // `def` / `class` rename the identifier that follows them, so the name
    // being declared can be set apart from every other reference to it.
    let declaring = false;

    const push = (kind: TokenKind, text: string) => {
        if (text) tokens.push({ kind, text });
    };

    TOKEN.lastIndex = 0;
    for (let match = TOKEN.exec(source); match; match = TOKEN.exec(source)) {
        push("plain", source.slice(cursor, match.index));
        cursor = match.index + match[0].length;

        if (match[COMMENT] !== undefined) {
            push("comment", match[COMMENT]);
        } else if (match[STRING] !== undefined) {
            const literal = match[STRING];
            // Only an f-string has interpolations to pull out; the prefix may
            // be combined, as in rf"...".
            if (/^[rRbBuU]?[fF]/.test(literal)) {
                tokens.push(...splitInterpolations(literal));
            } else {
                push("string", literal);
            }
        } else if (match[NUMBER] !== undefined) {
            push("number", match[NUMBER]);
        } else {
            const word = match[NAME];
            if (declaring) {
                push("name", word);
                declaring = false;
            } else if (KEYWORDS.has(word)) {
                push("keyword", word);
                declaring = word === "def" || word === "class";
            } else if (BUILTINS.has(word)) {
                push("builtin", word);
            } else {
                push("plain", word);
            }
        }
    }

    push("plain", source.slice(cursor));
    return tokens;
}
