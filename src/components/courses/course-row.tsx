"use client";

import React from "react";
import Link from "next/link";

import { AndamioBadge } from "~/components/andamio/andamio-badge";
import { AndamioImage } from "~/components/andamio/andamio-image";
import { CourseIcon, NextIcon, SuccessIcon } from "~/components/icons";
import { type Course } from "~/hooks/api";
import { formatCohortSpine, getNextCohort } from "~/config/cohorts";

/**
 * CourseRow — the catalogue unit.
 *
 * The row exists instead of a card because the catalogue is scanned, not
 * browsed: at 390px six rows fit where one card did, and a card spends an image
 * before it says what the course is. 68 of 114 live courses have no cover, so
 * the image here is optional and small.
 *
 * Typesetting follows docs/DESIGN.md: serif for the title (it is content), sans
 * for meta and chrome.
 */
export interface CourseRowProps {
  course: Course;
  enrollmentStatus?: "enrolled" | "completed";
}

export function CourseRow({ course, enrollmentStatus }: CourseRowProps) {
  const { courseId, title, description, imageUrl, teachers, status } = course;
  const displayTitle = title || courseId?.slice(0, 24) || "Untitled course";
  const teacherCount = teachers?.length ?? 0;
  const cohort = getNextCohort(courseId);

  return (
    <Link
      href={`/course/${courseId}`}
      className="group flex items-start gap-4 border-b border-border px-1 py-5 transition-colors last:border-b-0 hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none"
      data-testid="course-row"
    >
      {/* Optional cover: reserved 56px, so a missing image costs nothing */}
      <div className="mt-0.5 hidden h-14 w-14 flex-shrink-0 overflow-hidden rounded-md bg-muted xs:block">
        {imageUrl ? (
          <AndamioImage
            src={imageUrl}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-accent/10">
            <CourseIcon className="h-5 w-5 text-primary/70" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-lg leading-snug text-foreground line-clamp-2 sm:text-xl">
            {displayTitle}
          </h3>
          {teacherCount > 0 && (
            <span className="hidden flex-shrink-0 font-mono text-[11px] uppercase tracking-wide text-muted-foreground sm:block">
              {teacherCount} {teacherCount === 1 ? "teacher" : "teachers"}
            </span>
          )}
        </div>

        {description && (
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {/* Cohort facts, when a cohort is configured for this course. */}
          {cohort && (
            <span className="font-mono text-[11px] text-muted-foreground">
              {formatCohortSpine(cohort)}
            </span>
          )}
          {cohort && (enrollmentStatus || status === "draft" || teacherCount > 0) && (
            <span className="text-border">·</span>
          )}
          {enrollmentStatus === "completed" ? (
            <AndamioBadge status="success" className="text-[10px]">
              <SuccessIcon className="mr-1 h-3 w-3" />
              Completed
            </AndamioBadge>
          ) : enrollmentStatus === "enrolled" ? (
            <AndamioBadge variant="secondary" className="text-[10px]">
              Enrolled
            </AndamioBadge>
          ) : null}
          {status === "draft" && (
            <AndamioBadge variant="outline" className="text-[10px]">
              Draft
            </AndamioBadge>
          )}
          {teacherCount > 0 && (
            <span className="font-mono text-[11px] text-muted-foreground sm:hidden">
              {teacherCount} {teacherCount === 1 ? "teacher" : "teachers"}
            </span>
          )}
        </div>
      </div>

      <NextIcon className="mt-1.5 h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
