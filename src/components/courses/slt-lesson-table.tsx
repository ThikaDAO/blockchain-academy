"use client";

import Link from "next/link";
import { CourseIcon, NextIcon, SuccessIcon } from "~/components/icons";
import { AndamioEmptyState } from "~/components/andamio";
import { type CourseModule } from "~/hooks/api";

/**
 * Combined SLT + Lesson data type
 */
export type CombinedSLTLesson = {
  module_index: number;
  slt_text: string;
  slt_id: string;
  lesson?: {
    title: string | null;
    description: string | null;
    image_url: string | null;
    video_url: string | null;
  };
};

export interface SLTLessonTableProps {
  /** Combined SLT and lesson data */
  data: CombinedSLTLesson[];
  /** Course NFT policy ID for links */
  courseId: string;
  /** Module code for links */
  moduleCode: string;
  /** On-chain module data for verification badges (flattened format) */
  onChainModule?: CourseModule | null;
  /**
   * Lesson indexes already opened on this device (see lib/lesson-progress).
   * Reading order lives here so the learner can see what is left.
   */
  readIndexes?: number[];
}

/**
 * The module's reading order: one row per learning target, each row a link.
 *
 * This was an accordion, and expanding a target revealed a card with the lesson
 * title and an "Open Lesson" button. Two clicks to start reading, and the card
 * repeated what the row already said: "I can find a bug in the Cardano XP app."
 * expanded to "Finding a Bug". The row is the link now, labelled with the target
 * the learner is being asked to meet, not with a lesson title that paraphrases it.
 */
export function SLTLessonTable({
  data,
  courseId,
  moduleCode,
  onChainModule,
  readIndexes = [],
}: SLTLessonTableProps) {
  const onChainSltTexts = new Set(onChainModule?.onChainSlts ?? []);
  const read = new Set(readIndexes);

  if (data.length === 0) {
    return (
      <AndamioEmptyState
        icon={CourseIcon}
        title="No learning targets defined for this module"
        className="rounded-md border"
      />
    );
  }

  return (
    <ul className="divide-border divide-y">
      {data.map((item) => {
        const isOnChain = onChainSltTexts.has(item.slt_text);
        const hasLesson = !!item.lesson;
        const isRead = read.has(item.module_index);
        const href = `/course/${courseId}/${moduleCode}/${item.module_index}`;

        const row = (
          <>
            <span className="text-muted-foreground w-5 shrink-0 font-mono text-xs tabular-nums">
              {item.module_index}
            </span>
            <span className="min-w-0 flex-1 text-sm">{item.slt_text}</span>
            {isOnChain && (
              <SuccessIcon
                className="text-primary h-3.5 w-3.5 shrink-0"
                aria-label="Verified on-chain"
              />
            )}
            {isRead && (
              <span className="text-muted-foreground shrink-0 font-mono text-[10px] tracking-wide uppercase">
                Read
              </span>
            )}
            {hasLesson ? (
              <NextIcon className="text-muted-foreground h-4 w-4 shrink-0" />
            ) : (
              <span className="text-muted-foreground shrink-0 text-xs">
                No lesson
              </span>
            )}
          </>
        );

        return (
          <li key={item.slt_id}>
            {hasLesson ? (
              <Link
                href={href}
                className="hover:bg-muted/60 focus-visible:ring-ring -mx-2 flex items-center gap-3 rounded-md px-2 py-3 transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {row}
              </Link>
            ) : (
              <div className="flex items-center gap-3 px-2 py-3 opacity-60">
                {row}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
