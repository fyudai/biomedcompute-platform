import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    async headers() {
        // Both runtimes are served from version-pinned paths (see
        // lib/pyodide/runtime.ts and lib/monaco/editor.ts), so a given URL's
        // bytes never change — a bump writes a new directory. Cache them hard:
        // the download should happen once per learner, not once per lab they
        // open. That is ~12 MB for the interpreter and ~3 MB for the editor.
        const immutable = [
            {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
            },
        ];

        return [
            { source: "/pyodide/:version/:file*", headers: immutable },
            { source: "/monaco/:version/:file*", headers: immutable },
        ];
    },
};

export default nextConfig;
