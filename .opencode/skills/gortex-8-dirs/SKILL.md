---
name: gortex-8-dirs
description: "Work in the . +8 dirs area — 94 symbols across 9 files (62% cohesion)"
---

# . +8 dirs

94 symbols | 9 files | 62% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(studio)/studio/course/[coursenft]/page.tsx`
- `src/app/(studio)/studio/project/[projectid]/manage-treasury/page.tsx`
- `src/client-server/tx-watcher-store.ts`
- `src/data/types/generated/gateway.ts`
- `src/ui/components/andamio/andamio-checkbox.tsx`
- `src/ui/components/courses/course-module-card.tsx`
- `src/ui/components/learner/project-unlock-progress.tsx`
- `src/ui/components/tx/course-prereqs-selector.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | has, substring, add, delete |
| `src/app/(studio)/studio/course/[coursenft]/page.tsx` | toggleBurnSelection, onChainHash |
| `src/app/(studio)/studio/project/[projectid]/manage-treasury/page.tsx` | handleToggleTask, txInProgress, ListValue, handleToggleOnChainTask, removeLovelace, ... |
| `src/client-server/tx-watcher-store.ts` | txHash, now, next, entry, cleanup, ... |
| `src/data/types/generated/gateway.ts` | Task, TaskContentInput |
| `src/ui/components/andamio/andamio-checkbox.tsx` | AndamioCheckbox |
| `src/ui/components/courses/course-module-card.tsx` | CourseModuleCard, linkPath, displayCode |
| `src/ui/components/learner/project-unlock-progress.tsx` | ProjectUnlockProgress, student, isAuthenticated, progressItems, approvedUnclaimedHashes, ... |
| `src/ui/components/tx/course-prereqs-selector.tsx` | borderClass, allSelected, selectedSet, someSelected, ModuleCheckboxRow, ... |

## Entry Points

- `src/app/(studio)/studio/project/[projectid]/manage-treasury/page.tsx::ManageTreasuryPage`

## Connected Communities

- **components/courses +28 dirs** (30 cross-edges)
- **components/learner +13 dirs** (5 cross-edges)
- **api/course +20 dirs** (3 cross-edges)
- **. +3 dirs · transformMergedTask** (1 cross-edges)
- **components/ui +22 dirs** (1 cross-edges)
- **data +11 dirs** (1 cross-edges)
- **components/dashboard +4 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-10")
explore(operation:"context", task:"understand . +8 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/(studio)/studio/project/[projectid]/manage-treasury/page.tsx::ManageTreasuryPage"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
