import Image, { type ImageProps } from "next/image";

import { shouldOptimiseImage } from "~/lib/image-host";

/**
 * Drop-in replacement for `next/image`.
 *
 * - Uses `next/image` (with optimization) when `shouldOptimiseImage` allows it.
 * - Falls back to a plain `<img>` for every other URL so the app never throws
 *   "hostname not configured" errors on user-submitted content.
 *
 * The allowlist lives in `~/config/image-hosts.json`, shared with
 * `next.config.js`, so the optimizer config and this check cannot drift.
 *
 * Usage is identical to `next/image`:
 *   <AndamioImage src={url} alt="..." fill className="object-cover" />
 */
export function AndamioImage({
  src,
  alt,
  className,
  onError,
  fill,
  priority,
  width,
  height,
  onClick,
  title,
  ...props
}: ImageProps) {
  const srcString = typeof src === "string" ? src : "";
  const useOptimized = !srcString || shouldOptimiseImage(srcString);

  if (useOptimized) {
    return (
      <Image
        src={src}
        alt={alt}
        className={className}
        onError={onError}
        fill={fill}
        priority={priority}
        width={width}
        height={height}
        onClick={onClick}
        title={title}
        {...props}
      />
    );
  }

  // Plain <img> for untrusted/unknown origins, bypassing the Next.js proxy.
  // Only carry over props that are valid on an <img>: the rest (sizes, quality,
  // loader, placeholder) are Next-specific and would warn in the DOM.
  const imgStyle = fill
    ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%" }
    : undefined;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={srcString}
      alt={alt}
      className={className}
      style={imgStyle}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      onClick={onClick}
      title={title}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={onError}
    />
  );
}
