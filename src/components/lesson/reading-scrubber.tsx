"use client";

import React from "react";

import { AndamioText } from "~/components/andamio";
import { type ReadingMetrics } from "~/hooks/ui/use-scroll-progress";

export interface ReadingScrubberProps {
  metrics: ReadingMetrics;
  /** Jump to a fraction of the lesson, 0 to 1. */
  onSeek: (fraction: number) => void;
}

/**
 * Kindle's bottom bar: where you are, how much is left, and a way to move.
 *
 * A lesson is continuous text, so the unit is a screenful rather than a page:
 * "Screen 2 of 5 · 38%". The track doubles as a scrubber, because a progress bar
 * that cannot be dragged is decoration.
 *
 * The track is a div rather than <input type="range">: a native range needs
 * appearance-none plus vendor pseudo-elements to look like a hairline, and the
 * moment you remove the native appearance you also remove the track. Click and
 * arrow keys are enough for a position indicator.
 */
export function ReadingScrubber({ metrics, onSeek }: ReadingScrubberProps) {
  const percent = Math.round(metrics.progress * 100);
  const trackRef = React.useRef<HTMLDivElement>(null);

  const seekFromPointer = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const { left, width } = track.getBoundingClientRect();
    if (width <= 0) return;
    onSeek((clientX - left) / width);
  };

  return (
    <div className="border-border bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky bottom-0 z-20 border-t backdrop-blur">
      <div className="mx-auto flex w-full max-w-[46rem] items-center gap-4 px-4 py-2">
        <div
          ref={trackRef}
          role="slider"
          tabIndex={0}
          aria-label="Reading position"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}% through the lesson`}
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
          Screen {metrics.screen} of {metrics.screens} · {percent}%
        </AndamioText>
      </div>
    </div>
  );
}
