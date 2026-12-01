/**
 * Decides whether an image URL may go through the Next.js image optimizer.
 *
 * `next/image` throws on a hostname missing from `images.remotePatterns`, and the
 * throw lands inside the caller's list render, taking the whole route with it.
 * Course and project images are arbitrary user-supplied URLs, so an unlisted host
 * is a normal condition and must degrade to a plain `<img>` instead.
 *
 * `next.config.js` and this module both read `~/config/image-hosts.json`, so the
 * optimizer allowlist and this check cannot drift apart.
 */

import { allowedHosts } from "~/config/image-hosts.json";

/**
 * Mirrors Next.js wildcard semantics: `*.example.com` matches exactly one extra
 * label (`sub.example.com`), not the apex and not `sub.sub.example.com`.
 */
function matchesHost(hostname: string, pattern: string): boolean {
  if (pattern.startsWith("*.")) {
    const base = pattern.slice(2);
    return (
      hostname.endsWith(`.${base}`) &&
      hostname.split(".").length === base.split(".").length + 1
    );
  }
  return hostname === pattern;
}

function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host === "::1" || host === "[::1]") return true;
  if (host.endsWith(".localhost")) return true;

  const ipv4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!ipv4) return false;

  const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
  return (
    a === 10 ||
    a === 127 ||
    a === 0 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

/**
 * True when `src` is safe to hand to `next/image`: same-origin paths, data and
 * blob URLs, and https hosts on the shared allowlist.
 *
 * Localhost and private IPs are never optimizable. Next 16's optimizer refuses
 * them ("hostname resolved to private IP"), so routing them to next/image turns a
 * working image into a logged 500. The template's own seed data contains
 * http://localhost:3000 covers.
 */
export function shouldOptimiseImage(src: string | undefined | null): boolean {
  if (!src) return false;

  // Same-origin and inline sources never consult remotePatterns.
  if (src.startsWith("/") || src.startsWith("data:") || src.startsWith("blob:")) {
    return true;
  }

  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return false;
  }

  if (url.protocol !== "https:") return false;
  if (isPrivateHost(url.hostname)) return false;

  return allowedHosts.some((pattern) => matchesHost(url.hostname, pattern));
}
