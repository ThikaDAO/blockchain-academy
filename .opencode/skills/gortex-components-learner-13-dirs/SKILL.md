---
name: gortex-components-learner-13-dirs
description: "Work in the components/learner +13 dirs area — 147 symbols across 18 files (62% cohesion)"
---

# components/learner +13 dirs

147 symbols | 18 files | 62% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/project/[projectid]/[taskhash]/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/commitments/page.tsx`
- `src/config/sidebar.ts`
- `src/data/import-parser.ts`
- `src/hooks/api/project/use-project-manager.ts`
- `src/ui/components/courses/course-card.tsx`
- `src/ui/components/dashboard/contributing-projects-summary.tsx`
- `src/ui/components/dashboard/student-accomplishments.tsx`
- `src/ui/components/feedback/feedback-dialog.tsx`
- `src/ui/components/learner/assignment-commitment-shared.tsx`
- `src/ui/components/learner/my-learning.tsx`
- `src/ui/components/learner/project-unlock-progress.tsx`
- `src/ui/components/project/prerequisite-list.tsx`
- `src/ui/components/projects/project-card.tsx`
- `src/ui/components/studio/treasury-balance-card.tsx`
- `src/ui/components/tx/tasks-assess.tsx`
- `src/ui/components/tx/tasks-manage.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | toUpperCase, charAt, toFixed, slice |
| `src/app/(app)/project/[projectid]/[taskhash]/page.tsx` | truncateAlias, maxLength, alias |
| `src/app/(studio)/studio/project/[projectid]/commitments/page.tsx` | isAuthenticated, projectError, resetAssessment, assessTx, setPendingDecision, ... |
| `src/config/sidebar.ts` | end, address, truncateWalletAddress, start |
| `src/data/import-parser.ts` | title, trimmed, lines, contentMarkdown, i, ... |
| `src/hooks/api/project/use-project-manager.ts` | queryClient, useInvalidateManagerProjects |
| `src/ui/components/courses/course-card.tsx` | imageUrl, description, CourseCard, title, teachers, ... |
| `src/ui/components/dashboard/contributing-projects-summary.tsx` | projects, refetch, isLoading, error, ContributingProjectsSummary, ... |
| `src/ui/components/dashboard/student-accomplishments.tsx` | CredentialRow, label |
| `src/ui/components/feedback/feedback-dialog.tsx` | error, setHappened, jwt, setExpected, setError, ... |
| `src/ui/components/learner/assignment-commitment-shared.tsx` | TxConfirmationProgress |
| `src/ui/components/learner/my-learning.tsx` | courseId, EnrolledCourseCard, title, isCompleted |
| `src/ui/components/learner/project-unlock-progress.tsx` | courseLabel, course, MissingPrereqLabel |
| `src/ui/components/project/prerequisite-list.tsx` | modules, courseId, sltHash, mod, label, ... |
| `src/ui/components/projects/project-card.tsx` | prerequisites, showImage, progress, ProjectCard, setImageError, ... |
| `src/ui/components/studio/treasury-balance-card.tsx` | totalLovelace, TreasuryBalanceCard |
| `src/ui/components/tx/tasks-assess.tsx` | status, onComplete, actionText |
| `src/ui/components/tx/tasks-manage.tsx` | onComplete, actionText, status |

## Entry Points

- `src/app/(studio)/studio/project/[projectid]/commitments/page.tsx::ProjectCommitmentsPage`
- `src/ui/components/feedback/feedback-dialog.tsx::FeedbackDialog`

## Connected Communities

- **components/courses +28 dirs** (16 cross-edges)
- **api/course +20 dirs** (5 cross-edges)
- **components/ui +22 dirs** (4 cross-edges)
- **wizard/steps +14 dirs** (4 cross-edges)
- **. +6 dirs** (3 cross-edges)
- **components/tx +12 dirs** (3 cross-edges)
- **components/tx +16 dirs** (2 cross-edges)
- **components/tx +8 dirs** (2 cross-edges)
- **. +4 dirs** (1 cross-edges)
- **client-server +8 dirs** (1 cross-edges)
- **components/dashboard +4 dirs** (1 cross-edges)
- **components/providers +4 dirs** (1 cross-edges)
- **data +11 dirs** (1 cross-edges)
- **components/auth +9 dirs** (1 cross-edges)
- **(studio)/studio +6 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-7")
explore(operation:"context", task:"understand components/learner +13 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/(studio)/studio/project/[projectid]/commitments/page.tsx::ProjectCommitmentsPage"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
