"use client";

import { useDashboard } from "./use-dashboard";

/**
 * Viewer roles, derived from the dashboard payload rather than assigned anywhere.
 *
 * ThikaDAO has no role picker: being a teacher or a manager is an on-chain fact
 * (your alias is in the course's teacher list, or the project's manager list), and
 * the gateway's dashboard response already counts those relationships. So the shell
 * can ask "what am I" without a new endpoint and without a settings toggle.
 *
 * A learner with no teaching or managing relationships gets `isOperator: false`,
 * which is what keeps the Studio out of their navigation.
 */
export interface ViewerRoles {
  /** Teaches at least one course (or owns one). */
  isTeacher: boolean;
  /** Owns, teaches or manages anything, so the operator shell applies. */
  isOperator: boolean;
  /** Counts are still being fetched. Callers must not decide on a false here. */
  isLoading: boolean;
  /** The counts request failed; callers must not lock a route on a false here. */
  isError: boolean;
}

export function useViewerRoles(): ViewerRoles {
  const { data, isLoading, isFetched, isError } = useDashboard();
  const counts = data?.counts;

  const isTeacher = (counts?.teachingCourses ?? 0) > 0;
  const isOperator = isTeacher || (counts?.managingProjects ?? 0) > 0;

  return {
    isTeacher,
    isOperator,
    // Unauthenticated means the query never runs, so it is settled with no roles.
    isLoading: isLoading || (!isFetched && !data),
    isError,
  };
}
