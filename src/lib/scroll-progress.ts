/**
 * Scroll position, in the two shapes a reading UI needs.
 *
 * Pure so it can be tested: the hook is a thin wrapper around this.
 * A page shorter than the viewport is already "read", so it reports 1 rather
 * than dividing by zero.
 */
export function computeScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const max = scrollHeight - clientHeight;
  if (!Number.isFinite(max) || max <= 0) return 1;
  const ratio = scrollTop / max;
  if (!Number.isFinite(ratio)) return 0;
  return Math.min(1, Math.max(0, ratio));
}

/**
 * Which screenful the reader is on, Kindle-style: "2 of 5".
 *
 * A lesson is continuous text, so there are no real pages. Screens is the honest
 * unit: it is what the reader actually sees, and it counts 1-based so the top of
 * a lesson reads "1 of 5" rather than "0".
 *
 * Derived from the progress fraction rather than from `scrollTop / clientHeight`
 * so the two ends agree with the bar: at the top you are on 1, and at the bottom
 * — one pixel or a thousand past it — you are on the last screen, not on the
 * second to last.
 */
export function computeScreenPosition(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): { screen: number; screens: number } {
  if (
    !Number.isFinite(scrollHeight) ||
    !Number.isFinite(clientHeight) ||
    clientHeight <= 0 ||
    scrollHeight <= clientHeight
  ) {
    return { screen: 1, screens: 1 };
  }
  const screens = Math.max(1, Math.ceil(scrollHeight / clientHeight));
  const progress = computeScrollProgress(scrollTop, scrollHeight, clientHeight);
  const screen = Math.min(screens, 1 + Math.floor(progress * (screens - 1)));
  return { screen, screens };
}
