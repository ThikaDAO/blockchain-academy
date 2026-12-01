import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import {
  countReadLessons,
  isLessonRead,
  lessonReadKey,
  markLessonRead,
} from "./lesson-progress";

/** Minimal localStorage stand-in: the functions must work against this shape. */
function installFakeStorage(): void {
  const store = new Map<string, string>();
  (globalThis as unknown as { window: unknown }).window = {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
      removeItem: (key: string) => void store.delete(key),
    },
  };
}

describe("lesson progress (per device)", () => {
  beforeEach(() => installFakeStorage());

  it("keys are scoped by alias, course, module and lesson", () => {
    const key = lessonReadKey("alice", "policy", "101", 3);
    assert.match(key, /^thika:lesson-read:v1\|alice\|policy\|101\|3$/);
    // Two learners on one phone must not share a tick.
    assert.notEqual(key, lessonReadKey("bob", "policy", "101", 3));
  });

  it("is unread until marked, then stays read", () => {
    assert.equal(isLessonRead("alice", "policy", "101", 1), false);
    markLessonRead("alice", "policy", "101", 1);
    assert.equal(isLessonRead("alice", "policy", "101", 1), true);
  });

  it("does not leak across modules or lessons", () => {
    markLessonRead("alice", "policy", "101", 1);
    assert.equal(isLessonRead("alice", "policy", "101", 2), false);
    assert.equal(isLessonRead("alice", "policy", "102", 1), false);
  });

  it("counts only the indexes asked for", () => {
    markLessonRead("alice", "policy", "101", 1);
    markLessonRead("alice", "policy", "101", 2);
    assert.equal(countReadLessons("alice", "policy", "101", [1, 2, 3]), 2);
    assert.equal(countReadLessons("alice", "policy", "101", [3]), 0);
  });

  it("ignores a missing alias instead of writing a shared key", () => {
    markLessonRead(null, "policy", "101", 1);
    assert.equal(isLessonRead(null, "policy", "101", 1), false);
    assert.equal(countReadLessons(undefined, "policy", "101", [1]), 0);
  });

  it("survives storage that throws", () => {
    (globalThis as unknown as { window: unknown }).window = {
      localStorage: {
        getItem: () => {
          throw new Error("blocked");
        },
        setItem: () => {
          throw new Error("quota");
        },
      },
    };
    assert.doesNotThrow(() => markLessonRead("alice", "policy", "101", 1));
    assert.equal(isLessonRead("alice", "policy", "101", 1), false);
  });
});
