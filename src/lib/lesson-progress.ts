/**
 * Which lessons a learner has opened, per device.
 *
 * Nothing server-side records a lesson read: a commitment is the only stored
 * learner state, and a commitment is about an assignment, not about reading. So
 * this is deliberately local: one flag per lesson in `localStorage`, which is
 * honest about its scope and survives a reload but not a device change.
 *
 * Every function is SSR-safe and failure-tolerant. Private browsing throws on
 * write, and a thrown storage error must never break a lesson page.
 */

const PREFIX = "thika:lesson-read:v1";

/**
 * Key shape: prefix | alias | course | module | lesson index.
 *
 * The alias is part of the key on purpose: two learners sharing a phone must not
 * see each other's ticks.
 */
export function lessonReadKey(
  alias: string,
  courseId: string,
  moduleCode: string,
  lessonIndex: number,
): string {
  return [PREFIX, alias, courseId, moduleCode, lessonIndex].join("|");
}

function safeStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    // Storage disabled (some private modes throw on access, not on write).
    return null;
  }
}

export function isLessonRead(
  alias: string | null | undefined,
  courseId: string,
  moduleCode: string,
  lessonIndex: number,
): boolean {
  if (!alias) return false;
  const storage = safeStorage();
  if (!storage) return false;
  try {
    return storage.getItem(lessonReadKey(alias, courseId, moduleCode, lessonIndex)) === "1";
  } catch {
    return false;
  }
}

export function markLessonRead(
  alias: string | null | undefined,
  courseId: string,
  moduleCode: string,
  lessonIndex: number,
): void {
  if (!alias) return;
  const storage = safeStorage();
  if (!storage) return;
  try {
    storage.setItem(lessonReadKey(alias, courseId, moduleCode, lessonIndex), "1");
  } catch {
    // Quota or private mode: progress simply does not persist. Never throw.
  }
}

/** How many of `lessonIndexes` are marked read. */
export function countReadLessons(
  alias: string | null | undefined,
  courseId: string,
  moduleCode: string,
  lessonIndexes: number[],
): number {
  return lessonIndexes.filter((index) =>
    isLessonRead(alias, courseId, moduleCode, index),
  ).length;
}
