"use client";

import React from "react";

import {
  computeScreenPosition,
  computeScrollProgress,
} from "~/lib/scroll-progress";

/** Walk up until an ancestor actually scrolls. */
function findScrollParent(node: HTMLElement | null): HTMLElement {
  let current = node?.parentElement ?? null;
  while (current) {
    const overflowY = getComputedStyle(current).overflowY;
    if (overflowY === "auto" || overflowY === "scroll") return current;
    current = current.parentElement;
  }
  return document.documentElement;
}

export interface ReadingMetrics {
  /** 0 at the top, 1 at the bottom. */
  progress: number;
  /** Which screenful the reader is on, Kindle-style. */
  screen: number;
  screens: number;
}

/**
 * Reading position through `node`'s scroll container, plus a seek function.
 *
 * Takes the node rather than a ref object on purpose: these pages render a
 * loading branch first, so a ref-based effect runs once with `current` null and
 * never re-runs (ref objects are stable). Pass `ref={setNode}` and the effect
 * re-runs the moment the real element mounts.
 *
 * The app shell keeps `body` from scrolling, so the container is whichever
 * ancestor handles overflow, not the window.
 */
export function useReadingMetrics(
  node: HTMLElement | null,
): ReadingMetrics & { seek: (fraction: number) => void } {
  const [metrics, setMetrics] = React.useState<ReadingMetrics>({
    progress: 0,
    screen: 1,
    screens: 1,
  });
  const scrollerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!node) return;

    const scroller = findScrollParent(node);
    scrollerRef.current = scroller;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      setMetrics({
        progress: computeScrollProgress(scrollTop, scrollHeight, clientHeight),
        ...computeScreenPosition(scrollTop, scrollHeight, clientHeight),
      });
    };

    const onScroll = () => {
      // One measurement per frame: scroll fires far more often than paint.
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [node]);

  const seek = React.useCallback((fraction: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const max = scroller.scrollHeight - scroller.clientHeight;
    if (max <= 0) return;
    scroller.scrollTo({ top: Math.min(1, Math.max(0, fraction)) * max });
  }, []);

  return { ...metrics, seek };
}
