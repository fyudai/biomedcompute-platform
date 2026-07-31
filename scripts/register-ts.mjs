import { register } from "node:module";

// Passed to node with `--import`, which runs it before the entry module and
// installs the resolution hook for everything loaded afterwards.
register("./ts-hooks.mjs", import.meta.url);
