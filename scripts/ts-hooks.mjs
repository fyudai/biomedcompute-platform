import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * A module-resolution hook that lets plain `node` load the project's content
 * modules the way the bundler does.
 *
 * Node 24 strips TypeScript types on its own, so the only thing standing
 * between `node --test` and `features/**` is *resolution*: the source is
 * written for a bundler, which means the `@/` tsconfig alias and extensionless
 * specifiers. Both are a few lines to translate, which is a much smaller
 * dependency than a test runner — the content checks in `tests/` need no
 * transform, no JSX, and no DOM.
 *
 * Registered by `scripts/register-ts.mjs`.
 */

const ROOT = new URL("../", import.meta.url);

// Tried in order against a specifier that has no extension of its own.
const CANDIDATES = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

export function resolve(specifier, context, nextResolve) {
    // "@/x" is the tsconfig path alias for the project root.
    const aliased = specifier.startsWith("@/")
        ? new URL(specifier.slice(2), ROOT).href
        : specifier;

    const isFilePath =
        aliased.startsWith("./") ||
        aliased.startsWith("../") ||
        aliased.startsWith("file:");

    if (isFilePath) {
        const base = aliased.startsWith("file:")
            ? new URL(aliased)
            : new URL(aliased, context.parentURL);

        for (const extension of CANDIDATES) {
            const candidate = new URL(base.href + extension);
            if (existsSync(fileURLToPath(candidate))) {
                return nextResolve(candidate.href, context);
            }
        }
    }

    return nextResolve(aliased, context);
}
