"use client";

import React from "react";
import { useCourseParams } from "~/hooks/use-course-params";
import { useAndamioAuth } from "~/hooks/auth/use-andamio-auth";
import { markLessonRead } from "~/lib/lesson-progress";
import { useScrollProgress } from "~/hooks/ui/use-scroll-progress";
import { AndamioBadge } from "~/components/andamio/andamio-badge";
import {
  AndamioCard,
  AndamioCardContent,
  AndamioCardDescription,
  AndamioCardHeader,
  AndamioCardTitle,
} from "~/components/andamio/andamio-card";
import {
  AndamioPageLoading,
  AndamioNotFoundCard,
  AndamioEmptyState,
} from "~/components/andamio";
import { CourseIcon } from "~/components/icons";
import { AndamioText } from "~/components/andamio/andamio-text";
import { AndamioHeading } from "~/components/andamio/andamio-heading";
import { ContentViewer } from "~/components/editor";
import { CourseBreadcrumb } from "~/components/courses/course-breadcrumb";
import { LessonMediaSection } from "~/components/courses/lesson-media-section";
import { useCourse, useCourseModule, useLesson, useSLTs } from "~/hooks/api";
import {
  LessonNavigation,
  type LessonNavItem,
} from "~/components/courses/lesson-navigation";

/**
 * Public page displaying lesson content
 *
 * Uses React Query for cached, deduplicated data fetching:
 * - useCourse: Course details for breadcrumb (cached)
 * - useCourseModule: Module details for breadcrumb (cached)
 * - useLesson: Lesson content
 *
 * Note: Lessons are optional content tied to SLTs. If no lesson exists,
 * this page will show "Lesson not found" message.
 */

