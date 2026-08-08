/**
 * The Python grammar the editable listings are highlighted with.
 *
 * Monaco ships a Python grammar in `basic-languages/`, and we do not use it.
 * Two reasons, and the second is the one that matters: `basic-languages` is not
 * reachable from the `vs/editor` entry (see `MONACO_ENTRY`), so pulling it in
 * would mean syncing more of `min/vs` than the editor itself needs — and its
 * token names are its own, so the same listing would be colored by two
 * unrelated word lists depending on whether the editor had mounted yet.
 *
 * KEYWORDS and BUILTINS below are imported from `lib/syntax/python.ts`, the
 * server-side renderer. One list, two consumers: what is a builtin in the
 * static HTML is a builtin in the editor, and adding a word to that file
 * changes both.
 */
import { BUILTINS, KEYWORDS } from "@/lib/syntax/python";
import type { Monaco } from "./editor";

/**
 * Our own id rather than "python", so this grammar can never be silently
 * replaced by, or silently replace, a stock one.
 */
export const PYTHON_LANGUAGE_ID = "lab-python";

/* -------------------------------------------------------------------------
   String literals.

   Python has eight of them once you cross single/triple quoting with the two
   quote characters and with the f prefix, and Monarch wants a state per
   closing delimiter. They differ in three bits, so they are generated from
   those three bits rather than written out eight times.

   `holes` is the f-string case: `lib/syntax/python.ts` emits a `{…}`
   interpolation as plain text so it reads as code inside the literal, and this
   does the same, which is the whole point of the two sharing a definition.
   ------------------------------------------------------------------------- */

type Rule = [RegExp, ...unknown[]];

