/**
 * Copies the installed Pyodide runtime into `public/pyodide/v<version>/`.
 *
 * The runtime is ~12 MB of wasm and zipped stdlib — too big to commit, and it
 * is already pinned by package-lock.json, so `public/pyodide/` is gitignored
 * and rebuilt from node_modules by `predev` / `prebuild`.
 *
 * The version lives in `lib/pyodide/runtime.ts` because the browser needs it to
 * build the index URL. This script asserts the two agree, so bumping the npm
 * package without bumping the constant fails here rather than 404-ing at
 * runtime for whoever opens a lab next.
 */
import { createRequire } from "node:module";
import { cp, mkdir, readFile, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Files `loadPyodide` fetches relative to its own indexURL. The lock file is
// only consulted for third-party packages, but startup awaits the package
// index, so it ships too.
const ASSETS = [
    // The worker is a module worker and imports the ESM build; the UMD
    // `pyodide.js` is deliberately not shipped.
    "pyodide.mjs",
    "pyodide.asm.mjs",
    "pyodide.asm.wasm",
    "python_stdlib.zip",
    "pyodide-lock.json",
];

const installed = require("pyodide/package.json").version;

const source = await readFile(join(root, "lib/pyodide/runtime.ts"), "utf8");
const declared = source.match(/PYODIDE_VERSION = "([^"]+)"/)?.[1];

if (declared !== installed) {
    console.error(
        `\n  Pyodide version mismatch.\n` +
            `    node_modules/pyodide  ${installed}\n` +
            `    lib/pyodide/runtime.ts ${declared ?? "(not found)"}\n\n` +
            `  Set PYODIDE_VERSION to "${installed}" in lib/pyodide/runtime.ts,\n` +
            `  or reinstall the pinned version.\n`,
    );
    process.exit(1);
}

const target = join(root, "public/pyodide", `v${installed}`);

// Clear the whole tree, not just this version, so an upgrade does not leave
// the previous runtime behind as dead weight in the deployed bundle.
await rm(join(root, "public/pyodide"), { recursive: true, force: true });
await mkdir(target, { recursive: true });

for (const asset of ASSETS) {
    await cp(require.resolve(`pyodide/${asset}`), join(target, asset));
}

console.log(`  Pyodide ${installed} → public/pyodide/v${installed}/`);
