/**
 * The editor's colors, taken from the same CSS variables as everything else.
 *
 * Monaco themes take literal hex — there is no way to hand it a `var(--ink)` —
 * so the palette has to be resolved off the document and handed over as
 * strings. That is the whole reason this file exists, and the reason it also
 * has to watch: `data-theme` / `data-mode` swap the variables underneath a
 * running editor, and a theme built from their old values would simply stay
 * wrong. 3 palettes × 2 modes are all generated from those variables; no hex is
 * written twice, here or in `app/globals.css`.
 *
 * The token → variable mapping below is the same one `CodeSource`'s
 * `TOKEN_CLASS` applies as Tailwind classes. That is what makes the swap from
 * the server-rendered `<pre>` to the editor invisible: same word lists (see
 * `lib/monaco/python.ts`), same colors.
 */
import type { Monaco } from "./editor";

export const MONACO_THEME = "biomedcompute";

/** Monarch token → the CSS variable `CodeSource` paints the same token with. */
const TOKEN_COLOR: Record<string, { variable: string; italic?: boolean }> = {
    comment: { variable: "--muted", italic: true },
    string: { variable: "--syntax-string" },
    number: { variable: "--syntax-number" },
    keyword: { variable: "--syntax-keyword" },
    builtin: { variable: "--syntax-builtin" },
    name: { variable: "--brand" },
};

/**
 * The palette every color below is drawn from, read once per repaint.
 *
 * Monaco's two color slots disagree on format — a `rules` entry wants
 * `RRGGBB`, a `colors` entry wants `#RRGGBB` — so both spellings come back
 * from one lookup.
 *
 * Both hex lengths are accepted because the browser hands them back either
 * way: `--card` is authored as `#ffffff` and computes to `#fff`. Reading only
 * the long form is not a loud failure, which is what makes it worth naming —
 * the variable is simply dropped, Monaco falls back to its own near-white, and
 * the listing changes shade by one part in 255 when the editor mounts. A
 * variable that resolves to neither (one renamed, or a palette that grew an
 * `oklch()`) is still dropped, deliberately: Monaco throws on a color it cannot
 * parse, and would take the whole editor down with it.
 */
function palette() {
    const styles = getComputedStyle(document.documentElement);

    return (variable: string) => {
        const value = styles.getPropertyValue(variable).trim();
        if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) return undefined;
        const rule =
            value.length === 4
                ? [...value.slice(1)].map((digit) => digit + digit).join("")
                : value.slice(1);
        return { rule, color: `#${rule}` };
    };
}

/** Spreads to `{ [key]: color }`, or to nothing if the variable did not resolve. */
function color(
    key: string,
    entry: { color: string } | undefined,
): Record<string, string> {
    return entry ? { [key]: entry.color } : {};
}

function buildTheme() {
    const read = palette();
    const dark = document.documentElement.getAttribute("data-mode") === "dark";

    // `--body`, not `--ink`: the read-only listing renders on `text-body`, and
    // the default token is every character the grammar does not classify.
    const body = read("--body");
    const brandSoft = read("--brand-soft");
    const hairline = read("--hairline");

    const rules = Object.entries(TOKEN_COLOR).flatMap(([token, spec]) => {
        const entry = read(spec.variable);
        if (!entry) return [];
        return [
            {
                token,
                foreground: entry.rule,
                ...(spec.italic && { fontStyle: "italic" }),
            },
        ];
    });

    return {
        // The base supplies what is not worth naming — widget borders,
        // scrollbar shadows — in the right direction for the mode.
        base: dark ? ("vs-dark" as const) : ("vs" as const),
        inherit: true,
        rules: [{ token: "", ...(body && { foreground: body.rule }) }, ...rules],
        colors: {
            ...color("editor.background", read("--card")),
            ...color("editor.foreground", body),
            ...color("editorCursor.foreground", read("--ink")),
            ...color("editor.selectionBackground", brandSoft),
            ...color("editor.inactiveSelectionBackground", brandSoft),
            ...color("editorBracketMatch.background", brandSoft),
            ...color("editorBracketMatch.border", read("--brand")),
            ...color("editorIndentGuide.background1", hairline),
            ...color("editorWhitespace.foreground", hairline),
            // The listing this replaces is a flat block of text on a card. A
            // current-line band and a focus ring would both be new furniture.
            "editor.lineHighlightBackground": "#00000000",
            "editor.lineHighlightBorder": "#00000000",
            focusBorder: "#00000000",
        },
    } satisfies Parameters<Monaco["editor"]["defineTheme"]>[1];
}

// The theme is Monaco-global — every editor on the page shares it — so this is
// installed once rather than once per listing.
let watching = false;

/**
 * Define the theme from the current palette, make it active, and keep it that
 * way across theme switches.
 *
 * Safe to call from every editor that mounts: redefining an active theme is how
 * Monaco is meant to be repainted, and only the first call installs the
 * observer. `data-theme` and `data-mode` are attribute swaps on `<html>`, which
 * is why this watches rather than subscribing to something.
 */
export function installTheme(monaco: Monaco) {
    const apply = () => {
        monaco.editor.defineTheme(MONACO_THEME, buildTheme());
        monaco.editor.setTheme(MONACO_THEME);
    };

    apply();

    if (watching) return;
    watching = true;

    // Never disconnected: it outlives any one listing, and the editor it
    // repaints lives as long as the page does.
    new MutationObserver(apply).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme", "data-mode"],
    });
}
