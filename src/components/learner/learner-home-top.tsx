"use client";

import React from "react";

import { AndamioText } from "~/components/andamio/andamio-text";
import { LearnerResume } from "~/components/learner/learner-resume";
import { WorkQueue } from "~/components/work-queue";
import { useDashboard } from "~/hooks/api/use-dashboard";
import { useCourseModules } from "~/hooks/api/course/use-course-module";
import { getLearnerQueueEntries } from "~/lib/learner-queue";

/**
 * The top of the learner home: one resume object, then what is waiting on them.
 *
 * Both blocks are derived from the dashboard payload the page already fetches,
 * plus the module list for the active course. Nothing new is requested, and the
 * queue stores nothing: a module leaves it when the learner acts on it.
 */
export function LearnerHomeTop() {
  const { data } = useDashboard();
  const enrolled = data?.student.enrolledCourses ?? [];
  const commitments = data?.student.commitments ?? [];

  // Lead with the course the learner is actually inside.
  const active = enrolled[0];
  const { data: modules = [] } = useCourseModules(active?.courseId);

  if (!active) return null;

  const courseCommitments = commitments.filter((c) => c.courseId === active.courseId);
  const items = getLearnerQueueEntries(active.courseId, courseCommitments, modules);

  return (
    <div className="space-y-6">
      <LearnerResume
        courseId={active.courseId}
        courseTitle={active.title || "Your course"}
        commitments={courseCommitments}
      />

      <section className="space-y-3">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Waiting on you
          </h2>
          {items.length > 0 && (
            <AndamioText variant="small" className="font-mono text-[11px] text-muted-foreground">
              {items.length} {items.length === 1 ? "item" : "items"}
            </AndamioText>
          )}
        </div>
        <WorkQueue
          items={items}
          emptyTitle="Nothing needs you right now"
          emptyDescription="Submitted work shows here while it waits for review, and again when your instructor responds."
        />
      </section>
    </div>
  );
}
