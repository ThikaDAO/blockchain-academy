"use client";

import React from "react";

import { FeedbackDialog } from "~/components/feedback/feedback-dialog";
import { PendingTxIndicator } from "~/components/tx/pending-tx-indicator";
import { ProfileMenu } from "./profile-menu";
import { cn } from "~/lib/utils";

interface SidebarUserSectionProps {
  /**
   * Styling variant:
   * - "compact": desktop rail
   * - "expanded": mobile drawer
   */
  variant?: "compact" | "expanded";
  /** Callback after sign out, e.g. to close the mobile drawer. */
  onSignOut?: () => void;
  /** @deprecated use onSignOut; kept so existing callers keep compiling. */
  onDisconnect?: () => void;
  /** @deprecated the account menu always offers sign out. */
  showDisconnect?: boolean;
  className?: string;
}

/**
 * The bottom of the rail: pending work, then the person.
 *
 * This used to be a stacked block: pending transactions, a panel repeating the
 * alias and wallet address, a report-a-bug button, and a sign-out button. The
 * identity panel and sign out moved into ProfileMenu, which is now the only place
 * identity appears at all (the top bar used to print the wallet name, the auth
 * state and the alias too). What is left is a row: the account menu, plus one
 * icon for reporting a problem.
 */
export function SidebarUserSection({
  variant = "compact",
  onSignOut,
  onDisconnect,
  className,
}: SidebarUserSectionProps) {
  const isExpanded = variant === "expanded";

  return (
    <div
      className={cn("border-sidebar-border space-y-2 border-t p-2", className)}
    >
      <PendingTxIndicator variant={variant} />

      <div className="flex items-center gap-1">
        <ProfileMenu
          variant="sidebar"
          onSignOut={onSignOut ?? onDisconnect}
          className={isExpanded ? "h-10 text-base" : undefined}
        />
        <FeedbackDialog isExpanded={false} />
      </div>
    </div>
  );
}
