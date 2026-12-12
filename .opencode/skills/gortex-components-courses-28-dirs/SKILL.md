---
name: gortex-components-courses-28-dirs
description: "Work in the components/courses +28 dirs area — 675 symbols across 56 files (71% cohesion)"
---

# components/courses +28 dirs

675 symbols | 56 files | 71% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/course/[coursenft]/[modulecode]/page.tsx`
- `src/app/(app)/course/[coursenft]/page.tsx`
- `src/app/(app)/course/page.tsx`
- `src/app/(app)/editor/loading.tsx`
- `src/app/(app)/project/[projectid]/[taskhash]/page.tsx`
- `src/app/(app)/project/[projectid]/contributor/page.tsx`
- `src/app/(app)/project/[projectid]/page.tsx`
- `src/app/(studio)/studio/course/[coursenft]/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/manage-treasury/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/page.tsx`
- `src/client-server/cardano-utils.ts`
- `src/client-server/features.ts`
- `src/client-server/tx-watcher-store.test.ts`
- `src/client-server/tx-watcher-store.ts`
- `src/contexts/dashboard-context.tsx`
- `src/data/celebration-store.ts`
- `src/data/course-filters.ts`
- `src/data/format-status.ts`
- `src/data/module-draft-store/index.ts`
- `src/data/treasury-report-utils.ts`
- `src/hooks/api/course/use-course-teacher.ts`
- `src/hooks/api/course/use-course.ts`
- `src/hooks/api/course/use-student-completions-for-prereqs.ts`
- `src/hooks/api/course/use-student-credentials.ts`
- `src/hooks/api/project/use-project-contributor.ts`
- `src/hooks/api/project/use-project-manager.ts`
- `src/hooks/api/project/use-project.ts`
- `src/hooks/api/project/use-treasury-report.ts`
- `src/hooks/api/use-dashboard.ts`
- `src/lib/constants.ts`
- `src/ui/components/andamio/andamio-celebration.tsx`
- `src/ui/components/andamio/andamio-dashboard-stat.tsx`
- `src/ui/components/andamio/andamio-section-header.tsx`
- `src/ui/components/andamio/andamio-table-container.tsx`
- `src/ui/components/auth/cli-auth-flow.tsx`
- `src/ui/components/courses/course-grid-view.tsx`
- `src/ui/components/courses/course-list-view.tsx`
- `src/ui/components/courses/course-stats-dashboard.tsx`
- `src/ui/components/courses/course-table-view.tsx`
- `src/ui/components/courses/course-ui.tsx`
- `src/ui/components/courses/lesson-media-section.tsx`
- `src/ui/components/courses/on-chain-slts-viewer.tsx`
- `src/ui/components/courses/owned-courses-list.tsx`
- `src/ui/components/dashboard/student-accomplishments.tsx`
- `src/ui/components/learner/my-learning.tsx`
- `src/ui/components/project/prerequisite-list.tsx`
- `src/ui/components/studio/project-managers-card.tsx`
- `src/ui/components/studio/studio-editor-pane.tsx`
- `src/ui/components/studio/studio-tabs.tsx`
- `src/ui/components/tx/burn-module-tokens.tsx`
- `src/ui/components/tx/course-prereqs-selector.tsx`
- `src/ui/components/tx/mint-module-tokens.tsx`
- `src/ui/components/ui/chart.tsx`
- `src/ui/components/ui/skeleton.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | isFinite, find, repeat, at, some, ... |
| `src/app/(app)/course/[coursenft]/[modulecode]/page.tsx` | moduleCode, hasClaimedModuleCredential, credentials, courseId, courseCredential |
| `src/app/(app)/course/[coursenft]/page.tsx` | totalSlts, courseLoading, teacherModulesLoading, courseTitle, studentCommitments, ... |
| `src/app/(app)/course/page.tsx` | draftCourses, coursesError, CoursePage, isLoading, enrollmentMap, ... |
| `src/app/(app)/editor/loading.tsx` | EditorLoading |
| `src/app/(app)/project/[projectid]/[taskhash]/page.tsx` | activeCommitment, pendingActionTxHash, willClaimRewards, commitmentStatus, preAssignedAlias, ... |
| `src/app/(app)/project/[projectid]/contributor/page.tsx` | commitments, cs, liveTasks, uniqueAvailableHashes, errorMessage, ... |
| `src/app/(app)/project/[projectid]/page.tsx` | completedTasks, submittedTaskHashes, completedTaskGroups, isAuthenticated, availableTasks, ... |
| `src/app/(studio)/studio/course/[coursenft]/page.tsx` | courseError, validTabs, unregisteredModules, modulesToBurn, resolvedCommitments, ... |
| `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx` | isAuthenticated, setError, getLifecycleIcon, availableTasks, liveTasks, ... |
| `src/app/(studio)/studio/project/[projectid]/manage-treasury/page.tsx` | draftTasks, handleSelectAllOnChain, handleSelectAll |
| `src/app/(studio)/studio/project/[projectid]/page.tsx` | resolvedCommitments, projectDetail, setImageUrl, handleSave, tasks, ... |
| `src/client-server/cardano-utils.ts` | formatLovelace, ada, lovelace, numericValue |
| `src/client-server/features.ts` | categoryFeatures, category, getEnabledFeatures |
| `src/client-server/tx-watcher-store.test.ts` | txHash, getEntry, get |
| `src/client-server/tx-watcher-store.ts` | txHash, getWatchedTx |
| `src/contexts/dashboard-context.tsx` | useOptionalDashboardData |
| `src/data/celebration-store.ts` | useCelebrationStore |
| `src/data/course-filters.ts` | draft, published, courses, total, calculateCourseStats, ... |
| `src/data/format-status.ts` | formatCommitmentStatus, status |
| `src/data/module-draft-store/index.ts` | cleanIntro, deleteSlt, newServerState, serverState, draft, ... |
| `src/data/treasury-report-utils.ts` | contributorAliases, uniqueTasks, deposits, treasuryBalance, payouts, ... |
| `src/hooks/api/course/use-course-teacher.ts` | queryFn, courses, rawCourses, validModules, coursesWithModules, ... |
| `src/hooks/api/course/use-course.ts` | courseKeys.active, useActiveCourses |
| `src/hooks/api/course/use-student-completions-for-prereqs.ts` | isError, isLoading, credentials, hasPrereqs, useStudentCompletionsForPrereqs, ... |
| `src/hooks/api/course/use-student-credentials.ts` | options, useStudentCredentials, studentCredentialKeys.list, authenticatedFetch, isAuthenticated |
| `src/hooks/api/project/use-project-contributor.ts` | queryFn, result, response, useContributorCommitments, authenticatedFetch, ... |
| `src/hooks/api/project/use-project-manager.ts` | projectId, transformManagerProject, useManagerTasks, isAuthenticated, authenticatedFetch, ... |
| `src/hooks/api/project/use-project.ts` | tasks, tasks, contributors, projectId, projectId, ... |
| `src/hooks/api/project/use-treasury-report.ts` | projectDetail, allAcceptedAssessments, tasks, date, slot, ... |
| `src/hooks/api/use-dashboard.ts` | transformProjectWithPrereqs, transformCourseSummary, api, api, transformProjects, ... |
| `src/lib/constants.ts` | getTransactionExplorerUrl, txHash |
| `src/ui/components/andamio/andamio-celebration.tsx` | particles, AndamioCelebration, active, dismiss, setParticles |
| `src/ui/components/andamio/andamio-dashboard-stat.tsx` | AndamioDashboardStat |
| `src/ui/components/andamio/andamio-section-header.tsx` | Heading, AndamioSectionHeader, headingClasses |
| `src/ui/components/andamio/andamio-table-container.tsx` | AndamioTableContainer |
| `src/ui/components/auth/cli-auth-flow.tsx` | url, searchParams, port, parseCliParams, redirectUri, ... |
| `src/ui/components/courses/course-grid-view.tsx` | CourseGridView |
| `src/ui/components/courses/course-list-view.tsx` | CourseListView |
| `src/ui/components/courses/course-stats-dashboard.tsx` | stats, CourseStatsDashboard |
| `src/ui/components/courses/course-table-view.tsx` | CourseTableView |
| `src/ui/components/courses/course-ui.tsx` | CourseStatusIcon, CourseStatusBadge, CourseManageButton, sizeClass, CourseModuleCount, ... |
| `src/ui/components/courses/lesson-media-section.tsx` | LessonMediaSection |
| `src/ui/components/courses/on-chain-slts-viewer.tsx` | truncatedHash, OnChainModuleCard, assignmentId, slts |
| `src/ui/components/courses/owned-courses-list.tsx` | error, moduleCounts, courses, OwnedCoursesList, isLoading, ... |
| `src/ui/components/dashboard/student-accomplishments.tsx` | totalCourses, totalCredentials, refetch, error, counts, ... |
| `src/ui/components/learner/my-learning.tsx` | allCourses, isLoading, dashboardData, DisplayCourse, MyLearning, ... |
| `src/ui/components/project/prerequisite-list.tsx` | PrerequisiteList |
| `src/ui/components/studio/project-managers-card.tsx` | isLoading, managers, ProjectManagersCard, project, projectOwner |
| `src/ui/components/studio/studio-editor-pane.tsx` | StudioFormSection |
| `src/ui/components/studio/studio-tabs.tsx` | searchParams, handleTabChange, StudioTabs, urlTab, gridCols, ... |
| `src/ui/components/tx/burn-module-tokens.tsx` | hashesToBurn, handleBurnModules |
| `src/ui/components/tx/course-prereqs-selector.tsx` | selectedCourseCount, handleSelectAll, selectionMap, handleToggleModule, selectedModuleCount, ... |
| `src/ui/components/tx/mint-module-tokens.tsx` | ui, moduleHashes, canMint, state, MintModuleTokens, ... |
| `src/ui/components/ui/chart.tsx` | ChartStyle, colorConfig |
| `src/ui/components/ui/skeleton.tsx` | Skeleton |

