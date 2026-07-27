// The single source of truth for which Pyodide build the labs run on.
//
// This constant is duplicated nowhere: `scripts/sync-pyodide.mjs` reads it and
// refuses to run if it disagrees with the installed `pyodide` package, so an
// `npm update` that bumps the runtime fails the build loudly instead of
// silently serving a mismatched interpreter out of `public/`.
export const PYODIDE_VERSION = "314.0.3";

/**
 * Where the synced runtime is served from. Version-pinned so the whole
 * directory can be cached `immutable` — see the headers in `next.config.ts`.
 */
export const PYODIDE_INDEX_URL = `/pyodide/v${PYODIDE_VERSION}/`;

/**
 * The module worker that hosts the interpreter. Lives in `public/` so it is
 * served verbatim — it must load Pyodide's sibling assets by URL, not through
 * the bundler's asset graph. Construct it with `{ type: "module" }`.
 */
export const PYODIDE_WORKER_URL = "/pyodide.worker.js";

/* -------------------------------------------------------------------------
   Worker protocol.

   `public/pyodide.worker.js` is plain JavaScript — it cannot import these
   types, so they are a contract by convention. Keep the two files in sync.
   ------------------------------------------------------------------------- */

export interface RunRequest {
    id: number;
    type: "run";
    /** Python source to execute in the worker's shared namespace. */
    code: string;
    /** Shown in tracebacks; a name not wrapped in <> gets source lines. */
    filename: string;
    /** Passed to `loadPyodide` on the first request only. */
    indexURL: string;
}

// Resetting the namespace is `worker.terminate()` on the main thread rather
// than a message: Python holds the worker's only thread, so a request that is
// stuck in a loop would never be read.
export type WorkerRequest = RunRequest;

export interface BootingMessage {
    id: number;
    type: "booting";
}

export interface ResultMessage {
    id: number;
    type: "result";
    ok: boolean;
    /** Everything the snippet wrote to stdout and stderr, in order. */
    output: string;
    /** Formatted Python traceback when `ok` is false. */
    error?: string;
}

export type WorkerMessage = BootingMessage | ResultMessage;
