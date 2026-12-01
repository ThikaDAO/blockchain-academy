/**
 * Cohorts.
 *
 * The domain model has no cohort concept: a course in Andamio is modules and
 * SLTs, with no dates, seats or intake (see docs/PRD.md FR-1 and FR-5). So cohorts
 * are configured here, in the repo, rather than invented on a page.
 *
 * This file is deliberately the whole store for now. It is honest for a pilot:
 * a cohort is a fact an operator writes down once, and reading it from a config
 * file means no database, no deploy and no half-built admin screen. It becomes a
 * table the day enrolment needs to write something (a reservation, a waitlist
 * entry), and not before.
 */

export type CohortMode = "online" | "onsite";

export interface Cohort {
  /** Stable id, used in links. Not the course id: a course runs many times. */
  id: string;
  /** Course NFT minting policy id, the course identifier. */
  courseId: string;
  /** ISO date, first day. */
  startsAt: string;
  /** ISO date, last day. Omit for an open-ended cohort. */
  endsAt?: string;
  /**
   * Places offered. This is capacity as configured, NOT seats remaining: nothing
   * writes an enrolment yet, so the UI must never render it as "N left".
   */
  capacity?: number;
  /** BCP 47 tag. Learners in Kenya read English and Swahili. */
  language?: string;
  mode?: CohortMode;
  /** Venue or platform, when the mode needs one. */
  location?: string;
  /** Alias of the teacher running it. Membership is on-chain; this is a label. */
  instructorAlias?: string;
}

/**
 * The cohorts that exist. Add real ones here; an empty list means the catalogue
 * simply says nothing about dates, which is better than a fake "TBA".
 */
export const COHORTS: Cohort[] = [];

function toTime(iso: string): number {
  const time = Date.parse(iso);
  return Number.isNaN(time) ? Number.POSITIVE_INFINITY : time;
}

/** Cohorts for one course, earliest first. */
export function cohortsForCourse(
  courseId: string,
  cohorts: Cohort[] = COHORTS,
): Cohort[] {
  return cohorts
    .filter((cohort) => cohort.courseId === courseId)
    .sort((a, b) => toTime(a.startsAt) - toTime(b.startsAt));
}

/** The next cohort that has not ended yet, or null. */
export function getNextCohort(
  courseId: string,
  cohorts: Cohort[] = COHORTS,
  now: number = Date.now(),
): Cohort | null {
  return (
    cohortsForCourse(courseId, cohorts).find(
      (cohort) => toTime(cohort.endsAt ?? cohort.startsAt) >= now,
    ) ?? null
  );
}

/** "12 Mar" or "12 Mar 2027" when the year is not this one. */
export function formatCohortStart(
  cohort: Cohort,
  now: number = Date.now(),
): string {
  const start = new Date(cohort.startsAt);
  if (Number.isNaN(start.getTime())) return "";
  const sameYear = start.getFullYear() === new Date(now).getFullYear();
  return start.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(sameYear ? {} : { year: "numeric" }),
  });
}

/**
 * The one-line spine shown in the catalogue and the detail header:
 * "Cohort 12 Mar · 8 places · English". Capacity is a place count, never "left".
 */
export function formatCohortSpine(cohort: Cohort, now: number = Date.now()): string {
  const parts = [`Cohort ${formatCohortStart(cohort, now)}`];
  if (cohort.capacity && cohort.capacity > 0) {
    parts.push(`${cohort.capacity} ${cohort.capacity === 1 ? "place" : "places"}`);
  }
  if (cohort.language) parts.push(cohort.language);
  return parts.join(" · ");
}
