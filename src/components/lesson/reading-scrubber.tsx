"use client";

import React from "react";

import { AndamioText } from "~/components/andamio";
import { type ReadingMetrics } from "~/hooks/ui/use-scroll-progress";

export interface ReadingScrubberProps {
  metrics: ReadingMetrics;
  /** Jump to a fraction of the lesson, 0 to 1. */
  onSeek: (fraction: number) => void;
  /** Which lesson in the module this is, 1-based. */
  lessonPosition: number;
  /** How many lessons the module has. */
  totalLessons: number;
}

/**
 * Kindle's bar, without borrowing what we cannot honestly copy.
 *
 * Two different things are being said, and they used to be confused:
 *
 * - The track is how far through *this lesson* you are. It is continuous, so it
 *   is a fraction, and it is scrubbable.
 * - The text is where you are in the *module*: "3 of 7". That is a real
 *   sequence, because the lessons have an order and a Next link.
 *
 * The lesson count must never drive the bar (a full bar before reading anything
 * was the original bug), and screenfuls were dropped for the same reason: they
 * implied pagination that does not exist.
 *
 * The track is a div rather than <input type="range">: a native range needs
 * appearance-none plus vendor pseudo-elements to look like a hairline, and the
 * moment you remove the native appearance you also remove the track. Click and
 * arrow keys are enough for a position indicator.
 */
export function ReadingScrubber({
  metrics,
  onSeek,
  lessonPosition,
  totalLessons,
}: ReadingScrubberProps) {
  // Floor rather than round: 99.5% is not 100%, and the number must not
  // claim a page you have not finished.
  const percent = Math.floor(metrics.progress * 100);
  const trackRef = React.useRef<HTMLDivElement>(null);

  const seekFromPointer = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const { left, width } = track.getBoundingClientRect();
    if (width <= 0) return;
    onSeek((clientX - left) / width);
  };

  return (
    // Opaque on purpose: a translucent bar sits over whatever is behind it, and
    // the orange assignment button smears through as a pink block. Nothing here
    // needs to be see-through.
    <div className="border-border bg-background sticky bottom-0 z-20 border-t">
      <div className="mx-auto flex w-full max-w-[46rem] items-center gap-4 px-4 py-2">
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Reading position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}% of the lesson read`}
          onClick={(event) => seekFromPointer(event.clientX)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              onSeek(metrics.progress + 0.05);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              onSeek(metrics.progress - 0.05);
            }
          }}
          className="focus-visible:ring-ring relative h-4 flex-1 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          <div className="bg-muted absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full" />
          <div
            className="bg-foreground absolute top-1/2 left-0 h-[3px] -translate-y-1/2 rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>
        <AndamioText
          variant="small"
          className="text-muted-foreground shrink-0 font-mono text-[11px] tabular-nums"
        >
          {totalLessons > 1 && (
            <>
              Lesson {lessonPosition} of {totalLessons} ·{" "}
            </>
          )}
          {percent}
          <span className="hidden sm:inline">% read</span>
          <span className="sm:hidden">%</span>
        </AndamioText>
      </div>
    </div>
  );
}
