---
name: gortex-components-auth-9-dirs
description: "Work in the components/auth +9 dirs area — 224 symbols across 21 files (77% cohesion)"
---

# components/auth +9 dirs

224 symbols | 21 files | 77% cohesion

## When to Use

Use this skill when working on files in:
- `external-call::stdlib:react`
- `src/app/(studio)/studio/page.tsx`
- `src/app/auth/cli/page.tsx`
- `src/app/page.tsx`
- `src/client-server/sse-idle-reader.test.ts`
- `src/client-server/tx-watcher-store.test.ts`
- `src/client-server/tx-watcher-store.ts`
- `src/client-server/tx/use-transaction.test.ts`
- `src/ui/components/auth/access-token-onboarding.tsx`
- `src/ui/components/auth/andamio-auth-button.tsx`
- `src/ui/components/auth/cli-auth-flow.tsx`
- `src/ui/components/auth/connect-wallet-button.tsx`
- `src/ui/components/auth/first-login-card.tsx`
- `src/ui/components/landing/landing-hero.tsx`
- `src/ui/components/landing/login-card.tsx`
- `src/ui/components/tx/mint-access-token.tsx`
- `src/ui/components/ui/calendar.tsx`
- `src/ui/components/ui/carousel.tsx`
- `src/ui/components/ui/dialog.tsx`
- `src/ui/components/ui/form.tsx`
- `src/ui/components/ui/input-otp.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `external-call::stdlib:react` | react |
| `src/app/(studio)/studio/page.tsx` | setCourseMetadata, onCancelRef, hasInitiatorData, updateCourse, invalidateTeacherCourses, ... |
| `src/app/auth/cli/page.tsx` | CliAuthPage, CliAuthLoading |
| `src/app/page.tsx` | network, Home |
| `src/client-server/sse-idle-reader.test.ts` | close |
| `src/client-server/tx-watcher-store.test.ts` | set, partial |
| `src/client-server/tx-watcher-store.ts` | txHash, next, transactions, txHash, entry, ... |
| `src/client-server/tx/use-transaction.test.ts` | key, getItem, removeItem, key |
| `src/ui/components/auth/access-token-onboarding.tsx` | user, setV1Alias, AccessTokenOnboarding, handleMinted, hasFiredExistingTokenRef, ... |
| `src/ui/components/auth/andamio-auth-button.tsx` | router, user, isIdle, description, isAuthenticating, ... |
| `src/ui/components/auth/cli-auth-flow.tsx` | searchParams, redirectWithError, authAttemptedRef, authError, setAuthResult, ... |
| `src/ui/components/auth/connect-wallet-button.tsx` | connectingId, setWallet, setWeb3UserData, handleConnect, socialLoading, ... |
| `src/ui/components/auth/first-login-card.tsx` | txConfirmed, user, confirmationStalled, logout, txFailed, ... |
| `src/ui/components/landing/landing-hero.tsx` | setShowEnter, isAuthenticated, isWalletConnected, LandingHero, router, ... |
| `src/ui/components/landing/login-card.tsx` | authenticate, LoginCard, user, isAuthenticating, isWalletConnected, ... |
| `src/ui/components/tx/mint-access-token.tsx` | setAlias, hasHandledSuccessRef, connected, user, execute, ... |
| `src/ui/components/ui/calendar.tsx` | ref, defaultClassNames, CalendarDayButton |
| `src/ui/components/ui/carousel.tsx` | carouselRef, api, scrollPrev, canScrollPrev, setCanScrollPrev, ... |
| `src/ui/components/ui/dialog.tsx` | DialogTrigger |
| `src/ui/components/ui/form.tsx` | id, FormItem |
| `src/ui/components/ui/input-otp.tsx` | hasFakeCaret, isActive, char, inputOTPContext, InputOTPSlot |

## Entry Points

- `src/ui/components/tx/mint-access-token.tsx::MintAccessToken`
- `src/ui/components/auth/cli-auth-flow.tsx::CliAuthFlow`
- `src/ui/components/auth/connect-wallet-button.tsx::ConnectWalletButton`
- `src/ui/components/ui/carousel.tsx::Carousel`
- `src/app/(studio)/studio/page.tsx::CreateCoursePanel`

## Connected Communities

- **api/course +20 dirs** (9 cross-edges)
- **components/tx +12 dirs** (7 cross-edges)
- **components/courses +28 dirs** (7 cross-edges)
- **wizard/steps +14 dirs** (5 cross-edges)
- **data +11 dirs** (5 cross-edges)
- **client-server +8 dirs** (5 cross-edges)
- **client-server +3 dirs · getWalletAddressBech32** (5 cross-edges)
- **components/ui +22 dirs** (4 cross-edges)
- **components/tx +8 dirs** (2 cross-edges)
- **components/learner +13 dirs** (2 cross-edges)
- **api/course +2 dirs · CreateCourseDialog** (2 cross-edges)
- **components/ui +6 dirs** (1 cross-edges)
- **components/tx +16 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-196")
explore(operation:"context", task:"understand components/auth +9 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/tx/mint-access-token.tsx::MintAccessToken"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
