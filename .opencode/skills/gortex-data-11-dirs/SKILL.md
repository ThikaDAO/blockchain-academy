---
name: gortex-data-11-dirs
description: "Work in the data +11 dirs area — 170 symbols across 16 files (83% cohesion)"
---

# data +11 dirs

170 symbols | 16 files | 83% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(studio)/studio/page.tsx`
- `src/client-server/tx-polling-fallback.test.ts`
- `src/data/import-parser.ts`
- `src/data/markdown-to-tiptap.ts`
- `src/data/treasury-report-utils.ts`
- `src/hooks/api/course/use-import-module.ts`
- `src/ui/components/auth/connect-wallet-button.tsx`
- `src/ui/components/courses/create-course-dialog.tsx`
- `src/ui/components/editor/components/ContentEditor/index.tsx`
- `src/ui/components/landing/landing-hero.tsx`
- `src/ui/components/layout/sidebar-user-section.tsx`
- `src/ui/components/layout/studio-header.tsx`
- `src/ui/components/providers/recover-pending-transactions.test.ts`
- `src/ui/components/studio/pending-project-banner.tsx`
- `src/ui/components/studio/return-to-project-dialog.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | pop, push, split, endsWith |
| `src/app/(studio)/studio/page.tsx` | action.onClick |
| `src/client-server/tx-polling-fallback.test.ts` | result.onComplete, s |
| `src/data/import-parser.ts` | relativeToModule, ImportParseError, content, pathParts, introContent, ... |
| `src/data/markdown-to-tiptap.ts` | textNode, node, altText, row, resolvedSrc, ... |
| `src/data/treasury-report-utils.ts` | network, projectTitle, lovelace, rows, date, ... |
| `src/hooks/api/course/use-import-module.ts` | ImportModuleInput |
| `src/ui/components/auth/connect-wallet-button.tsx` | handleSignOut |
| `src/ui/components/courses/create-course-dialog.tsx` | action.onClick |
| `src/ui/components/editor/components/ContentEditor/index.tsx` | editor.onUpdate, text |
| `src/ui/components/landing/landing-hero.tsx` | handleEnter |
| `src/ui/components/layout/sidebar-user-section.tsx` | handleDisconnect |
| `src/ui/components/layout/studio-header.tsx` | displayBreadcrumbs, StudioHeader, generateBreadcrumbs, pathname, segments, ... |
| `src/ui/components/providers/recover-pending-transactions.test.ts` | fakeToast.success, title, behavior, removePending, toastConfig, ... |
| `src/ui/components/studio/pending-project-banner.tsx` | handleReturn |
| `src/ui/components/studio/return-to-project-dialog.tsx` | handleReturn |

## Entry Points

- `src/data/treasury-report-utils.ts::generateTreasuryReportCsv`

## Connected Communities

- **components/courses +28 dirs** (7 cross-edges)
- **components/learner +13 dirs** (6 cross-edges)
- **(studio)/studio +6 dirs** (3 cross-edges)
- **wizard/steps +14 dirs** (2 cross-edges)
- **. +6 dirs** (2 cross-edges)
- **components/tx +12 dirs** (1 cross-edges)
- **. +5 dirs** (1 cross-edges)
- **data +7 dirs** (1 cross-edges)
- **. +8 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-83")
explore(operation:"context", task:"understand data +11 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/data/treasury-report-utils.ts::generateTreasuryReportCsv"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
