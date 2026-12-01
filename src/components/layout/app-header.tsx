"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

import { BRANDING } from "~/config";
import { MobileNav } from "./mobile-nav";
import { ProfileMenu } from "./profile-menu";

/**
 * Mobile-only header.
 *
 * Desktop has no top bar at all: the sidebar carries navigation and identity, and
 * a page contributes its own title. What remains here is the three things a small
 * screen genuinely needs at the top edge: a way to open the rail, the brand, and
 * the account menu.
 *
 * This replaces the orange AuthStatusBar, which printed wallet name, auth state
 * and the alias across the top of every screen while the sidebar footer printed
 * the same alias and address again.
 */
export function AppHeader() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const logoSrc =
    mounted && resolvedTheme === "dark"
      ? BRANDING.logo.horizontalDark
      : BRANDING.logo.horizontal;

  return (
    <header className="border-border bg-background flex h-12 shrink-0 items-center justify-between gap-2 border-b px-2 md:hidden">
      <div className="flex min-w-0 items-center gap-1">
        <MobileNav />
        <Link href="/" className="min-w-0">
          <Image
            src={logoSrc}
            alt={BRANDING.name}
            width={92}
            height={22}
            priority
          />
        </Link>
      </div>

      <ProfileMenu variant="header" />
    </header>
  );
}
