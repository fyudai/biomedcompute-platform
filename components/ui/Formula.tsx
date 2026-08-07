import "katex/dist/katex.min.css";
import katex from "katex";

/**
 * Mathematical notation, rendered to static HTML on the server.
 *
 * KaTeX runs at build time — `renderToString` produces spans and MathML that
 * go straight into the prerendered page, so a lecture costs no JavaScript to
 * read. Only the stylesheet and the font subsets it references ship to the
 * browser, and the import lives here rather than in `globals.css` so pages
 * with no mathematics on them never request either.
 *
 * `throwOnError` is deliberately on. Malformed LaTeX would otherwise render as
 * red error text in the middle of a lecture; instead it fails the build, and
 * `tests/content.test.ts` renders every formula in the registry so it fails
 * `npm test` first. Same instinct as the rest of the checker: authoring
 * mistakes should be loud and early.
 *
 * `dangerouslySetInnerHTML` is safe here in the way it usually is not: the
 * input is LaTeX authored in this repository, never user input, and KaTeX
 * escapes what it emits.
 */
export default function Formula({
    tex,
    display = false,
}: {
    tex: string;
    /** Centred on its own line, rather than inline in a sentence. */
    display?: boolean;
}) {
    const html = katex.renderToString(tex, {
        displayMode: display,
        throwOnError: true,
    });

    if (!display) {
        return <span dangerouslySetInnerHTML={{ __html: html }} />;
    }

    // A long equation scrolls inside its own box. Without this it would widen
    // the grid column and push the whole page into horizontal scroll — the
    // same failure `min-w-0` guards against in SidebarLayout.
    return (
        <div className="my-4 overflow-x-auto py-1 text-ink">
            <span dangerouslySetInnerHTML={{ __html: html }} />
        </div>
    );
}
