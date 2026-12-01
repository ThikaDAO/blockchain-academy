import assert from "node:assert/strict";
import { test } from "node:test";

import { shouldOptimiseImage } from "./image-host";

test("same-origin and inline sources are optimizable", () => {
  assert.equal(shouldOptimiseImage("/logos/logo.svg"), true);
  assert.equal(shouldOptimiseImage("/images/sample-covers/5.jpg"), true);
  assert.equal(shouldOptimiseImage("data:image/png;base64,AAAA"), true);
  assert.equal(shouldOptimiseImage("blob:http://localhost:3000/abc"), true);
});

test("allowlisted hosts pass", () => {
  assert.equal(shouldOptimiseImage("https://andamio.io/og.png"), true);
  assert.equal(shouldOptimiseImage("https://cdn.andamio.io/media/a.png"), true);
  assert.equal(
    shouldOptimiseImage("https://storage.googleapis.com/bucket/course.png"),
    true,
  );
  assert.equal(
    shouldOptimiseImage("https://cdn.corenexis.com/f/k2X4Kmn37FE.webp"),
    true,
  );
  assert.equal(shouldOptimiseImage("https://as1.ftcdn.net/v2/x.jpg"), true);
});

test("wildcard matches exactly one label, like Next.js", () => {
  // Apex is not covered by "*.andamio.io"; it needs its own entry.
  assert.equal(shouldOptimiseImage("https://andamio.io/a.png"), true);
  assert.equal(shouldOptimiseImage("https://sub.sub.andamio.io/a.png"), false);
  assert.equal(shouldOptimiseImage("https://andamio.io.evil.com/a.png"), false);
  assert.equal(shouldOptimiseImage("https://notandamio.io/a.png"), false);
});

test("unlisted hosts fall back instead of throwing", () => {
  // Users paste arbitrary URLs into course content; this is the common case.
  assert.equal(shouldOptimiseImage("https://example.com/cover.png"), false);
  assert.equal(shouldOptimiseImage("https://random-cdn.somewhere.net/x.webp"), false);
});

test("localhost and private IPs stay off the optimizer", () => {
  // Next 16 refuses these with "hostname resolved to private IP"; the template's
  // seed data still contains http://localhost:3000 covers.
  assert.equal(shouldOptimiseImage("http://localhost:3000/images/x.jpg"), false);
  assert.equal(shouldOptimiseImage("https://localhost/images/x.jpg"), false);
  assert.equal(shouldOptimiseImage("http://127.0.0.1:3000/images/x.jpg"), false);
  assert.equal(shouldOptimiseImage("https://192.168.0.10/a.png"), false);
  assert.equal(shouldOptimiseImage("https://10.0.0.5/a.png"), false);
});

test("non-https and malformed values are refused", () => {
  assert.equal(shouldOptimiseImage("http://andamio.io/a.png"), false);
  assert.equal(shouldOptimiseImage("javascript:alert(1)"), false);
  assert.equal(shouldOptimiseImage("not a url"), false);
  assert.equal(shouldOptimiseImage(""), false);
  assert.equal(shouldOptimiseImage(undefined), false);
  assert.equal(shouldOptimiseImage(null), false);
});

test("every allowlisted pattern is a bare hostname or wildcard", async () => {
  const { allowedHosts } = await import("~/config/image-hosts.json");
  assert.ok(allowedHosts.length > 0);
  for (const host of allowedHosts) {
    assert.match(
      host,
      /^(\*\.)?[a-z0-9.-]+$/,
      `${host} must be a bare hostname or *.wildcard, not a URL`,
    );
  }
});
