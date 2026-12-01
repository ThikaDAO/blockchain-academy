"use client";

import React from "react";
import Link from "next/link";

import { AndamioBadge } from "~/components/andamio/andamio-badge";
import { AndamioText } from "~/components/andamio/andamio-text";
import { NextIcon } from "~/components/icons";
import { cn } from "~/lib/utils";

export interface WorkQueueItem {
  /** Stable key. */
  id: string;
  /** What the item is: a course, a module, a submission. */
  title: string;
  /** Who or what it concerns, and how long it has been waiting. */
  meta?: string;
  /** Where the action happens. */
  href: string;
  /** Optional count for grouped rows. */
  count?: number;
  /** `waiting` is informational, `action` means the ball is in this reader's court. */
  tone?: "waiting" | "action";
}

export interface WorkQueueProps {
  items: WorkQueueItem[];
  /** Shown when the list is empty. Silence reads as a bug. */
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

/**
 * A queue, not a mailbox.
 *
 * The category's operator surfaces (Google Classroom's "To review", Teachable's
 * course table) lead with what is waiting and put the action on the row. This is
 * the shared shape for that, in both shells.
 *
 * Deliberately stateless: an item leaves the list when the work is done, so there
 * is no read/unread flag to store. That is what makes it free.
 */
export function WorkQueue({
  items,
  emptyTitle = "Nothing waiting",
  emptyDescription,
  className,
}: WorkQueueProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border px-4 py-8 text-center">
        <AndamioText variant="small" className="font-medium">
          {emptyTitle}
        </AndamioText>
        {emptyDescription && (
          <AndamioText variant="small" className="mt-1 text-xs text-muted-foreground">
            {emptyDescription}
          </AndamioText>
        )}
      </div>
    );
  }

  return (
    <ul className={cn("divide-y divide-border rounded-lg border border-border", className)}>
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={item.href}
            className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/40 focus-visible:bg-muted/40 focus-visible:outline-none"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="truncate text-sm font-medium text-foreground">
                  {item.title}
                </span>
                {typeof item.count === "number" && item.count > 0 && (
                  <AndamioBadge
                    variant={item.tone === "action" ? "default" : "secondary"}
                    className="shrink-0 text-[10px]"
                  >
                    {item.count}
                  </AndamioBadge>
                )}
              </div>
              {item.meta && (
                <span className="mt-0.5 block truncate font-mono text-[11px] text-muted-foreground">
                  {item.meta}
                </span>
              )}
            </div>

            <span
              className={cn(
                "shrink-0 whitespace-nowrap text-xs",
                item.tone === "action"
                  ? "font-medium text-primary"
                  : "text-muted-foreground",
              )}
            >
              {item.tone === "action" ? "Review" : "View"}
            </span>
            <NextIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
