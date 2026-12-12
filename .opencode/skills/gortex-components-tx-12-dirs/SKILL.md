---
name: gortex-components-tx-12-dirs
description: "Work in the components/tx +12 dirs area — 378 symbols across 30 files (77% cohesion)"
---

# components/tx +12 dirs

378 symbols | 30 files | 77% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/project/[projectid]/[taskhash]/page.tsx`
- `src/app/(studio)/studio/course/[coursenft]/teacher/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/commitments/page.tsx`
- `src/client-server/api/feedback/route.ts`
- `src/client-server/tx-error-messages.ts`
- `src/client-server/tx/use-transaction.ts`
- `src/client-server/tx/use-tx-stream.ts`
- `src/client-server/tx/validate-recovery-context.ts`
- `src/data/types/generated/gateway.ts`
- `src/hooks/api/project/use-project-contributor.ts`
- `src/lib/api-error-messages.ts`
- `src/ui/components/auth/cli-auth-flow.tsx`
- `src/ui/components/auth/v1-migrate-card.tsx`
- `src/ui/components/learner/user-course-status.tsx`
- `src/ui/components/tx/alias-list-input.tsx`
- `src/ui/components/tx/assess-assignment.tsx`
- `src/ui/components/tx/assignment-update.tsx`
- `src/ui/components/tx/blacklist-manage.tsx`
- `src/ui/components/tx/burn-module-tokens.tsx`
- `src/ui/components/tx/create-course.tsx`
- `src/ui/components/tx/credential-claim.tsx`
- `src/ui/components/tx/managers-manage.tsx`
- `src/ui/components/tx/project-credential-claim.tsx`
- `src/ui/components/tx/task-action.tsx`
- `src/ui/components/tx/task-commit.tsx`
- `src/ui/components/tx/teachers-update.tsx`
- `src/ui/components/tx/transaction-button.tsx`
- `src/ui/components/tx/transaction-status.tsx`
- `src/ui/components/tx/treasury-add-funds.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | keys, includes |
| `src/app/(app)/project/[projectid]/[taskhash]/page.tsx` | status, getCommitmentStatusVariant |
| `src/app/(studio)/studio/course/[coursenft]/teacher/page.tsx` | isFailed, getStatusVariant, isStalled, status, BatchTxStreamWatcher, ... |
| `src/app/(studio)/studio/project/[projectid]/commitments/page.tsx` | TxStreamWatcher, isSuccess, isFailed, isStalled |
| `src/client-server/api/feedback/route.ts` | os, ua, browser, parseUserAgent, chromeMatch, ... |
| `src/client-server/tx-error-messages.ts` | code, isCollateralError, lower, raw, parsed, ... |
| `src/client-server/tx/use-transaction.ts` | error, wallet, setResult, reset, result, ... |
| `src/client-server/tx/use-tx-stream.ts` | status, useTxStream, completeFiredRef, onErrorRef, onCompleteRef, ... |
| `src/client-server/tx/validate-recovery-context.ts` | allowedTxTypes, validateRecoveryContext, txType, context |
| `src/data/types/generated/gateway.ts` | UnsignedTxResponse |
| `src/hooks/api/project/use-project-contributor.ts` | predicate, query |
| `src/lib/api-error-messages.ts` | pattern, isApiError, message |
| `src/ui/components/auth/cli-auth-flow.tsx` | error, CliAuthError, CliAuthErrorCode, message, classifyAuthError |
| `src/ui/components/auth/v1-migrate-card.tsx` | V1MigrateCard, error, handleContinue, streamSuccess, result, ... |
| `src/ui/components/learner/user-course-status.tsx` | result, execute, allAccepted, error, reset, ... |
| `src/ui/components/tx/alias-list-input.tsx` | verifiedTimerRef, setLastVerified, handleKeyDown, handleKeyDown, lastVerified, ... |
| `src/ui/components/tx/assess-assignment.tsx` | txConfirmed, reset, decision, txStatus, txFailed, ... |
| `src/ui/components/tx/assignment-update.tsx` | user, AssignmentUpdate, computedHash, submitEvidence, handleSubmit, ... |
| `src/ui/components/tx/blacklist-manage.tsx` | canSubmit, setAction, BlacklistManage, error, isAuthenticated, ... |
| `src/ui/components/tx/burn-module-tokens.tsx` | txFailed, handleBurnModules, state, execute, result, ... |
| `src/ui/components/tx/create-course.tsx` | setTitle, txConfirmed, initiatorData, courseId, setCourseId, ... |
| `src/ui/components/tx/credential-claim.tsx` | execute, txStatus, error, user, handleClaim, ... |
| `src/ui/components/tx/managers-manage.tsx` | handleSubmit, handleSubmit, hasAccessToken, txConfirmed, setAliasesToRemove, ... |
| `src/ui/components/tx/project-credential-claim.tsx` | txConfirmed, hasAccessToken, error, state, ProjectCredentialClaim, ... |
| `src/ui/components/tx/task-action.tsx` | txStatus, computedHash, result, isAuthenticated, txConfirmed, ... |
| `src/ui/components/tx/task-commit.tsx` | txStatus, TaskCommit, isAuthenticated, reset, execute, ... |
| `src/ui/components/tx/teachers-update.tsx` | isAuthenticated, txConfirmed, canSubmit, reset, getExcludeReason, ... |
| `src/ui/components/tx/transaction-button.tsx` | getButtonText, TransactionButton, isDisabled, text, getVariant, ... |
| `src/ui/components/tx/transaction-status.tsx` | text, TransactionStatus |
| `src/ui/components/tx/treasury-add-funds.tsx` | showAction, txFailed, execute, txConfirmed, isValidAmount, ... |

## Entry Points

- `src/ui/components/tx/alias-list-input.tsx::AliasListInput`
- `src/ui/components/tx/teachers-update.tsx::TeachersUpdate`
- `src/ui/components/tx/managers-manage.tsx::ManagersManage`

## Connected Communities

- **components/courses +28 dirs** (28 cross-edges)
- **api/course +20 dirs** (15 cross-edges)
- **components/auth +9 dirs** (6 cross-edges)
- **components/learner +13 dirs** (6 cross-edges)
- **. +8 dirs** (5 cross-edges)
- **. +6 dirs** (4 cross-edges)
- **wizard/steps +14 dirs** (4 cross-edges)
- **. +2 dirs · mutationFn** (3 cross-edges)
- **client-server · buildWatcherToastConfig** (2 cross-edges)
- **components/tx +16 dirs** (2 cross-edges)
- **client-server +8 dirs** (2 cross-edges)
- **components/tx +8 dirs** (2 cross-edges)
- **api/project +23 dirs** (2 cross-edges)
- **components/learner +7 dirs** (1 cross-edges)
- **data +7 dirs** (1 cross-edges)
- **api/project +9 dirs** (1 cross-edges)
- **client-server +3 dirs · getWalletAddressBech32** (1 cross-edges)
- **client-server +2 dirs · renderSummary** (1 cross-edges)
- **client-server · readSSEUntilIdle** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-250")
explore(operation:"context", task:"understand components/tx +12 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/tx/alias-list-input.tsx::AliasListInput"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
