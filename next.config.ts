import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    async headers() {
        return [
            {
                // The Pyodide runtime is served from a version-pinned path
                // (see lib/pyodide/runtime.ts), so a given URL's bytes never
                // change — a bump writes a new directory. Cache it hard: the
                // ~12 MB download should happen once per learner, not once
                // per lab they open.
                source: "/pyodide/:version/:file*",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