function literalState({
    quote,
    block,
    holes,
}: {
    quote: '"' | "'";
    block: boolean;
    holes: boolean;
}): Rule[] {
    const close = block ? quote.repeat(3) : quote;

    return [
        // Everything that cannot end the literal or open a hole. Escapes are
        // colored as part of the literal, exactly as the server renderer does.
        [/[^\\'"{}]+/, "string"],
        [/\\./, "string"],
        [new RegExp(close), "string", "@pop"],
        ...(holes
            ? ([
                  // `{{` and `}}` are escaped braces — literal text, not a hole.
                  [/\{\{|\}\}/, "string"],
                  [/\{/, { token: "", next: "@hole" }],
              ] as Rule[])
            : []),
        // Any brace or quote left over did not close anything.
        [/["'{}]/, "string"],
    ];
}

/**
 * A Monarch grammar for the subset of Python the labs are written in.
 *
 * Deliberately approximate, in the same places and to the same degree as
 * `lib/syntax/python.ts`: this colors teaching code, it does not parse Python.
 */
function grammar() {
    return {
        defaultToken: "",
        // Left empty so token names reach the theme unchanged. Monarch
        // otherwise appends `.<languageId>`, which themes match by prefix
        // anyway — this just removes a step between the two files.
        tokenPostfix: "",
        keywords: [...KEYWORDS],
        builtins: [...BUILTINS],
        brackets: [
            { open: "{", close: "}", token: "delimiter.curly" },
            { open: "[", close: "]", token: "delimiter.square" },
            { open: "(", close: ")", token: "delimiter.parenthesis" },
        ],

        tokenizer: {
            root: [
                // `def` and `class` rename the identifier that follows them, so
                // the name being declared is set apart from every other
                // reference to it — the same rule, and the same token, as the
                // server renderer's `declaring` flag.
                [/\b(def|class)(\s+)([A-Za-z_]\w*)/, ["keyword", "white", "name"]],
                { include: "@whitespace" },
                { include: "@strings" },
                { include: "@numbers" },
                [
                    /[A-Za-z_]\w*/,
                    {
                        cases: {
                            "@keywords": "keyword",
                            "@builtins": "builtin",
                            "@default": "",
                        },
                    },
                ],
                [/[()[\]{}]/, "@brackets"],
                [/[<>=!+\-*/%&|^~,.:;@]/, ""],
            ],

            whitespace: [
                [/\s+/, "white"],
                [/#.*$/, "comment"],
            ],

            numbers: [
                [/0[xX][0-9a-fA-F_]+/, "number"],
                [/0[oO][0-7_]+/, "number"],
                [/0[bB][01_]+/, "number"],
                [/\d[\d_]*(\.\d[\d_]*)?([eE][+-]?\d+)?/, "number"],
            ],

            strings: [
                // Triple quotes before single ones, or `"""` would open — and
                // immediately close — an empty single-line literal.
                [/[rRbBuU]{0,2}[fF][rRbBuU]{0,2}"""/, "string", "@fBlockDouble"],
                [/[rRbBuU]{0,2}[fF][rRbBuU]{0,2}'''/, "string", "@fBlockSingle"],
                [/[rRbBuU]{0,2}"""/, "string", "@blockDouble"],
                [/[rRbBuU]{0,2}'''/, "string", "@blockSingle"],
                // An unterminated single-line literal ends at the newline, as
                // Python's does. Matched here rather than popped out of the
                // state below, so a stray quote cannot color the rest of the
                // listing as a string.
                [/[rRbBuUfF]{0,3}"([^"\\]|\\.)*$/, "string"],
                [/[rRbBuUfF]{0,3}'([^'\\]|\\.)*$/, "string"],
                [/[rRbBuU]{0,2}[fF][rRbBuU]{0,2}"/, "string", "@fLineDouble"],
                [/[rRbBuU]{0,2}[fF][rRbBuU]{0,2}'/, "string", "@fLineSingle"],
                [/[rRbBuU]{0,2}"/, "string", "@lineDouble"],
                [/[rRbBuU]{0,2}'/, "string", "@lineSingle"],
            ],

            lineDouble: literalState({ quote: '"', block: false, holes: false }),
            lineSingle: literalState({ quote: "'", block: false, holes: false }),
            blockDouble: literalState({ quote: '"', block: true, holes: false }),
            blockSingle: literalState({ quote: "'", block: true, holes: false }),
            fLineDouble: literalState({ quote: '"', block: false, holes: true }),
            fLineSingle: literalState({ quote: "'", block: false, holes: true }),
            fBlockDouble: literalState({ quote: '"', block: true, holes: true }),
            fBlockSingle: literalState({ quote: "'", block: true, holes: true }),

            // Inside an f-string's `{…}`. Emitted as plain text rather than
            // tokenized as an expression — enough to separate it from the
            // surrounding literal, without a nested parser. Same simplification,
            // and same known limit, as the server renderer.
            hole: [
                [/\}/, { token: "", next: "@pop" }],
                [/[^}]+/, ""],
            ],
        },
    };
}

/** Brackets, comments, auto-closing pairs, and the indent Python's `:` implies. */
function configuration(monaco: Monaco) {
    return {
        comments: { lineComment: "#" },
        brackets: [
            ["{", "}"],
            ["[", "]"],
            ["(", ")"],
        ] as [string, string][],
        autoClosingPairs: [
            { open: "{", close: "}" },
            { open: "[", close: "]" },
            { open: "(", close: ")" },
            { open: '"', close: '"', notIn: ["string"] },
            { open: "'", close: "'", notIn: ["string"] },
        ],
        surroundingPairs: [
            { open: "{", close: "}" },
            { open: "[", close: "]" },
            { open: "(", close: ")" },
            { open: '"', close: '"' },
            { open: "'", close: "'" },
        ],
        // Identifiers only. Monaco's default word pattern includes most
        // punctuation, which makes double-click select `x=1` rather than `x`.
        wordPattern: /[A-Za-z_]\w*/g,
        onEnterRules: [
            {
                // The one indentation rule Python actually states: a line that
                // ends in a colon opens a block.
                beforeText: /:\s*$/,
                action: { indentAction: monaco.languages.IndentAction.Indent },
            },
        ],
    };
}

// `loadMonaco()` is memoized per page load, so one flag is enough to keep the
// second listing to mount from re-registering the grammar over the first.
let registered = false;

/** Teach Monaco the one language this platform's listings are written in. */
export function registerPython(monaco: Monaco) {
    if (registered) return;
    registered = true;

    monaco.languages.register({ id: PYTHON_LANGUAGE_ID });
    monaco.languages.setMonarchTokensProvider(
        PYTHON_LANGUAGE_ID,
        // The grammar is plain data with regexes in it; Monarch's own type is
        // wider than what this builds, and asserting it here keeps the shape
        // above readable.
        grammar() as Parameters<typeof monaco.languages.setMonarchTokensProvider>[1],
    );
    monaco.languages.setLanguageConfiguration(
        PYTHON_LANGUAGE_ID,
        configuration(monaco),
    );
}
