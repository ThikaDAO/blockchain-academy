---
name: gortex-components-dashboard-4-dirs
description: "Work in the components/dashboard +4 dirs area — 78 symbols across 12 files (72% cohesion)"
---

# components/dashboard +4 dirs

78 symbols | 12 files | 72% cohesion

## When to Use

Use this skill when working on files in:
- `src/app/(app)/dashboard/page.tsx`
- `src/contexts/dashboard-context.tsx`
- `src/hooks/api/use-dashboard.ts`
- `src/ui/components/andamio/andamio-card-icon-header.tsx`
- `src/ui/components/dashboard/access-token-confirmation-alert.tsx`
- `src/ui/components/dashboard/managing-projects-summary.tsx`
- `src/ui/components/dashboard/on-chain-status.tsx`
- `src/ui/components/dashboard/owned-courses-summary.tsx`
- `src/ui/components/dashboard/pending-assessments-summary.tsx`
- `src/ui/components/dashboard/pending-reviews-summary.tsx`
- `src/ui/components/dashboard/post-mint-auth-prompt.tsx`
- `src/ui/components/dashboard/welcome-hero.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `src/app/(app)/dashboard/page.tsx` | hasAccessToken, payload, isAuthenticated, jwt, jwtExpiration, ... |
| `src/contexts/dashboard-context.tsx` | DashboardProvider, context, useDashboardData, error, refetch, ... |
| `src/hooks/api/use-dashboard.ts` | useDashboard, dashboardKeys.user, authenticatedFetch, isAuthenticated |
| `src/ui/components/andamio/andamio-card-icon-header.tsx` | titleElement, AndamioCardIconHeader, hasBadge, TitleTag, titleNode |
| `src/ui/components/dashboard/access-token-confirmation-alert.tsx` | AccessTokenConfirmationAlertProps, _props, AccessTokenConfirmationAlert |
| `src/ui/components/dashboard/managing-projects-summary.tsx` | isLoading, error, projects, refetch, managingProjects, ... |
| `src/ui/components/dashboard/on-chain-status.tsx` | allCourses, enrolledCourses, OnChainStatus, courseCount, completedCourses, ... |
| `src/ui/components/dashboard/owned-courses-summary.tsx` | error, refetch, teacher, OwnedCoursesSummary, isLoading, ... |
| `src/ui/components/dashboard/pending-assessments-summary.tsx` | sortedAssessments, PendingAssessmentsSummary, isLoading, pendingAssessments, refetch, ... |
| `src/ui/components/dashboard/pending-reviews-summary.tsx` | error, refetch, sortedReviews, PendingReviewsSummary, totalPending, ... |
| `src/ui/components/dashboard/post-mint-auth-prompt.tsx` | authenticate, timestamp, isRecent, steps, isAuthenticating, ... |
| `src/ui/components/dashboard/welcome-hero.tsx` | WelcomeHero |

## Connected Communities

- **components/courses +28 dirs** (10 cross-edges)
- **components/learner +13 dirs** (8 cross-edges)
- **components/auth +9 dirs** (3 cross-edges)
- **api/course +20 dirs** (3 cross-edges)
- **components/ui +22 dirs** (3 cross-edges)
- **data +7 dirs** (2 cross-edges)
- **. +2 dirs · mutationFn** (1 cross-edges)
- **data +11 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-202")
explore(operation:"context", task:"understand components/dashboard +4 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
