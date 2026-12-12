---
name: gortex-components-tx-16-dirs
description: "Work in the components/tx +16 dirs area — 142 symbols across 35 files (69% cohesion)"
---

# components/tx +16 dirs

142 symbols | 35 files | 69% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/course/error.tsx`
- `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx`
- `src/app/(studio)/studio/course/[coursenft]/error.tsx`
- `src/app/(studio)/studio/course/[coursenft]/page.tsx`
- `src/app/(studio)/studio/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/[taskindex]/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/new/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/page.tsx`
- `src/client-server/andamio-auth.ts`
- `src/client-server/api/koios/[...path]/route.ts`
- `src/ui/components/auth/registration-flow.tsx`
- `src/ui/components/courses/create-course-dialog.tsx`
- `src/ui/components/editor/components/ContentEditor/index.tsx`
- `src/ui/components/learner/assignment-commitment.tsx`
- `src/ui/components/learner/user-course-status.tsx`
- `src/ui/components/studio/task-form.tsx`
- `src/ui/components/tx/assess-assignment.tsx`
- `src/ui/components/tx/assignment-update.tsx`
- `src/ui/components/tx/blacklist-manage.tsx`
- `src/ui/components/tx/burn-module-tokens.tsx`
- `src/ui/components/tx/create-course.tsx`
- `src/ui/components/tx/create-project.tsx`
- `src/ui/components/tx/credential-claim.tsx`
- `src/ui/components/tx/managers-manage.tsx`
- `src/ui/components/tx/mint-access-token.tsx`
- `src/ui/components/tx/mint-module-tokens.tsx`
- `src/ui/components/tx/project-credential-claim.tsx`
- `src/ui/components/tx/task-action.tsx`
- `src/ui/components/tx/task-commit.tsx`
- `src/ui/components/tx/tasks-assess.tsx`
- `src/ui/components/tx/tasks-manage.tsx`
- `src/ui/components/tx/teachers-update.tsx`
- `src/ui/components/tx/treasury-add-funds.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | error |
| `src/app/(app)/course/error.tsx` | CourseError |
| `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx` | onSaveError, error |
| `src/app/(studio)/studio/course/[coursenft]/error.tsx` | StudioCourseError |
| `src/app/(studio)/studio/course/[coursenft]/page.tsx` | err, handleDelete, handleRegisterModule, isPublic, sltHash, ... |
| `src/app/(studio)/studio/page.tsx` | status, onComplete, txError, onError |
| `src/app/(studio)/studio/project/[projectid]/draft-tasks/[taskindex]/page.tsx` | handleSave, values, err |
| `src/app/(studio)/studio/project/[projectid]/draft-tasks/new/page.tsx` | handleCreate, err, values |
| `src/app/(studio)/studio/project/[projectid]/draft-tasks/page.tsx` | task, err, handleDeleteTask, message |
| `src/app/(studio)/studio/project/[projectid]/page.tsx` | err, handleSave |
| `src/client-server/andamio-auth.ts` | apiResponse, context, validateSecureLoginResponse |
| `src/client-server/api/koios/[...path]/route.ts` | koiosPath, isDev, error, path, data, ... |
| `src/ui/components/auth/registration-flow.tsx` | onError, txError |
| `src/ui/components/courses/create-course-dialog.tsx` | txError, onError |
| `src/ui/components/editor/components/ContentEditor/index.tsx` | error, imageUpload.onUploadError |
| `src/ui/components/learner/assignment-commitment.tsx` | hash, dbError, handleLockRevision, hasDbRecord, hash, ... |
| `src/ui/components/learner/user-course-status.tsx` | txError, onError, status, onComplete |
| `src/ui/components/studio/task-form.tsx` | TaskFormValues, TaskFormProps |
| `src/ui/components/tx/assess-assignment.tsx` | txError, onError |
| `src/ui/components/tx/assignment-update.tsx` | dbError, sideEffectParams, txError, onError, handleSubmit, ... |
| `src/ui/components/tx/blacklist-manage.tsx` | txError, onError |
| `src/ui/components/tx/burn-module-tokens.tsx` | txError, onError |
| `src/ui/components/tx/create-course.tsx` | onError, txError |
| `src/ui/components/tx/create-project.tsx` | onError, txError |
| `src/ui/components/tx/credential-claim.tsx` | onError, txError |
| `src/ui/components/tx/managers-manage.tsx` | status, onError, onComplete, txError |
| `src/ui/components/tx/mint-access-token.tsx` | txError, onError |
| `src/ui/components/tx/mint-module-tokens.tsx` | txError, onError |
| `src/ui/components/tx/project-credential-claim.tsx` | onError, txError |
| `src/ui/components/tx/task-action.tsx` | onError, txError |
| `src/ui/components/tx/task-commit.tsx` | onError, onComplete, successTitle, successDescription, txError, ... |
| `src/ui/components/tx/tasks-assess.tsx` | txError, onError |
| `src/ui/components/tx/tasks-manage.tsx` | handleManageTasks, ProjectData, expirationTimestamp, txParams, ComputedTaskHash, ... |
| `src/ui/components/tx/teachers-update.tsx` | onError, txError, status, onComplete |
| `src/ui/components/tx/treasury-add-funds.tsx` | handleAddFunds, txError, onError, lovelaceAmount |

## Entry Points

- `src/ui/components/tx/tasks-manage.tsx::handleManageTasks`

## Connected Communities

- **components/tx +8 dirs** (9 cross-edges)
- **wizard/steps +14 dirs** (5 cross-edges)
- **components/learner +13 dirs** (4 cross-edges)
- **components/courses +28 dirs** (4 cross-edges)
- **data +11 dirs** (2 cross-edges)
- **components/learner +7 dirs** (2 cross-edges)
- **api/project +9 dirs** (2 cross-edges)
- **api/course +3 dirs · ModuleWizard** (1 cross-edges)
- **components/tx +12 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-249")
explore(operation:"context", task:"understand components/tx +16 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/tx/tasks-manage.tsx::handleManageTasks"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
