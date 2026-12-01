/**
 * How far through a page of text the reader is.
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