export default function LessonDetailPage() {
  const {
    courseId,
    moduleCode: moduleCodeParam,
    moduleIndex: moduleIndexParam,
  } = useCourseParams();
  const moduleCode = moduleCodeParam!;
  const moduleIndex = moduleIndexParam!;

  // React Query hooks - data is cached and shared across components
  const { data: course } = useCourse(courseId);
  const { data: courseModule } = useCourseModule(courseId, moduleCode);
  const {
    data: lesson,
    isLoading,
    error: lessonError,
  } = useLesson(courseId, moduleCode, moduleIndex);

  // Fetch all SLTs for this module to build prev/next navigation
  const { data: slts } = useSLTs(courseId, moduleCode);

  const [pageNode, setPageNode] = React.useState<HTMLDivElement | null>(null);
  const progress = useScrollProgress(pageNode);

  // Opening a lesson is what "read" means here. Progress is per device: there is
  // no server-side read record, only commitments (which are about assignments).
  const { user } = useAndamioAuth();
  const alias = user?.accessTokenAlias ?? null;
  React.useEffect(() => {
    if (!alias || !moduleIndexParam) return;
    const index = Number(moduleIndexParam);
    if (Number.isFinite(index)) {
      markLessonRead(alias, courseId, moduleCode, index);
    }
  }, [alias, courseId, moduleCode, moduleIndexParam]);

  // Build navigation list: SLTs that have lessons, sorted by index
  const lessonsWithNav: LessonNavItem[] = React.useMemo(() => {
    if (!slts) return [];
    return slts
      .filter((slt) => slt.lesson)
      .map((slt) => ({
        index: slt.moduleIndex ?? 1,
        title:
          typeof slt.lesson?.title === "string"
            ? slt.lesson.title
            : `Lesson ${slt.moduleIndex ?? 1}`,
      }))
      .sort((a, b) => a.index - b.index);
  }, [slts]);

  const error = lessonError?.message ?? null;

  // Loading state
  if (isLoading) {
    return <AndamioPageLoading variant="content" />;
  }

  // Error state
  if (error || !lesson) {
    return (
      <div className="space-y-6">
        {/* Breadcrumb Navigation */}
        {course && courseModule && (
          <CourseBreadcrumb
            mode="public"
            course={{ nftPolicyId: courseId, title: course.title ?? "Course" }}
            courseModule={{
              code: courseModule.moduleCode ?? "",
              title: courseModule.title ?? "Module",
            }}
            lesson={{ index: moduleIndex }}
            currentPage="lesson"
          />
        )}

        <AndamioNotFoundCard
          title="Lesson Not Found"
          message={error ?? "Lesson not found"}
        />

        {!error && (
          <AndamioCard>
            <AndamioCardContent>
              <AndamioEmptyState
                icon={CourseIcon}
                title="This learning target doesn't have a lesson yet"
              />
            </AndamioCardContent>
          </AndamioCard>
        )}
      </div>
    );
  }

  // Reading surface. One lesson is one scroll: measured column, a progress band,
  // and navigation at the end. See docs/DESIGN.md and issue #8.
  const lessonPosition = Math.max(
    1,
    lessonsWithNav.findIndex(
      (item) => String(item.index) === String(moduleIndex),
    ) + 1,
  );
  const totalLessons = lessonsWithNav.length;
  const lessonTitle =
    typeof lesson.title === "string" ? lesson.title : `Lesson ${moduleIndex}`;

  return (
    <div ref={setPageNode} className="w-full">
      {/* Scroll progress: one band, no box, no label. It measures the reading,
          not the lesson list, so "lesson 1 of 1" no longer shows a full bar
          before anything has been read. */}
      <div
        className="bg-muted sticky top-0 z-20 h-[3px] w-full"
        role="progressbar"
        aria-label="Reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div
          className="bg-foreground h-full transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <div className="mx-auto w-full max-w-[46rem] space-y-6 pt-6">
        {/* Breadcrumb Navigation */}
        {course && courseModule && (
          <CourseBreadcrumb
            mode="public"
            course={{ nftPolicyId: courseId, title: course.title ?? "Course" }}
            courseModule={{
              code: courseModule.moduleCode ?? "",
              title: courseModule.title ?? "Module",
            }}
            lesson={{ index: moduleIndex, title: lessonTitle }}
            currentPage="lesson"
          />
        )}

        {/* Title block: eyebrow, serif title, description at measure */}
        <header className="space-y-2">
          <AndamioText
            variant="small"
            className="text-muted-foreground font-mono tracking-wide uppercase"
          >
            Learning target {moduleIndex}
          </AndamioText>
          <AndamioHeading level={1} size="3xl" className="font-serif">
            {lessonTitle}
          </AndamioHeading>
          {typeof lesson.description === "string" && lesson.description && (
            <div className="prose-content">
              <p>{lesson.description}</p>
            </div>
          )}
        </header>

        {/* Media sits in the flow, never beside the text */}
        <LessonMediaSection
          videoUrl={
            typeof lesson.videoUrl === "string" ? lesson.videoUrl : undefined
          }
          imageUrl={
            typeof lesson.imageUrl === "string" ? lesson.imageUrl : undefined
          }
          imageAlt={lessonTitle}
        />

        {/* Lesson Content at the reading measure */}
        {!!lesson.contentJson && (
          <div className="prose-content">
            <ContentViewer
              content={lesson.contentJson}
              emptyContent={
                <AndamioText variant="muted" className="italic">
                  Unable to parse lesson content
                </AndamioText>
              }
            />
          </div>
        )}

        {/* Empty content state */}
        {!lesson.contentJson && !lesson.imageUrl && !lesson.videoUrl && (
          <AndamioCard>
            <AndamioCardContent>
              <AndamioEmptyState
                icon={CourseIcon}
                title="No content has been added to this lesson yet"
              />
            </AndamioCardContent>
          </AndamioCard>
        )}

        {/* Prev/Next Lesson Navigation */}
        <LessonNavigation
          currentIndex={moduleIndex}
          lessonsWithNav={lessonsWithNav}
          courseId={courseId}
          moduleCode={moduleCode}
        />
      </div>
    </div>
  );
}
