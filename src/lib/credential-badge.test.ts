import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  getBadgeEmbedSnippet,
  getCredentialBadgeUrls,
} from "./credential-badge";

// Real values from a mainnet credential published by the badge service.
const POLICY = "203e63f457e0b8088073ec20959c4e0cc188cf90425d4f29ff3f817f";
const SLT = "77547ab066d5fe38038879b785551f6efae17ba38a0d6dc8475cb015e848b42b";

describe("getCredentialBadgeUrls", () => {
  it("builds the three real endpoints for a credential", () => {
    const urls = getCredentialBadgeUrls(POLICY, SLT);
    assert.ok(urls);
    assert.equal(
      urls.svg,
      `https://credentials.andamio.io/badges/${POLICY}.${SLT}.svg`,
    );
    assert.equal(
      urls.png,
      `https://credentials.andamio.io/badges/${POLICY}.${SLT}.png`,
    );
    assert.equal(
      urls.share,
      `https://credentials.andamio.io/badges/${POLICY}.${SLT}`,
    );
  });

  it("returns nothing when either half is missing", () => {
    // The name IS the credential: policy id plus SLT hash, no partial URLs.
    assert.equal(getCredentialBadgeUrls(POLICY, ""), null);
    assert.equal(getCredentialBadgeUrls("", SLT), null);
    assert.equal(getCredentialBadgeUrls(null, SLT), null);
    assert.equal(getCredentialBadgeUrls(POLICY, undefined), null);
  });
});

describe("getBadgeEmbedSnippet", () => {
  it("links the share page and embeds the svg", () => {
    const snippet = getBadgeEmbedSnippet(POLICY, SLT, "Nature Photography");
    assert.ok(snippet);
    assert.match(snippet, /^<a href="https:\/\/credentials\.andamio\.io\/badges\//);
    assert.match(snippet, /<img src="[^"]+\.svg"/);
    assert.match(snippet, /alt="Nature Photography"/);
  });

  it("escapes nothing silently: refuses without both halves", () => {
    assert.equal(getBadgeEmbedSnippet("", SLT), null);
  });
});
