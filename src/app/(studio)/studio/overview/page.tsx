"use client";

import React from "react";
import Link from "next/link";

import { AndamioPageHeader, AndamioPageLoading, AndamioText } from "~/components/andamio";
import { AndamioBadge } from "~/components/andamio/andamio-badge";
import { WorkQueue, type WorkQueueItem } from "~/components/work-queue";
import { useDashboard } from "~/hooks/api/use-dashboard";

/**
 * Operator overview: a queue, not a dashboard of cards.
 *
 * The category's operator surfaces (Google Classroom's "To review", Teachable's
 * course table, Circle's engagement table) lead with counts of what is waiting and
 * put the action on the row. Summary cards are context; work is a list.
 *
 * Every row here is a link to a page that already exists, so this screen adds no
 * request: it reads the dashboard payload and nothing else.
 */
export default function StudioOverviewPage() {
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return <AndamioPageLoading variant="cards" />;
  }

  const counts = data?.counts;
  const teachingCourses = data?.teacher.courses ?? [];
  const pendingReviews = data?.teacher.pendingReviews ?? [];
  const managingProjects = data?.projects.managing ?? [];
  const pendingAssessments = data?.projects.pendingAssessments ?? [];

  const waitingTotal =
    (counts?.pendingReviews ?? 0) + (counts?.pendingProjectAssessments ?? 0);

  const items: WorkQueueItem[] = [
    ...pendingReviews.map((review) => ({
      id: `course-${review.courseId}`,
      title: review.courseTitle || "Course submissions",
      meta: "Module assignments",
      href: `/studio/course/${review.courseId}/teacher`,
      count: review.count,
      tone: "action" as const,
    })),
    ...pendingAssessments.map((assessment) => ({
      id: `project-${assessment.projectId}`,
      title: assessment.projectTitle || "Project commitments",
      meta: "Task commitments",
      href: `/studio/project/${assessment.projectId}/commitments`,
      count: assessment.count,
      tone: "action" as const,
    })),
  ];

  const stat = (label: string, value: number) => (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-2xl leading-none text-foreground">{value}</span>
      <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
        <AndamioPageHeader
          title="Operator overview"
          description="What is waiting on you, then what you run."
          badge={<AndamioBadge variant="secondary">Studio</AndamioBadge>}
        />

        {/* Counts first: the class of work, then the work itself. */}
        <div className="grid grid-cols-2 gap-4 rounded-lg border border-border px-4 py-4 sm:grid-cols-4">
          {stat("Waiting", waitingTotal)}
          {stat("Teaching", counts?.teachingCourses ?? teachingCourses.length)}
          {stat("Managing", counts?.managingProjects ?? managingProjects.length)}
          {stat("Contributing", counts?.contributingProjects ?? 0)}
        </div>

        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Waiting on you
            </h2>
            {items.length > 0 && (
              <AndamioText variant="small" className="font-mono text-[11px] text-muted-foreground">
                {items.length} {items.length === 1 ? "queue" : "queues"}
              </AndamioText>
            )}
          </div>
          <WorkQueue
            items={items}
            emptyTitle="No submissions waiting"
            emptyDescription="When a learner submits an assignment, or a contributor commits to a task, it appears here."
          />
        </section>

        {/* What you run, as a compact list rather than cards. */}
        {(teachingCourses.length > 0 || managingProjects.length > 0) && (
          <section className="space-y-3">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              What you run
            </h2>
            <ul className="divide-y divide-border rounded-lg border border-border">
              {teachingCourses.map((course) => (
                <li key={`course-${course.courseId}`}>
                  <Link
                    href={`/studio/course/${course.courseId}`}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-muted/40"
                  >
                    <span className="truncate">{course.title || "Untitled course"}</span>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      course
                    </span>
                  </Link>
                </li>
              ))}
              {managingProjects.map((project) => (
                <li key={`project-${project.projectId}`}>
                  <Link
                    href={`/studio/project/${project.projectId}`}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-muted/40"
                  >
                    <span className="truncate">{project.title || "Untitled project"}</span>
                    <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                      project
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <AndamioText variant="small" className="text-muted-foreground">
          Roles here come from the chain: you appear as a teacher or manager because an
          owner added your alias, not because you selected it.
        </AndamioText>
      </div>
    </div>
  );
}
