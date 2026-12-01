"use client";

import React from "react";

import { useAndamioAuth } from "~/hooks/auth/use-andamio-auth";
import { DashboardProvider } from "~/contexts/dashboard-context";
import { AndamioPageHeader, AndamioText, AndamioBadge } from "~/components/andamio";
import { PendingReviewsSummary } from "~/components/dashboard/pending-reviews-summary";
import { PendingAssessmentsSummary } from "~/components/dashboard/pending-assessments-summary";
import { OwnedCoursesSummary } from "~/components/dashboard/owned-courses-summary";
import { ManagingProjectsSummary } from "~/components/dashboard/managing-projects-summary";

/**
 * Operator overview.
 *
 * The operator home. Everything here is about running courses and projects, not
 * about learning, so it lives under /studio rather than on the learner dashboard.
 * It reuses the four dashboard cards unchanged; they read from DashboardProvider.
 */
export default function StudioOverviewPage() {
  const { user } = useAndamioAuth();
  const accessTokenAlias = user?.accessTokenAlias;

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto w-full max-w-5xl space-y-6 p-4 sm:p-6">
        <AndamioPageHeader
          title="Operator overview"
          description="Courses you teach or own, projects you manage, and the work waiting on you."
          badge={<AndamioBadge variant="secondary">Studio</AndamioBadge>}
        />

        <DashboardProvider>
          <section className="space-y-4">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Waiting on you
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <PendingReviewsSummary accessTokenAlias={accessTokenAlias} />
              <PendingAssessmentsSummary accessTokenAlias={accessTokenAlias} />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              What you run
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <OwnedCoursesSummary accessTokenAlias={accessTokenAlias} />
              <ManagingProjectsSummary accessTokenAlias={accessTokenAlias} />
            </div>
          </section>
        </DashboardProvider>

        <AndamioText variant="small" className="text-muted-foreground">
          Roles here come from the chain: you appear as a teacher or manager because an
          owner added your alias, not because you selected it.
        </AndamioText>
      </div>
    </div>
  );
}
