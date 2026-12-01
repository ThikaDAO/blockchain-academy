/**
 * A small TTL cache with in-flight deduplication, for gateway reads.
 *
 * Why this exists: every page view of the catalogue fans out to several gateway
 * requests (course, modules, SLTs, lessons), and the free tier allows 500 a day.
 * Reloading a module page ten times during a UI fix spent a meaningful slice of
 * that day's quota on identical responses.
 *
 * Two properties matter more than speed here:
 *
 * - **Failures are never cached.** A 429 must be able to succeed next time, and
 *   a request that threw must not leave a hole. Only resolved values are stored.
 * - **Concurrent callers share one load.** A page fires several reads at once;
 *   dedupe means the same URL in flight is fetched once, not once per caller.
 */

export interface CacheStats {
  hits: number;
  misses: number;
  deduped: number;
  evictions: number;
}

/**
 * Whether a gateway read may be served from, or stored in, the shared cache.
 *
 * This is the security boundary, so it is a named, tested function rather than an
 * inline condition: a response shaped by a user's JWT must never be handed to a
 * different user, and a write or a body must never be replayed.
 */
export function shouldCacheRead(request: {
  method: string;
  hasAuthorization: boolean;
  bypass?: boolean;
}): boolean {
  return (
    request.method === "GET" &&
    !request.hasAuthorization &&
    request.bypass !== true
  );
}

interface Entry<T> {
  value: T;
  expiresAt: number;
}

export class TtlCache<T> {
  private entries = new Map<string, Entry<T>>();
  private inFlight = new Map<string, Promise<T>>();
  private stats: CacheStats = { hits: 0, misses: 0, deduped: 0, evictions: 0 };

  constructor(
    private readonly ttlMs: number,
    private readonly maxEntries = 200,
    private readonly now: () => number = () => Date.now(),
  ) {}

  /** Synchronous read: the resolved value if fresh, otherwise undefined. */
  get(key: string): T | undefined {
    const entry = this.entries.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt <= this.now()) {
      this.entries.delete(key);
      return undefined;
    }
    return entry.value;
  }

  set(key: string, value: T): void {
    if (this.maxEntries <= 0) return;
    // Refresh insertion order so the Map stays LRU-ish: oldest first.
    this.entries.delete(key);
    this.entries.set(key, { value, expiresAt: this.now() + this.ttlMs });
    while (this.entries.size > this.maxEntries) {
      const oldest = this.entries.keys().next();
      if (oldest.done) break;
      this.entries.delete(oldest.value);
      this.stats.evictions += 1;
    }
  }

  /**
   * Return the cached value, a shared in-flight load, or run the loader.
   *
   * A rejected load is removed from `inFlight` and not cached, so the next
   * caller retries instead of inheriting the failure forever.
   */
  async getOrLoad(key: string, loader: () => Promise<T>): Promise<T> {
    const cached = this.get(key);
    if (cached !== undefined) {
      this.stats.hits += 1;
      return cached;
    }

    const pending = this.inFlight.get(key);
    if (pending) {
      this.stats.deduped += 1;
      return pending;
    }

    this.stats.misses += 1;
    const promise = (async () => {
      try {
        const value = await loader();
        this.set(key, value);
        return value;
      } finally {
        this.inFlight.delete(key);
      }
    })();

    this.inFlight.set(key, promise);
    return promise;
  }

  clear(): void {
    this.entries.clear();
    this.inFlight.clear();
  }

  get size(): number {
    return this.entries.size;
  }

  readStats(): CacheStats {
    return { ...this.stats };
  }
}