## Entry Points

- `src/app/(studio)/studio/course/[coursenft]/page.tsx::CourseEditorContent`
- `src/app/(app)/project/[projectid]/contributor/page.tsx::MyContributionsContent`
- `src/app/(app)/project/[projectid]/[taskhash]/page.tsx::TaskDetailPage`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx::DraftTasksPage`
- `src/app/(studio)/studio/project/[projectid]/page.tsx::ProjectDashboardPage`

## Connected Communities

- **api/course +20 dirs** (34 cross-edges)
- **components/learner +13 dirs** (22 cross-edges)
- **data +7 dirs** (17 cross-edges)
- **components/auth +9 dirs** (17 cross-edges)
- **. +8 dirs** (17 cross-edges)
- **components/tx +12 dirs** (15 cross-edges)
- **components/ui +22 dirs** (13 cross-edges)
- **api/project +23 dirs** (10 cross-edges)
- **data +11 dirs** (8 cross-edges)
- **components/tx +16 dirs** (3 cross-edges)
- **(studio)/studio +6 dirs** (3 cross-edges)
- **data +1 dirs · checkProjectEligibility** (3 cross-edges)
- **wizard/steps +14 dirs** (3 cross-edges)
- **. +6 dirs** (2 cross-edges)
- **api/project +1 dirs · transformContributorProject** (2 cross-edges)
- **api/course +2 dirs · isArray** (2 cross-edges)
- **api/project · useProjectTask** (2 cross-edges)
- **api/project · useContributorCommitment** (2 cross-edges)
- **api/project +9 dirs** (2 cross-edges)
- **client-server +8 dirs** (2 cross-edges)
- **src/lib +5 dirs** (1 cross-edges)
- **api/project · projectKeys.detail** (1 cross-edges)
- **components/tx +8 dirs** (1 cross-edges)
- **api/course +3 dirs · fetchStudentCommitments** (1 cross-edges)
- **hooks/ui +2 dirs** (1 cross-edges)
- **. +3 dirs · reorderSlts** (1 cross-edges)
- **components/dashboard +4 dirs** (1 cross-edges)
- **api/project · projectManagerKeys.tasks** (1 cross-edges)
- **data +1 dirs · getModuleCommitmentStatus** (1 cross-edges)
- **. +3 dirs · transformMergedTask** (1 cross-edges)
- **data/module-draft-store · checkIsDirty** (1 cross-edges)
- **. +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-2")
explore(operation:"context", task:"understand components/courses +28 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/(studio)/studio/course/[coursenft]/page.tsx::CourseEditorContent"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
