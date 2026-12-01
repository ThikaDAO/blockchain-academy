"use client";

import React from "react";

import { computeScrollProgress } from "~/lib/scroll-progress";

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

/**
 * How far the reader has scrolled through `node`'s scroll container, 0 to 1.
 *
 * Takes the node itself rather than a ref object on purpose: this page renders a
 * loading branch first, so a ref-based effect would run once with `current` null
 * and never re-run (ref objects are stable). Pass `ref={setNode}` and the effect
 * re-runs the moment the real element mounts.
 *
 * The app shell keeps `body` from scrolling, so the container is whichever
 * ancestor handles overflow, not the window.
 */
export function useScrollProgress(node: HTMLElement | null): number {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (!node) return;

    const scroller = findScrollParent(node);
    let frame = 0;

    const measure = () => {
      frame = 0;
      setProgress(
        computeScrollProgress(
          scroller.scrollTop,
          scroller.scrollHeight,
          scroller.clientHeight,
        ),
      );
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

  return progress;
}
