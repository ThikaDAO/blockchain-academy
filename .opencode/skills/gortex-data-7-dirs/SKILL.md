---
name: gortex-data-7-dirs
description: "Work in the data +7 dirs area — 117 symbols across 11 files (69% cohesion)"
---

# data +7 dirs

117 symbols | 11 files | 69% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/client-server/cardano-utils.ts`
- `src/data/course-filters.ts`
- `src/data/treasury-report-utils.test.ts`
- `src/data/treasury-report-utils.ts`
- `src/data/types/generated/gateway.ts`
- `src/hooks/api/course/use-course-module.ts`
- `src/hooks/api/course/use-save-module-draft.ts`
- `src/hooks/api/project/use-treasury-report.ts`
- `src/ui/components/editor/extensions/ImageBlock/components/ImageBlockView.tsx`
- `src/ui/components/studio/wizard/steps/step-review.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | sort, entries, localeCompare |
| `src/client-server/cardano-utils.ts` | slotToDate, net, genesis, network, slot, ... |
| `src/data/course-filters.ts` | moduleCounts, courses, sorted, sortConfig, sortCourses |
| `src/data/treasury-report-utils.test.ts` | entry, overrides |
| `src/data/treasury-report-utils.ts` | MonthlyTreasuryEntry, computeTaskActivityLog, bucket, summary, payouts, ... |
| `src/data/types/generated/gateway.ts` | CourseContentInput, Course |
| `src/hooks/api/course/use-course-module.ts` | sortModulesByCode, modules, courseId, T, transformed, ... |
| `src/hooks/api/course/use-save-module-draft.ts` | transformSltsForApi, request, slts, transformDraftToRequest, draft, ... |
| `src/hooks/api/project/use-treasury-report.ts` | TreasuryReportResult, AcceptedCommitmentData |
| `src/ui/components/editor/extensions/ImageBlock/components/ImageBlockView.tsx` | showControls, wrapperClassName, ImageBlockViewProps, getPos, imageWrapperRef, ... |
| `src/ui/components/studio/wizard/steps/step-review.tsx` | sltsToHash, sortedSltTexts, err, sltHash, saveSuccess, ... |

## Connected Communities

- **components/courses +28 dirs** (17 cross-edges)
- **api/project +23 dirs** (5 cross-edges)
- **components/auth +9 dirs** (4 cross-edges)
- **. +8 dirs** (4 cross-edges)
- **data +11 dirs** (3 cross-edges)
- **components/learner +13 dirs** (3 cross-edges)
- **. +6 dirs** (2 cross-edges)
- **. +2 dirs · stringToHex** (2 cross-edges)
- **components/ui +22 dirs** (2 cross-edges)
- **api/project +9 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-9")
explore(operation:"context", task:"understand data +7 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
