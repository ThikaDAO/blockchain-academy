"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useAndamioAuth } from "~/hooks/auth/use-andamio-auth";
import { useStudentCourses } from "~/hooks/api";
import { useStudentCredentials } from "~/hooks/api/course/use-student-credentials";
import { CredentialBadgeCard } from "~/components/learner/credential-badge-card";
import {
  WalletAssetEmpty,
  WalletAssetRow,
  WalletBalanceCard,
} from "~/components/wallet/wallet-balance-card";
import {
  formatQuantity,
  useWalletBalance,
} from "~/hooks/wallet/use-wallet-balance";
import { ConnectWalletGate } from "~/components/auth/connect-wallet-gate";
import { useWallet } from "@meshsdk/react";
import {
  AndamioPageHeader,
  AndamioPageLoading,
  AndamioEmptyState,
  AndamioButton,
} from "~/components/andamio";
import {
  AndamioCard,
  AndamioCardContent,
  AndamioCardHeader,
} from "~/components/andamio/andamio-card";
import { AndamioBadge } from "~/components/andamio/andamio-badge";
import { AndamioText } from "~/components/andamio/andamio-text";
import { AndamioCardIconHeader } from "~/components/andamio/andamio-card-icon-header";
import {
  CredentialIcon,
  CourseIcon,
  OnChainIcon,
  ExternalLinkIcon,
  ContributorIcon,
} from "~/components/icons";

/**
 * Credentials Page
 *
 * Displays all credentials (completed courses) earned by the authenticated user.
 * Uses the merged student courses endpoint and filters by enrollment_status.
 *
 * API Endpoint: POST /api/v2/course/student/courses/list
 */
