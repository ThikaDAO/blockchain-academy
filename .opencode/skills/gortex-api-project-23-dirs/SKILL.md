---
name: gortex-api-project-23-dirs
description: "Work in the api/project +23 dirs area — 172 symbols across 29 files (66% cohesion)"
---

# api/project +23 dirs

172 symbols | 29 files | 66% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/contributor/loading.tsx`
- `src/app/(app)/course/[coursenft]/[modulecode]/[moduleindex]/loading.tsx`
- `src/app/(app)/course/[coursenft]/[modulecode]/assignment/loading.tsx`
- `src/app/(app)/course/[coursenft]/[modulecode]/loading.tsx`
- `src/app/(app)/course/[coursenft]/loading.tsx`
- `src/app/(app)/course/[coursenft]/page.tsx`
- `src/app/(app)/course/loading.tsx`
- `src/app/(app)/credentials/loading.tsx`
- `src/app/(app)/dashboard/loading.tsx`
- `src/app/(app)/loading.tsx`
- `src/app/(app)/project/[projectid]/loading.tsx`
- `src/app/(app)/project/loading.tsx`
- `src/app/(app)/project/page.tsx`
- `src/app/(app)/task/[taskId]/loading.tsx`
- `src/app/(studio)/studio/course/[coursenft]/manage-learners/page.tsx`
- `src/app/(studio)/studio/course/[coursenft]/teacher/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/manage-contributors/page.tsx`
- `src/client-server/tx-watcher-store.ts`
- `src/data/commitment-utils.ts`
- `src/hooks/api/course/use-course-teacher.ts`
- `src/hooks/api/project/use-project-manager.ts`
- `src/hooks/api/project/use-project.ts`
- `src/hooks/api/project/use-treasury-report.test.ts`
- `src/ui/components/andamio/andamio-loading.tsx`
- `src/ui/components/andamio/andamio-states.tsx`
- `src/ui/components/editor/extensions/ImageBlock/ImageBlock.ts`
- `src/ui/components/tx/pending-tx-indicator.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | from, values |
| `src/app/(app)/contributor/loading.tsx` | ContributorLoading |
| `src/app/(app)/course/[coursenft]/[modulecode]/[moduleindex]/loading.tsx` | LessonLoading |
| `src/app/(app)/course/[coursenft]/[modulecode]/assignment/loading.tsx` | AssignmentLoading |
| `src/app/(app)/course/[coursenft]/[modulecode]/loading.tsx` | ModuleDetailLoading |
| `src/app/(app)/course/[coursenft]/loading.tsx` | CourseDetailLoading |
| `src/app/(app)/course/[coursenft]/page.tsx` | CourseDetailPage |
| `src/app/(app)/course/loading.tsx` | CourseLoading |
| `src/app/(app)/credentials/loading.tsx` | CredentialsLoading |
| `src/app/(app)/dashboard/loading.tsx` | DashboardLoading |
| `src/app/(app)/loading.tsx` | AppLoading |
| `src/app/(app)/project/[projectid]/loading.tsx` | ProjectDetailLoading |
| `src/app/(app)/project/loading.tsx` | ProjectLoading |
| `src/app/(app)/project/page.tsx` | searchParams, ProjectCatalogPage, setCategoryFilter, isAuthenticated, eligibilityMap, ... |
| `src/app/(app)/task/[taskId]/loading.tsx` | TaskDetailLoading |
| `src/app/(studio)/studio/course/[coursenft]/manage-learners/page.tsx` | course, params, courseId, courseLoading, commitments, ... |
| `src/app/(studio)/studio/course/[coursenft]/teacher/page.tsx` | handleBatchSubmit, commitmentsError, getCommitmentKey, setBatchTxResult, searchQuery, ... |
| `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx` | TaskLifecycleInfo |
| `src/app/(studio)/studio/project/[projectid]/manage-contributors/page.tsx` | totalAccepted, contributors, projectId, params, projectError, ... |
| `src/client-server/tx-watcher-store.ts` | clearAll, entry, transactions |
| `src/data/commitment-utils.ts` | a, existing, deriveHistoricalCommitments, existing, taskInfoMap, ... |
| `src/hooks/api/course/use-course-teacher.ts` | useTeacherAssignmentCommitments, authenticatedFetch, TeacherAssignmentCommitment, courseId, isAuthenticated |
| `src/hooks/api/project/use-project-manager.ts` | ManagerCommitmentTaskInfo, ManagerCommitmentsResponse, ManagerCommitment |
| `src/hooks/api/project/use-project.ts` | projectKeys.published, useProjects |
| `src/hooks/api/project/use-treasury-report.test.ts` | overrides, commitment |
| `src/ui/components/andamio/andamio-loading.tsx` | AndamioListLoading, AndamioSectionLoading, AndamioCardLoading, AndamioPageLoading |
| `src/ui/components/andamio/andamio-states.tsx` | LoadingState, mappedVariant |
| `src/ui/components/editor/extensions/ImageBlock/ImageBlock.ts` | ImageBlock.addCommands, setImageBlockAt, attrs |
| `src/ui/components/tx/pending-tx-indicator.tsx` | count, state, tx, selectPendingCount |

## Entry Points

- `src/app/(studio)/studio/course/[coursenft]/teacher/page.tsx::TeacherDashboardPage`
- `src/app/(app)/project/page.tsx::ProjectCatalogContent`

## Connected Communities

- **components/courses +28 dirs** (42 cross-edges)
- **components/tx +12 dirs** (8 cross-edges)
- **components/learner +13 dirs** (6 cross-edges)
- **api/course +20 dirs** (6 cross-edges)
- **. +6 dirs** (6 cross-edges)
- **. +8 dirs** (6 cross-edges)
- **components/ui +22 dirs** (4 cross-edges)
- **components/auth +9 dirs** (3 cross-edges)
- **data +7 dirs** (3 cross-edges)
- **data +11 dirs** (2 cross-edges)
- **wizard/steps +14 dirs** (2 cross-edges)
- **data +1 dirs · checkProjectEligibility** (1 cross-edges)
- **components/tx +16 dirs** (1 cross-edges)
- **api/course +2 dirs · isArray** (1 cross-edges)
- **api/course · useTeacherCommitmentsQueries** (1 cross-edges)
- **api/course +2 dirs · CreateCourseDialog** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-3")
explore(operation:"context", task:"understand api/project +23 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/(studio)/studio/course/[coursenft]/teacher/page.tsx::TeacherDashboardPage"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
