// The single source of truth for which Monaco build the editable listings run
// on.
//
// Same shape and the same reason as `lib/pyodide/runtime.ts`: the browser needs
// the version to build the asset URLs, and `scripts/sync-monaco.mjs` reads this
// constant back and refuses to run if it disagrees with the installed
// `monaco-editor` package — so an `npm update` that bumps the editor fails the
// build loudly instead of 404-ing at runtime for whoever opens a lab next.
export const MONACO_VERSION = "0.56.0";

/**
 * Where the synced editor is served from. Version-pinned so the whole
 * directory can be cached `immutable` — see the headers in `next.config.ts`.
 */
export const MONACO_BASE_URL = `/monaco/v${MONACO_VERSION}/`;

/**
 * The AMD module id the loader resolves, and the root of what gets synced.
 *
 * `vs/editor` and *not* `vs/editor/editor.main`. The latter is the
 * batteries-included entry: it pulls the TypeScript, JSON, HTML and CSS
 * language services and their four web workers (~8 MB of worker alone) behind
 * it, and installs a `MonacoEnvironment` that routes to them. Every listing in
 * every lab is Python and we register that grammar ourselves, so none of it is
 * reachable — `vs/editor` is the core editor and nothing else.
 */
export const MONACO_ENTRY = "vs/editor";

/**
 * Monaco's stylesheet, which we link ourselves.
 *
 * `vs/editor/editor.main` appends this `<link>` as a side effect of loading;
 * `vs/editor` does not, which is part of what makes it the smaller entry. The
 * editor renders as unstyled overlapping text without it, so `loadMonaco()`
 * waits for it rather than racing the first paint against it.
 */
export const MONACO_STYLESHEET_URL = `${MONACO_BASE_URL}vs/editor/editor.main.css`;

/**
 * What `vs/editor` actually provides, narrowed to what this codebase uses.
 *
 * The types come from the ESM build's `editor.api` — the AMD entry has no
 * declarations of its own — so `Pick` is doing real work here: it keeps the
 * type from promising the language-service namespaces that only
 * `vs/editor/editor.main` exports.
 */
export type Monaco = Pick<
    typeof import("monaco-editor/editor/editor.api"),
    "editor" | "languages" | "KeyMod" | "KeyCode"
>;

/** The AMD loader `vs/loader.js` installs on `window`. */
interface AmdLoader {
    (modules: string[], onLoad: (module: Monaco) => void, onError?: (error: unknown) => void): void;
    config: (options: { paths: Record<string, string> }) => void;
}

declare global {
    interface Window {
        require?: AmdLoader;
    }
}

function loadScript(src: string) {
    return new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(script);
    });
}

function loadStylesheet(href: string) {
    return new Promise<void>((resolve, reject) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.onload = () => resolve();
        link.onerror = () => reject(new Error(`Failed to load ${href}`));
        document.head.appendChild(link);
    });
}

let loading: Promise<Monaco> | null = null;

/**
 * Load Monaco once per page, however many listings ask for it.
 *
 * Memoized on the promise rather than the result, so two listings that scroll
 * into view together share one download instead of racing two `<script>` tags
 * against each other. A failed load clears the memo, so a learner who lost the
 * network mid-fetch gets a real retry on the next Edit rather than a cached
 * rejection.
 */
export function loadMonaco(): Promise<Monaco> {
    loading ??= (async () => {
        await loadScript(`${MONACO_BASE_URL}vs/loader.js`);

        const amd = window.require;
        if (!amd) throw new Error("vs/loader.js did not install window.require");

        // Modules are defined under `vs/…` ids that mirror their paths, so the
        // one mapping is enough to resolve the whole graph — including the
        // `vs/assets/…` worker the editor resolves for itself at runtime.
        amd.config({ paths: { vs: `${MONACO_BASE_URL}vs` } });

        const [monaco] = await Promise.all([
            new Promise<Monaco>((resolve, reject) => {
                amd([MONACO_ENTRY], resolve, reject);
            }),
            loadStylesheet(MONACO_STYLESHEET_URL),
        ]);

        return monaco;
    })().catch((error: unknown) => {
        loading = null;
        throw error;
    });

    return loading;
}
