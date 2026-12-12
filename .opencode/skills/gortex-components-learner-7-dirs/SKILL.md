---
name: gortex-components-learner-7-dirs
description: "Work in the components/learner +7 dirs area — 81 symbols across 9 files (78% cohesion)"
---

# components/learner +7 dirs

81 symbols | 9 files | 78% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/data/hashing.ts`
- `src/hooks/api/course/use-assignment-commitment.ts`
- `src/ui/components/auth/connect-wallet-prompt.tsx`
- `src/ui/components/content-display.tsx`
- `src/ui/components/editor/components/ContentViewer/index.tsx`
- `src/ui/components/editor/hooks/use-fullscreen-editor.ts`
- `src/ui/components/learner/assignment-commitment-shared.tsx`
- `src/ui/components/learner/assignment-commitment.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | removeEventListener, addEventListener, from |
| `src/data/hashing.ts` | hashNormalizedContent, hash, content, normalized |
| `src/hooks/api/course/use-assignment-commitment.ts` | authenticatedFetch, useSubmitEvidence |
| `src/ui/components/auth/connect-wallet-prompt.tsx` | ConnectWalletPrompt |
| `src/ui/components/content-display.tsx` | ContentDisplayInline, bgClass, ContentDisplay |
| `src/ui/components/editor/components/ContentViewer/index.tsx` | ContentViewerCompact |
| `src/ui/components/editor/hooks/use-fullscreen-editor.ts` | setIsFullscreen, isFullscreen, useFullscreenEditor, toggleFullscreen, e, ... |
| `src/ui/components/learner/assignment-commitment-shared.tsx` | TxConfirmationSuccess, UpdateEvidenceActions, UpdateTxStatusSection, EvidenceHashDisplay, EvidenceEditorSection |
| `src/ui/components/learner/assignment-commitment.tsx` | refetchCourse, studentCourses, refetchCommitment, submitEvidence, handleBeforeUnload, ... |

## Entry Points

- `src/ui/components/learner/assignment-commitment.tsx::AssignmentCommitment`

## Connected Communities

- **components/tx +12 dirs** (7 cross-edges)
- **api/course +20 dirs** (4 cross-edges)
- **api/project +9 dirs** (2 cross-edges)
- **. +3 dirs · reorderSlts** (1 cross-edges)
- **components/ui +22 dirs** (1 cross-edges)
- **components/courses +28 dirs** (1 cross-edges)
- **api/course +1 dirs · transformIntroduction** (1 cross-edges)
- **api/course · useAssignmentCommitment** (1 cross-edges)
- **hooks/ui +2 dirs** (1 cross-edges)
- **components/learner +13 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-227")
explore(operation:"context", task:"understand components/learner +7 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/learner/assignment-commitment.tsx::AssignmentCommitment"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
