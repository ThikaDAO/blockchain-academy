"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { ModuleIcon } from "~/components/icons";
import { BRANDING, SIDEBAR_LAYOUT } from "~/config";
import { cn } from "~/lib/utils";

interface SidebarHeaderProps {
  /**
   * Header variant:
   * - "logo": Shows the horizontal brand logo image
   * - "studio": Shows ModuleIcon badge with text
   */
  variant?: "logo" | "studio";

  /**
   * Subtitle text (used with "studio" variant).
   * Defaults to "Studio".
   */
  subtitle?: string;

  /**
   * Link destination when clicking the header.
   * Defaults to "/" for logo variant, "/dashboard" for studio.
   */
  href?: string;

  /**
   * Additional class names for the container.
   */
  className?: string;
}

/**
 * Consistent sidebar header component.
 *
 * Supports two variants:
 * - "logo" (default): Displays the brand logo image, theme-aware
 * - "studio": Displays a ModuleIcon badge with app name and subtitle
 */
export function SidebarHeader({
  variant = "logo",
  subtitle = "Studio",
  href,
  className,
}: SidebarHeaderProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch - theme is undefined on server
  useEffect(() => {
    setMounted(true);
  }, []);

  // Select logo based on theme (default to light for SSR)
  const logoSrc =
    mounted && resolvedTheme === "dark"
      ? BRANDING.logo.horizontalDark
      : BRANDING.logo.horizontal;

  const linkHref = href ?? (variant === "logo" ? "/" : "/dashboard");
  const headerHeight =
    variant === "logo"
      ? SIDEBAR_LAYOUT.headerHeight
      : SIDEBAR_LAYOUT.compactHeaderHeight;

  if (variant === "studio") {
    return (
      <div
        className={cn(
          "border-sidebar-border flex items-center gap-2.5 border-b px-3",
          headerHeight,
          className,
        )}
      >
        <div className="bg-primary text-primary-foreground flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md">
          <ModuleIcon className="h-3.5 w-3.5" />
        </div>
        <Link href={linkHref} className="flex min-w-0 flex-col">
          <span className="text-sidebar-foreground truncate text-sm font-semibold">
            {BRANDING.name}
          </span>
          <span className="text-muted-foreground truncate text-[9px] leading-tight">
            {subtitle}
          </span>
        </Link>
      </div>
    );
  }

  // Default: logo variant
  return (
    <div
      className={cn(
        "border-sidebar-border flex items-center border-b px-3",
        headerHeight,
        className,
      )}
    >
      <Link href={linkHref}>
        <Image
          src={logoSrc}
          alt={BRANDING.name}
          width={120}
          height={28}
          priority
        />
      </Link>
    </div>
  );
}
