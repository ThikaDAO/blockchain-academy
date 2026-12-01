/**
 * Credential badge URLs.
 *
 * The badge is not ours to draw: `credential-badges` renders it deterministically
 * from the course policy id and the SLT hash, and the two rings in the art encode
 * exactly those two values, so the picture is the proof. We only link to it.
 *
 * Verified live: `.svg` returns image/svg+xml, `.png` returns image/png, and the
 * bare URL returns the share page (text/html) with its OG card.
 */

const BADGE_BASE = "https://credentials.andamio.io/badges";

export interface CredentialBadgeUrls {
  /** Badge artwork. */
  svg: string;
  /** Rasterised artwork for places that cannot take SVG. */
  png: string;
  /** Human-facing share page with OG card: what an employer opens. */
  share: string;
}

export function getCredentialBadgeUrls(
  policyId: string | null | undefined,
  sltHash: string | null | undefined,
): CredentialBadgeUrls | null {
  if (!policyId || !sltHash) return null;
  const id = `${policyId}.${sltHash}`;
  return {
    svg: `${BADGE_BASE}/${id}.svg`,
    png: `${BADGE_BASE}/${id}.png`,
    share: `${BADGE_BASE}/${id}`,
  };
}

/** Snippet a learner can paste anywhere that renders HTML. */
export function getBadgeEmbedSnippet(
  policyId: string | null | undefined,
  sltHash: string | null | undefined,
  alt = "Andamio credential badge",
): string | null {
  const urls = getCredentialBadgeUrls(policyId, sltHash);
  if (!urls) return null;
  return `<a href="${urls.share}"><img src="${urls.svg}" alt="${alt}" width="240" height="240" /></a>`;
}
