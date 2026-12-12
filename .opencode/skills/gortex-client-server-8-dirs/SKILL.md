---
name: gortex-client-server-8-dirs
description: "Work in the client-server +8 dirs area — 282 symbols across 11 files (84% cohesion)"
---

# client-server +8 dirs

282 symbols | 11 files | 84% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/error.tsx`
- `src/client-server/access-token-utils.ts`
- `src/client-server/andamio-auth-context.tsx`
- `src/client-server/andamio-auth.ts`
- `src/client-server/tx/use-tx-watcher.ts`
- `src/data/promise-utils.ts`
- `src/hooks/api/course/use-course-module.ts`
- `src/hooks/api/use-image-upload.ts`
- `src/lib/debug-logger.ts`
- `src/ui/components/auth/access-token-onboarding.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | substr, fromCharCode, catch |
| `src/app/error.tsx` | Error |
| `src/client-server/access-token-utils.ts` | hexToString, str, tokenName, hexName, extractAliasFromUnit, ... |
| `src/client-server/andamio-auth-context.tsx` | assets, AndamioAuthProvider, ACCESS_TOKEN_POLICY_ID, AndamioAuthContextType, connected, ... |
| `src/client-server/andamio-auth.ts` | params, DevRegisterResult, clearStoredDevRefreshToken, clearStoredDevJWT, error, ... |
| `src/client-server/tx/use-tx-watcher.ts` | attempt, TxRegisterRequest, response, metadata, error, ... |
| `src/data/promise-utils.ts` | ms, T, withTimeout, promise, label |
| `src/hooks/api/course/use-course-module.ts` | errorData, response, mutationFn |
| `src/hooks/api/use-image-upload.ts` | formData, ImageUploadResult, data, parsed, mutationFn, ... |
| `src/lib/debug-logger.ts` | args, debug, isDebugEnabled, emoji, warn, ... |
| `src/ui/components/auth/access-token-onboarding.tsx` | scanForV1Token, err, assets, scanForV2Token, err, ... |

## Entry Points

- `src/client-server/andamio-auth-context.tsx::AndamioAuthProvider`

## Connected Communities

- **components/tx +16 dirs** (25 cross-edges)
- **api/project +9 dirs** (15 cross-edges)
- **components/courses +28 dirs** (6 cross-edges)
- **. +4 dirs** (5 cross-edges)
- **client-server +3 dirs · getWalletAddressBech32** (4 cross-edges)
- **data +11 dirs** (3 cross-edges)
- **components/tx +12 dirs** (3 cross-edges)
- **. +2 dirs · mutationFn** (3 cross-edges)
- **components/tx +8 dirs** (2 cross-edges)
- **src/lib +2 dirs** (2 cross-edges)
- **. +8 dirs** (2 cross-edges)
- **components/learner +13 dirs** (2 cross-edges)
- **. +3 dirs · PendingProjectBanner** (1 cross-edges)
- **client-server +2 dirs · recoverCourseAssignment** (1 cross-edges)
- **. +2 dirs · stringToHex** (1 cross-edges)
- **components/auth +9 dirs** (1 cross-edges)
- **api/course +20 dirs** (1 cross-edges)
- **. +6 dirs** (1 cross-edges)
- **components/providers +4 dirs** (1 cross-edges)
- **src/lib +5 dirs** (1 cross-edges)
- **(studio)/studio +6 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-14")
explore(operation:"context", task:"understand client-server +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/client-server/andamio-auth-context.tsx::AndamioAuthProvider"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
