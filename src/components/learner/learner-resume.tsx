"use client";

import React from "react";
import Link from "next/link";

import { AndamioButton } from "~/components/andamio/andamio-button";
import { AndamioText } from "~/components/andamio/andamio-text";
import { NextIcon } from "~/components/icons";
import { useCourseModules } from "~/hooks/api/course/use-course-module";
import { normalizeAssignmentStatus } from "~/lib/assignment-status";

export interface ResumeCommitment {
  sltHash: string;
  status: string;
}

export interface LearnerResumeProps {
  courseId: string;
  courseTitle: string;
  commitments: ResumeCommitment[];
}

/**
 * The one object at the top of the learner home.
 *
 * Every learning product in this category opens with a single "continue where
 * you left off" block rather than a grid: course, current module, progress, one
 * button. It answers the only question a returning learner has.
 *
 * Progress is derived, not stored: accepted commitments intersected with the
 * course's modules. Nothing here needs a new endpoint.
 */
export function LearnerResume({
  courseId,
  courseTitle,
  commitments,
}: LearnerResumeProps) {
  const { data: modules = [] } = useCourseModules(courseId);

  const accepted = new Set(
    commitments
      .filter((c) => {
        const status = normalizeAssignmentStatus(c.status);
        return status === "ASSIGNMENT_ACCEPTED" || status === "CREDENTIAL_CLAIMED";
      })
      .map((c) => c.sltHash),
  );

  const total = modules.length;
  const done = modules.filter((m) => accepted.has(m.sltHash)).length;
  const nextModule = modules.find((m) => !accepted.has(m.sltHash));
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  const href = nextModule?.moduleCode
    ? `/course/${courseId}/${nextModule.moduleCode}`
    : `/course/${courseId}`;

  return (
    <section className="rounded-lg border border-border bg-background p-5 sm:p-6">
      <AndamioText variant="small" className="font-mono uppercase tracking-wide text-muted-foreground">
        Continue
      </AndamioText>

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">
            {courseTitle}
          </h2>
          <AndamioText variant="small" className="mt-1 text-muted-foreground">
            {nextModule?.title
              ? `Next: ${nextModule.title}`
              : "All modules complete. Claim what is waiting below."}
          </AndamioText>
        </div>

        <AndamioButton asChild className="shrink-0">
          <Link href={href}>
            {done === 0 ? "Start" : "Resume"}
            <NextIcon className="ml-1.5 h-4 w-4" />
          </Link>
        </AndamioButton>
      </div>

      {total > 0 && (
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
            <span>
              {done} of {total} modules
            </span>
            <span>{percent}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-1 rounded-full bg-primary transition-[width]"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
