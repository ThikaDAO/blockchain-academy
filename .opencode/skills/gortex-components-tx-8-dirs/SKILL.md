---
name: gortex-components-tx-8-dirs
description: "Work in the components/tx +8 dirs area — 160 symbols across 27 files (79% cohesion)"
---

# components/tx +8 dirs

160 symbols | 27 files | 79% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `scripts/check-transaction-endpoints.ts`
- `src/client-server/tx-logger.ts`
- `src/data/module-draft-store/index.ts`
- `src/data/module-draft-store/types.ts`
- `src/hooks/api/course/use-assignment-commitment.ts`
- `src/hooks/api/course/use-save-module-draft.ts`
- `src/ui/components/auth/first-login-card.tsx`
- `src/ui/components/courses/create-course-dialog.tsx`
- `src/ui/components/learner/user-course-status.tsx`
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
| `` | every, log |
| `scripts/check-transaction-endpoints.ts` | txType, missing, specPath, txType, spec, ... |
| `src/client-server/tx-logger.ts` | txLogger.sideEffectResult, formatJson, description, txLogger.buildRequest, failed, ... |
| `src/data/module-draft-store/index.ts` | isDirty, draft, save, errorMessage, error, ... |
| `src/data/module-draft-store/types.ts` | SaveModuleDraftResult |
| `src/hooks/api/course/use-assignment-commitment.ts` | isUpdate, input, mutationFn, requestBody, endpoint, ... |
| `src/hooks/api/course/use-save-module-draft.ts` | errorJson, transformResponse, draft, response, request, ... |
| `src/ui/components/auth/first-login-card.tsx` | onComplete, status |
| `src/ui/components/courses/create-course-dialog.tsx` | onComplete, status |
| `src/ui/components/learner/user-course-status.tsx` | onSuccess, txResult |
| `src/ui/components/tx/assess-assignment.tsx` | txResult, status, onSuccess, actionText, onComplete |
| `src/ui/components/tx/assignment-update.tsx` | status, txResult, onSuccess, actionText, onComplete |
| `src/ui/components/tx/blacklist-manage.tsx` | onComplete, actionText, txResult, onSuccess, status |
| `src/ui/components/tx/burn-module-tokens.tsx` | txResult, onSuccess |
| `src/ui/components/tx/create-course.tsx` | extractedCourseId, txResult, onComplete, status, onSuccess |
| `src/ui/components/tx/create-project.tsx` | onSuccess, status, txResult, extractedProjectId, onComplete |
| `src/ui/components/tx/credential-claim.tsx` | onComplete, onSuccess, txResult, status |
| `src/ui/components/tx/managers-manage.tsx` | txResult, onSuccess |
| `src/ui/components/tx/mint-access-token.tsx` | status, onComplete |
| `src/ui/components/tx/mint-module-tokens.tsx` | txResult, onSuccess, computedHashes, onComplete, status, ... |
| `src/ui/components/tx/project-credential-claim.tsx` | status, txResult, onSuccess, onComplete |
| `src/ui/components/tx/task-action.tsx` | isStalled, onSuccess, onComplete, status, txResult |
| `src/ui/components/tx/task-commit.tsx` | onSuccess, txResult |
| `src/ui/components/tx/tasks-assess.tsx` | txResult, onSuccess |
| `src/ui/components/tx/tasks-manage.tsx` | onSuccess, txResult |
| `src/ui/components/tx/teachers-update.tsx` | txResult, onSuccess |
| `src/ui/components/tx/treasury-add-funds.tsx` | onComplete, onSuccess, status, txResult |

## Connected Communities

- **components/tx +16 dirs** (17 cross-edges)
- **api/project +9 dirs** (4 cross-edges)
- **components/courses +28 dirs** (4 cross-edges)
- **data +7 dirs** (4 cross-edges)
- **wizard/steps +14 dirs** (2 cross-edges)
- **components/learner +13 dirs** (2 cross-edges)
- **data +11 dirs** (1 cross-edges)
- **(studio)/studio +6 dirs** (1 cross-edges)
- **. +2 dirs · mutationFn** (1 cross-edges)
- **components/tx +12 dirs** (1 cross-edges)
- **api/course +2 dirs · isArray** (1 cross-edges)
- **. +8 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-199")
explore(operation:"context", task:"understand components/tx +8 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
