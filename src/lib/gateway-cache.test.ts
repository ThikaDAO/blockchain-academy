import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { shouldCacheRead, TtlCache } from "./gateway-cache";

function clock(start = 0) {
  let t = start;
  return { now: () => t, advance: (ms: number) => void (t += ms) };
}

describe("TtlCache", () => {
  it("returns a value inside the TTL and forgets it after", () => {
    const c = clock();
    const cache = new TtlCache<string>(1000, 10, c.now);
    cache.set("a", "first");
    assert.equal(cache.get("a"), "first");

    c.advance(999);
    assert.equal(cache.get("a"), "first");

    c.advance(2);
    assert.equal(cache.get("a"), undefined);
  });

  it("loads once, then serves from cache", async () => {
    const cache = new TtlCache<number>(1000, 10, clock().now);
    let loads = 0;
    const load = async () => {
      loads += 1;
      return 42;
    };

    assert.equal(await cache.getOrLoad("k", load), 42);
    assert.equal(await cache.getOrLoad("k", load), 42);
    assert.equal(loads, 1);
    assert.equal(cache.readStats().hits, 1);
  });

  it("dedupes concurrent callers onto one in-flight load", async () => {
    const cache = new TtlCache<string>(1000, 10, clock().now);
    let loads = 0;
    const slow = async () => {
      loads += 1;
      await new Promise((resolve) => setTimeout(resolve, 20));
      return "value";
    };

    const results = await Promise.all([
      cache.getOrLoad("same", slow),
      cache.getOrLoad("same", slow),
      cache.getOrLoad("same", slow),
    ]);

    assert.deepEqual(results, ["value", "value", "value"]);
    assert.equal(loads, 1);
    assert.equal(cache.readStats().deduped, 2);
  });

  it("does not cache a failure, so the next call retries", async () => {
    const cache = new TtlCache<string>(1000, 10, clock().now);
    let attempts = 0;
    const flaky = async () => {
      attempts += 1;
      if (attempts === 1) throw new Error("429");
      return "ok";
    };

    await assert.rejects(() => cache.getOrLoad("k", flaky), /429/);
    assert.equal(cache.get("k"), undefined);
    assert.equal(await cache.getOrLoad("k", flaky), "ok");
    assert.equal(attempts, 2);
  });

  it("gives every concurrent caller the same rejection", async () => {
    const cache = new TtlCache<string>(1000, 10, clock().now);
    const boom = async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      throw new Error("upstream down");
    };

    const settled = await Promise.allSettled([
      cache.getOrLoad("k", boom),
      cache.getOrLoad("k", boom),
    ]);
    assert.deepEqual(
      settled.map((s) => s.status),
      ["rejected", "rejected"],
    );
    assert.equal(cache.size, 0);
  });

  it("evicts the oldest entry when full", () => {
    const cache = new TtlCache<number>(1000, 2, clock().now);
    cache.set("a", 1);
    cache.set("b", 2);
    cache.set("c", 3);

    assert.equal(cache.get("a"), undefined);
    assert.equal(cache.get("b"), 2);
    assert.equal(cache.get("c"), 3);
    assert.equal(cache.readStats().evictions, 1);
  });

  it("treats a zero budget as no caching rather than throwing", () => {
    const cache = new TtlCache<string>(1000, 0, clock().now);
    cache.set("a", "x");
    assert.equal(cache.get("a"), undefined);
    assert.equal(cache.size, 0);
  });
});

describe("shouldCacheRead", () => {
  it("caches an anonymous GET", () => {
    assert.equal(
      shouldCacheRead({ method: "GET", hasAuthorization: false }),
      true,
    );
  });

  it("never caches an authenticated read: its shape depends on who asked", () => {
    assert.equal(
      shouldCacheRead({ method: "GET", hasAuthorization: true }),
      false,
    );
  });

  it("never caches a write", () => {
    assert.equal(
      shouldCacheRead({ method: "POST", hasAuthorization: false }),
      false,
    );
  });

  it("honours an explicit bypass", () => {
    assert.equal(
      shouldCacheRead({ method: "GET", hasAuthorization: false, bypass: true }),
      false,
    );
  });
});
