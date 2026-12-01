/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";
import { readFileSync } from "fs";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import { createRequire } from "node:module";
import { dirname } from "path";

// Read version from package.json (single source of truth)
const { version: appVersion } = JSON.parse(
  readFileSync("package.json", "utf-8"),
);

// Get short git commit hash
let gitCommit = "unknown";
try {
  gitCommit = execSync("git rev-parse --short HEAD", { encoding: "utf-8" }).trim();
} catch {
  // Not a git repo or git not available — keep "unknown"
}

// Remote image allowlist, shared with src/lib/image-host.ts so the optimizer
// config and the client-side check cannot drift apart.
const require = createRequire(import.meta.url);
const { allowedHosts: imageAllowedHosts } = require("./src/config/image-hosts.json");

/** @type {import("next").NextConfig} */
const config = {
    output: 'standalone',
    env: {
      NEXT_PUBLIC_APP_VERSION: appVersion,
      NEXT_PUBLIC_BUILD_COMMIT: gitCommit,
      NEXT_PUBLIC_BUILD_ID: `${appVersion}+${gitCommit}`,
    },
    turbopack: {
      root: dirname(fileURLToPath(import.meta.url)),
    },
    transpilePackages: ["@andamio/core"],
    images: {
    // Generated from src/config/image-hosts.json. Add a host there, not here.
    // Anything not listed still renders: AndamioImage falls back to a plain
    // <img>, because course and project covers are user-supplied URLs.
    // Every entry is an SSRF surface on the optimizer, so keep the list short.
    remotePatterns: [
      .../** @type {import("next/dist/shared/lib/image-config").RemotePattern[]} */ (
        imageAllowedHosts.map((hostname) => ({ protocol: "https", hostname }))
      ),
      // -----------------------------------------------------------------------
      // DEVELOPMENT ONLY: Allow localhost image sources for convenience.
      // -----------------------------------------------------------------------
      ...(process.env.NODE_ENV === "development"
        ? /** @type {import("next/dist/shared/lib/image-config").RemotePattern[]} */ ([
            { protocol: "http", hostname: "localhost" },
          ])
        : []),
    ],
  },
};

export default config;
