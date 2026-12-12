---
name: gortex-api-course-20-dirs
description: "Work in the api/course +20 dirs area — 351 symbols across 39 files (71% cohesion)"
---

# api/course +20 dirs

351 symbols | 39 files | 71% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/course/[coursenft]/[modulecode]/[moduleindex]/page.tsx`
- `src/app/(app)/course/[coursenft]/[modulecode]/assignment/page.tsx`
- `src/app/(app)/course/[coursenft]/[modulecode]/page.tsx`
- `src/app/(app)/credentials/page.tsx`
- `src/app/(app)/project/[projectid]/contributor/page.tsx`
- `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx`
- `src/app/(studio)/studio/course/[coursenft]/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/new/page.tsx`
- `src/client-server/andamio-auth-context.tsx`
- `src/hooks/api/course/use-course-content.ts`
- `src/hooks/api/course/use-course-module.ts`
- `src/hooks/api/course/use-course-owner.ts`
- `src/hooks/api/course/use-course-student.ts`
- `src/hooks/api/course/use-course-teacher.ts`
- `src/hooks/api/course/use-course.ts`
- `src/hooks/api/course/use-student-assignment-commitments.ts`
- `src/hooks/api/project/use-project-contributor.ts`
- `src/hooks/api/project/use-project-manager.ts`
- `src/hooks/api/project/use-project-owner.ts`
- `src/hooks/api/project/use-project.ts`
- `src/hooks/api/use-user.ts`
- `src/hooks/use-course-params.ts`
- `src/ui/components/andamio/andamio-empty-state.tsx`
- `src/ui/components/andamio/andamio-not-found-card.tsx`
- `src/ui/components/auth/connect-wallet-gate.tsx`
- `src/ui/components/auth/require-auth.tsx`
- `src/ui/components/auth/require-course-access.tsx`
- `src/ui/components/auth/require-project-access.tsx`
- `src/ui/components/courses/commitment-status-badge.tsx`
- `src/ui/components/courses/course-breadcrumb.tsx`
- `src/ui/components/courses/course-manager.tsx`
- `src/ui/components/courses/lesson-navigation.tsx`
- `src/ui/components/courses/on-chain-slts-viewer.tsx`
- `src/ui/components/landing/register-card.tsx`
- `src/ui/components/learner/assignment-commitment.tsx`
- `src/ui/components/learner/user-course-status.tsx`
- `src/ui/components/project/prerequisite-list.tsx`
- `src/ui/components/studio/course-teachers-card.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | all |
| `src/app/(app)/course/[coursenft]/[modulecode]/[moduleindex]/page.tsx` | moduleCodeParam, slts, moduleIndex, course, lesson, ... |
| `src/app/(app)/course/[coursenft]/[modulecode]/assignment/page.tsx` | courseId, moduleCode, courseModule, slts, computedSltHash, ... |
| `src/app/(app)/course/[coursenft]/[modulecode]/page.tsx` | courseId, moduleCommitmentStatus, isAuthenticated, courseModule, moduleCode, ... |
| `src/app/(app)/credentials/page.tsx` | user, completedCourses, studentCourses, CredentialsPage, isAuthenticated, ... |
| `src/app/(app)/project/[projectid]/contributor/page.tsx` | MyContributionsPage |
| `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx` | params, moduleCode, isNewModule, StudioModuleEditPage, courseId |
| `src/app/(studio)/studio/course/[coursenft]/page.tsx` | params, StudioCourseEditPage, courseId |
| `src/app/(studio)/studio/project/[projectid]/draft-tasks/new/page.tsx` | contributorStateId, projectError, isAuthenticated, router, createTask, ... |
| `src/client-server/andamio-auth-context.tsx` | context, useAndamioAuth |
| `src/hooks/api/course/use-course-content.ts` | courseId, courseId, sltKeys.details, introductionKeys.lists, moduleCode, ... |
| `src/hooks/api/course/use-course-module.ts` | queryClient, authenticatedFetch, authenticatedFetch, queryClient, authenticatedFetch, ... |
| `src/hooks/api/course/use-course-owner.ts` | queryClient, onSuccess, useDeleteCourse, useCreateCourse, authenticatedFetch, ... |
| `src/hooks/api/course/use-course-student.ts` | courseId, authenticatedFetch, queryClient, isAuthenticated, courseStudentKeys.list, ... |
| `src/hooks/api/course/use-course-teacher.ts` | authenticatedFetch, isAuthenticated, courseTeacherKeys.list, isAuthenticated, useTeacherCoursesWithModules, ... |
| `src/hooks/api/course/use-course.ts` | courseKeys.details, filters, courseKeys.lists, useCourse, courseId, ... |
| `src/hooks/api/course/use-student-assignment-commitments.ts` | isAuthenticated, courseId, studentCommitmentsQueryKey, useStudentAssignmentCommitments, authenticatedFetch, ... |
| `src/hooks/api/project/use-project-contributor.ts` | useContributorProjects, queryClient, queryClient, authenticatedFetch, useCreateCommitment, ... |
| `src/hooks/api/project/use-project-manager.ts` | authenticatedFetch, isAuthenticated, authenticatedFetch, queryClient, useCreateTask, ... |
| `src/hooks/api/project/use-project-owner.ts` | variables, variables, queryClient, queryClient, queryClient, ... |
| `src/hooks/api/project/use-project.ts` | projectKeys.lists |
| `src/hooks/api/use-user.ts` | authenticatedFetch, useUpdateAccessTokenAlias |
| `src/hooks/use-course-params.ts` | params, useCourseParams |
| `src/ui/components/andamio/andamio-empty-state.tsx` | AndamioEmptyState |
| `src/ui/components/andamio/andamio-not-found-card.tsx` | AndamioNotFoundCard |
| `src/ui/components/auth/connect-wallet-gate.tsx` | authenticate, isWalletConnected, authError, ConnectWalletGate, popupBlocked, ... |
| `src/ui/components/auth/require-auth.tsx` | isAuthenticated, RequireAuth |
| `src/ui/components/auth/require-course-access.tsx` | hasAccess, RequireCourseAccess, isTeacherLoading, isOwner, error, ... |
| `src/ui/components/auth/require-project-access.tsx` | error, hasAccess, isAuthenticated, managerError, isOwnerLoading, ... |
| `src/ui/components/courses/commitment-status-badge.tsx` | CommitmentStatusBadge |
| `src/ui/components/courses/course-breadcrumb.tsx` | text, basePath, CourseBreadcrumb, coursesPath, maxLength, ... |
| `src/ui/components/courses/course-manager.tsx` | isLoading, setSortConfig, isAuthenticated, displayedCourses, activeFilterCount, ... |
| `src/ui/components/courses/lesson-navigation.tsx` | LessonNavItem, LessonNavigationProps |
| `src/ui/components/courses/on-chain-slts-viewer.tsx` | totalSlts, isLoading, onChainModules, OnChainSltsBadge, OnChainSltsViewer, ... |
| `src/ui/components/landing/register-card.tsx` | isWalletConnected, isAuthenticated, isAuthenticated, MintCard, user, ... |
| `src/ui/components/learner/assignment-commitment.tsx` | onComplete, status |
| `src/ui/components/learner/user-course-status.tsx` | studentCommitments, isCompleted, progressPercent, course, isLoading, ... |
| `src/ui/components/project/prerequisite-list.tsx` | moduleMap, courseCompletion, isModulesLoading, courseData, modules, ... |
| `src/ui/components/studio/course-teachers-card.tsx` | courseError, owner, CourseTeachersCard, course, isLoadingCourse, ... |

## Entry Points

- `src/app/(app)/course/[coursenft]/[modulecode]/page.tsx::ModuleLessonsPage`
- `src/app/(app)/course/[coursenft]/[modulecode]/assignment/page.tsx::LearnerAssignmentPage`

## Connected Communities

- **components/courses +28 dirs** (33 cross-edges)
- **components/learner +13 dirs** (4 cross-edges)
- **components/ui +22 dirs** (4 cross-edges)
- **data +7 dirs** (4 cross-edges)
- **data +11 dirs** (4 cross-edges)
- **. +8 dirs** (3 cross-edges)
- **api/course · courseModuleKeys.list** (2 cross-edges)
- **data +1 dirs · getModuleCommitmentStatus** (2 cross-edges)
- **components/auth +9 dirs** (1 cross-edges)
- **api/course · lessonKeys.detail** (1 cross-edges)
- **. +6 dirs** (1 cross-edges)
- **api/course · assignmentKeys.detail** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-143")
explore(operation:"context", task:"understand api/course +20 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/(app)/course/[coursenft]/[modulecode]/page.tsx::ModuleLessonsPage"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