export default function CredentialsPage() {
  const { user } = useAndamioAuth();
  const { connected } = useWallet();
  const [tab, setTab] = useState<"assets" | "single" | "credentials">(
    "credentials",
  );
  const wallet = useWalletBalance();

  const {
    data: studentCourses,
    isLoading,
    error,
    refetch,
  } = useStudentCourses();

  // Filter to only completed courses
  const completedCourses = useMemo(() => {
    if (!studentCourses) return [];
    return studentCourses.filter(
      (course) => course.enrollmentStatus === "completed",
    );
  }, [studentCourses]);

  // Awards, as (course policy id, SLT hash) pairs. The badge service renders
  // exactly this pair, so nothing else is needed to show the artifact.
  const { data: courseCredentials } = useStudentCredentials();
  const badges = useMemo(
    () =>
      (courseCredentials ?? []).flatMap((entry) =>
        entry.claimedCredentials.map((sltHash) => ({
          courseId: entry.courseId,
          courseTitle: entry.courseTitle,
          sltHash,
        })),
      ),
    [courseCredentials],
  );

  // No wallet, no wallet. Everything after this point needs one, and needs
  // nothing else: balances come from the extension, credentials do not.
  if (!connected) {
    return (
      <ConnectWalletGate
        title="My Wallet"
        description="Connect your wallet to see your balance, your assets and your credentials"
      />
    );
  }

  const credentialsLoading = isLoading;

  const credentialsError = error;
  const needsAccessToken = !user?.accessTokenAlias;

  // Credentials display
  return (
    <div className="space-y-6">
      <AndamioPageHeader
        title="My Credentials"
        description={
          completedCourses.length > 0
            ? `You have earned ${completedCourses.length} on-chain ${completedCourses.length === 1 ? "credential" : "credentials"}`
            : "Your wallet, your assets, and the credentials you have earned"
        }
        action={
          <Link href="/course">
            <AndamioButton variant="outline">
              <CourseIcon className="mr-2 h-4 w-4" />
              Browse More Courses
            </AndamioButton>
          </Link>
        }
      />

      {/* The wallet itself: balance, address, and the two things you do with it */}
      <WalletBalanceCard />

      {/* Tabs: what the wallet holds */}
      <div className="border-border flex gap-1 border-b">
        {(
          [
            ["assets", `Assets (${wallet.tokens.length})`],
            ["single", `Single-copy (${wallet.singleCopies.length})`],
            ["credentials", `Credentials (${completedCourses.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={
              tab === key
                ? "border-primary -mb-px border-b-2 px-3 py-2 text-sm font-medium"
                : "text-muted-foreground hover:text-foreground -mb-px border-b-2 border-transparent px-3 py-2 text-sm"
            }
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "assets" && (
        <div className="divide-border divide-y">
          {wallet.tokens.length === 0 ? (
            <WalletAssetEmpty
              title="No tokens"
              description="Tokens and project assets you hold in this wallet will appear here."
              href="/course"
              cta="Browse courses"
            />
          ) : (
            wallet.tokens.map((token) => (
              <WalletAssetRow
                key={token.unit}
                name={token.name}
                quantity={formatQuantity(token.quantity)}
                policyId={token.policyId}
              />
            ))
          )}
        </div>
      )}

      {tab === "single" && (
        <div className="divide-border divide-y">
          {wallet.singleCopies.length === 0 ? (
            <WalletAssetEmpty
              title="Nothing single-copy yet"
              description="Credentials and one-of-one assets show here. A single copy is a heuristic, not a promise: without metadata the app cannot tell an NFT from a token you hold one of."
              href="/course"
              cta="Earn your first credential"
            />
          ) : (
            wallet.singleCopies.map((asset) => (
              <WalletAssetRow
                key={asset.unit}
                name={asset.name}
                quantity="1"
                policyId={asset.policyId}
              />
            ))
          )}
        </div>
      )}

      {tab === "credentials" && (
        <>
          {needsAccessToken ? (
            <AndamioEmptyState
              icon={CredentialIcon}
              title="Access Token Required"
              description="Credentials belong to an Andamio access token, not to a wallet. Mint one from your dashboard to see what you have earned."
              action={
                <Link href="/dashboard">
                  <AndamioButton>Go to Dashboard</AndamioButton>
                </Link>
              }
            />
          ) : credentialsLoading ? (
            <AndamioPageLoading variant="list" />
          ) : credentialsError ? (
            <AndamioEmptyState
              icon={CredentialIcon}
              title="Unable to Load Credentials"
              description="There was an error loading your credentials from the blockchain."
              action={
                <AndamioButton onClick={() => refetch()}>
                  Try Again
                </AndamioButton>
              }
            />
          ) : (
            <>
              {/* Summary Card */}
              <AndamioCard>
                <AndamioCardContent className="py-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/20 flex h-12 w-12 items-center justify-center rounded-full">
                        <CredentialIcon className="text-primary h-6 w-6" />
                      </div>
                      <div>
                        <AndamioText className="text-2xl font-bold">
                          {completedCourses.length}
                        </AndamioText>
                        <AndamioText variant="muted">
                          {completedCourses.length === 1
                            ? "Credential Earned"
                            : "Credentials Earned"}
                        </AndamioText>
                      </div>
                    </div>
                    <div className="text-muted-foreground flex items-center gap-2">
                      <OnChainIcon className="h-4 w-4" />
                      <AndamioText variant="small">
                        Verified on Cardano
                      </AndamioText>
                    </div>
                  </div>
                </AndamioCardContent>
              </AndamioCard>

              {/* Badges: the artifact, not a row with an "Earned" badge. Rendered from the
          policy id and SLT hash the credentials endpoint already returns. */}
              {badges.length > 0 && (
                <div className="space-y-3">
                  <div>
                    <AndamioText className="text-sm font-medium">
                      Your badges
                    </AndamioText>
                    <AndamioText
                      variant="small"
                      className="text-muted-foreground"
                    >
                      Each badge encodes its course policy and credential hash
                      in the artwork, so anyone can check it without a wallet.
                    </AndamioText>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {badges.map((badge) => (
                      <CredentialBadgeCard
                        key={`${badge.courseId}.${badge.sltHash}`}
                        policyId={badge.courseId}
                        sltHash={badge.sltHash}
                        courseTitle={badge.courseTitle}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Credentials Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {completedCourses.map((course) => (
                  <AndamioCard
                    key={course.courseId}
                    className="group transition-shadow hover:shadow-md"
                  >
                    <AndamioCardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <AndamioCardIconHeader
                          icon={CredentialIcon}
                          title="Course Credential"
                          iconColor="text-primary"
                        />
                        <AndamioBadge status="success">Earned</AndamioBadge>
                      </div>
                    </AndamioCardHeader>
                    <AndamioCardContent className="space-y-4">
                      {/* Course Title */}
                      {course.title && (
                        <div className="space-y-1">
                          <AndamioText
                            variant="small"
                            className="text-muted-foreground text-xs tracking-wide uppercase"
                          >
                            Course
                          </AndamioText>
                          <AndamioText className="font-medium">
                            {course.title}
                          </AndamioText>
                        </div>
                      )}

                      {/* Course ID */}
                      <div className="space-y-1">
                        <AndamioText
                          variant="small"
                          className="text-muted-foreground text-xs tracking-wide uppercase"
                        >
                          Course ID
                        </AndamioText>
                        <code className="bg-muted block truncate rounded px-2 py-1 font-mono text-xs">
                          {course.courseId}
                        </code>
                      </div>

                      {/* On-chain info */}
                      <div className="text-muted-foreground flex items-center gap-2">
                        <OnChainIcon className="h-3.5 w-3.5" />
                        <AndamioText variant="small" className="text-xs">
                          Verified on Cardano blockchain
                        </AndamioText>
                      </div>

                      {/* Actions */}
                      <div className="space-y-1">
                        <Link
                          href={`/course/${course.courseId}`}
                          className="hover:bg-muted/50 -mx-2 flex items-center justify-between rounded-md p-2 transition-colors"
                        >
                          <AndamioText
                            variant="small"
                            className="text-primary font-medium"
                          >
                            View Course
                          </AndamioText>
                          <ExternalLinkIcon className="text-muted-foreground group-hover:text-primary h-4 w-4 transition-colors" />
                        </Link>
                        <Link
                          href="/project"
                          className="hover:bg-muted/50 -mx-2 flex items-center justify-between rounded-md p-2 transition-colors"
                        >
                          <div className="flex items-center gap-1.5">
                            <ContributorIcon className="text-muted-foreground h-3.5 w-3.5" />
                            <AndamioText
                              variant="small"
                              className="text-primary font-medium"
                            >
                              View eligible projects
                            </AndamioText>
                          </div>
                          <ExternalLinkIcon className="text-muted-foreground group-hover:text-primary h-4 w-4 transition-colors" />
                        </Link>
                      </div>
                    </AndamioCardContent>
                  </AndamioCard>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
