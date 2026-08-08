/**
 * Copies the part of the Monaco editor the labs actually reach into
 * `public/monaco/v<version>/`.
 *
 * Same treatment as `scripts/sync-pyodide.mjs`, for the same reasons: too big
 * to commit, already pinned by package-lock.json, so `public/monaco/` is
 * gitignored and rebuilt from node_modules by `predev` / `prebuild`. The
 * version lives in `lib/monaco/editor.ts` because the browser needs it to build
 * the asset URLs, and this script asserts the two agree.
 *
 * What it does *not* do is copy `min/vs` wholesale. That directory is ~40 MB:
 * every basic-languages grammar, and four language-service workers of which
 * `ts.worker` alone is 7 MB. None of it is reachable from `vs/editor` (see
 * MONACO_ENTRY), so none of it ships.
 *
 * The subset is computed rather than listed. Monaco's AMD build content-hashes
 * its chunk names — `editor-KLE6jdfb.js` today, something else after any
 * upgrade — so a hard-coded file list would be stale on arrival and would fail
 * silently, by copying a file that is no longer the one being imported. Walking
 * the `define(id, [deps])` headers from the entry instead means a bump either
 * resolves cleanly or throws a missing-module error naming what moved.
 */
import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = join(root, "node_modules/monaco-editor");
const min = join(pkg, "min");

// Not reachable by the walk below, and not optional:
//
//  - `loader.js` is the AMD loader itself — the thing that reads every
//    `define` header, so it can hardly be found by reading them.
//  - the stylesheet is appended by `vs/editor/editor.main`, the entry we
//    deliberately do not use; `lib/monaco/editor.ts` links it by hand instead.
//    It is self-contained: the codicon font inside it is a data: URI.
const EXTRAS = ["vs/loader.js", "vs/editor/editor.main.css"];

// Read rather than `require`d: monaco-editor's `exports` map rewrites every
// subpath to `esm/vs/*.js`, so `require("monaco-editor/package.json")` resolves
// to a file that does not exist.
const installed = JSON.parse(await readFile(join(pkg, "package.json"), "utf8"))
    .version;

const source = await readFile(join(root, "lib/monaco/editor.ts"), "utf8");
const declared = source.match(/MONACO_VERSION = "([^"]+)"/)?.[1];
const entry = source.match(/MONACO_ENTRY = "([^"]+)"/)?.[1];

if (declared !== installed) {
    console.error(
        `\n  Monaco version mismatch.\n` +
            `    node_modules/monaco-editor  ${installed}\n` +
            `    lib/monaco/editor.ts        ${declared ?? "(not found)"}\n\n` +
            `  Set MONACO_VERSION to "${installed}" in lib/monaco/editor.ts,\n` +
            `  or reinstall the pinned version.\n`,
    );
    process.exit(1);
}

if (!entry) {
    console.error(`\n  MONACO_ENTRY not found in lib/monaco/editor.ts.\n`);
    process.exit(1);
}

/* -------------------------------------------------------------------------
   The walk.

   AMD ids in this build mirror their paths under `min/`, and relative deps
   resolve against the *id's* directory rather than the file's — the two agree
   here, which is what lets one `paths: { vs }` mapping in the browser resolve
   the whole graph.
   ------------------------------------------------------------------------- */

const DEFINE = /^\s*define\(\s*"([^"]+)"\s*,\s*\[([^\]]*)\]/;
// The editor resolves its own web worker at runtime, through
// `require.toUrl("./assets/…")` — a string, not a dependency, so the header
// walk cannot see it. It is still a file the editor 404s without.
const ASSET = /["'](\.{1,2}\/[\w./-]*assets\/[\w.-]+\.js)["']/g;

/** Resolve a relative AMD id against the module that referred to it. */
const resolveId = (id, from) =>
    id.startsWith(".") ? posix.normalize(posix.join(posix.dirname(from), id)) : id;

const modules = new Set();
const assets = new Set();
const queue = [entry];

while (queue.length > 0) {
    const id = queue.pop();
    if (modules.has(id)) continue;
    modules.add(id);

    let text;
    try {
        text = await readFile(join(min, `${id}.js`), "utf8");
    } catch {
        console.error(
            `\n  Monaco module "${id}" not found under min/.\n\n` +
                `  Monaco ${installed} lays its AMD build out differently than the\n` +
                `  sync script expects. Check what MONACO_ENTRY resolves to before\n` +
                `  bumping the version.\n`,
        );
        process.exit(1);
    }

    for (const dep of (text.match(DEFINE)?.[2] ?? "")
        .split(",")
        .map((raw) => raw.trim().replace(/^["']|["']$/g, ""))) {
        // `require`, `exports` and `module` are the loader's own pseudo-modules,
        // and a trailing `!` marks a loader plugin (the nls one, which this
        // entry does not reach). Neither is a file.
        if (!dep || dep.includes("!")) continue;
        if (dep === "require" || dep === "exports" || dep === "module") continue;
        queue.push(resolveId(dep, id));
    }

    for (const [, ref] of text.matchAll(ASSET)) {
        assets.add(resolveId(ref, id));
    }
}

const files = [...modules].map((id) => `${id}.js`).concat([...assets], EXTRAS);

const target = join(root, "public/monaco", `v${installed}`);

// Clear the whole tree, not just this version, so an upgrade does not leave the
// previous editor behind as dead weight in the deployed bundle.
await rm(join(root, "public/monaco"), { recursive: true, force: true });

let bytes = 0;
for (const file of files.sort()) {
    const from = join(min, file);
    const to = join(target, file);
    await mkdir(dirname(to), { recursive: true });
    await cp(from, to);
    bytes += (await stat(from)).size;
}

const mb = (bytes / 1024 / 1024).toFixed(1);
console.log(
    `  Monaco ${installed} → public/monaco/v${installed}/ ` +
        `(${files.length} files, ${mb} MB from "${entry}")`,
);
