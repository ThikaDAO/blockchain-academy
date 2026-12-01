"use client";

import React from "react";
import { useRouter } from "next/navigation";

import { useAndamioAuth } from "~/hooks/auth/use-andamio-auth";
import { useViewerRoles } from "~/hooks/api/use-viewer-roles";
import { AndamioPageLoading } from "~/components/andamio";

/**
 * Route-level gate for the operator shell.
 *
 * The Studio is not a permission boundary (the gateway enforces roles on every
 * transaction), but a learner should never land in it by typing a URL. Non-operators
 * are sent back to their dashboard rather than shown a 404, so the route keeps
 * existing for the people who do have a role.
 *
 * Roles are on-chain membership, not a setting: `useViewerRoles` reads the counts
 * the dashboard endpoint already returns.
 */
export function RequireOperator({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated } = useAndamioAuth();
  const { isOperator, isLoading, isError } = useViewerRoles();

  React.useEffect(() => {
    // Wait for the counts before deciding; an operator briefly reads as a learner.
    // On a fetch error, fail open and let the per-route guards decide: kicking an
    // operator out because the dashboard endpoint hiccuped is worse than a dead end.
    if (isLoading || isError) return;
    if (!isOperator) {
      router.replace("/dashboard");
    }
  }, [isLoading, isError, isOperator, router]);

  if (isLoading) {
    return <AndamioPageLoading variant="cards" />;
  }

  if (isError) {
    return <>{children}</>;
  }

  if (!isAuthenticated || !isOperator) {
    return null;
  }

  return <>{children}</>;
}
