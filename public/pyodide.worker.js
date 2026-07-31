/**
 * Pyodide host for the Coding Lab.
 *
 * A module worker (`new Worker(url, { type: "module" })`), served as a static
 * file rather than bundled: `pyodide.mjs` resolves its own `.asm.mjs` / `.wasm`
 * / stdlib siblings relative to itself, which is far simpler to guarantee
 * outside the bundler's asset graph. The import is dynamic so the version-
 * pinned index URL stays single-sourced in `lib/pyodide/runtime.ts` rather than
 * being duplicated as a literal specifier here.
 *
 * Two properties the UI depends on:
 *
 *   1. ONE interpreter, ONE namespace, for the lifetime of the worker. The lab
 *      listings are cumulative — `plugin_entropy` calls `entropy` from the
 *      previous listing — so every snippet runs into the same globals.
 *   2. Nothing is loaded until the first `run`. Booting costs seconds and
 *      ~12 MB; it must never happen because a page merely rendered.
 *
 * Cancellation is by `worker.terminate()` on the main thread: Python holds the
 * only thread here, so a runaway loop cannot be interrupted cooperatively.
 *
 * Protocol mirrors `lib/pyodide/runtime.ts` — change both together.
 */

/** @type {Promise<any> | null} */
let interpreter = null;

/** Collected by the stdout/stderr handlers for the in-flight request. */
let buffer = [];

/**
 * Drops the frames belonging to Pyodide's own `eval_code_async` machinery.
 *
 * A learner whose function raised should see their listing and nothing else;
 * the interpreter's bootstrap frames are noise that reads like a bug in the
 * platform. Every internal frame lives in the zipped stdlib, so the path is a
 * reliable discriminator.
 */
function trimTraceback(message) {
    const lines = message.split("\n");
    const kept = [];
    let dropping = false;

    for (const line of lines) {
        const frame = line.match(/^\s+File "([^"]*)"/);
        if (frame) {
            dropping = frame[1].startsWith("/lib/python");
            if (!dropping) kept.push(line);
            continue;
        }
        // Continuation lines (source, carets) belong to the frame above.
        if (!dropping || !/^\s/.test(line)) kept.push(line);
    }

    return kept.join("\n");
}

async function boot(indexURL) {
    const { loadPyodide } = await import(indexURL + "pyodide.mjs");
    const pyodide = await loadPyodide({ indexURL });

    // Installed once, and write into whichever request is in flight; the main
    // thread serializes requests, so there is only ever one.
    pyodide.setStdout({ batched: (line) => buffer.push(line) });
    pyodide.setStderr({ batched: (line) => buffer.push(line) });

    return pyodide;
}

self.onmessage = async ({ data }) => {
    const { id, type } = data;
    if (type !== "run") return;

    try {
        if (!interpreter) {
            self.postMessage({ id, type: "booting" });
            interpreter = boot(data.indexURL);
        }
        const pyodide = await interpreter;

        buffer = [];
        await pyodide.runPythonAsync(data.code, { filename: data.filename });

        self.postMessage({
            id,
            type: "result",
            ok: true,
            output: buffer.join("\n"),
        });
    } catch (error) {
        // A failed boot must not poison every later request: if the promise we
        // are holding is the rejected one, drop it so the next run retries.
        if (interpreter) {
            const booted = await interpreter.then(
                () => true,
                () => false,
            );
            if (!booted) interpreter = null;
        }

        self.postMessage({
            id,
            type: "result",
            ok: false,
            output: buffer.join("\n"),
            // PythonError.message is the formatted traceback.
            error: error?.message
                ? trimTraceback(error.message)
                : String(error),
        });
    } finally {
        buffer = [];
    }
};
