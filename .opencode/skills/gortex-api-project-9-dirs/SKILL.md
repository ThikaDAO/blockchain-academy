---
name: gortex-api-project-9-dirs
description: "Work in the api/project +9 dirs area — 118 symbols across 14 files (65% cohesion)"
---

# api/project +9 dirs

118 symbols | 14 files | 65% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(app)/editor/page.tsx`
- `src/client-server/api/gateway-stream/[...path]/route.ts`
- `src/client-server/tx-watcher-store.test.ts`
- `src/hooks/api/course/use-course-module.ts`
- `src/hooks/api/course/use-course-owner.ts`
- `src/hooks/api/project/use-project-contributor.ts`
- `src/hooks/api/project/use-project-manager.ts`
- `src/hooks/api/project/use-project-owner.ts`
- `src/hooks/api/use-image-upload.ts`
- `src/hooks/api/use-user.ts`
- `src/ui/components/editor/components/ContentEditor/index.tsx`
- `src/ui/components/studio/wizard/steps/step-lessons.tsx`
- `src/ui/components/tx/task-action.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | stringify |
| `src/app/(app)/editor/page.tsx` | EditorPage, contentJson, handleContentChange, handleContentChange, content, ... |
| `src/client-server/api/gateway-stream/[...path]/route.ts` | authHeader, GET, headers, gatewayUrl, fullPath, ... |
| `src/client-server/tx-watcher-store.test.ts` | jsonResponse, status, body |
| `src/hooks/api/course/use-course-module.ts` | courseId, errorText, rest, moduleCode, response, ... |
| `src/hooks/api/course/use-course-owner.ts` | input, error, input, response, mutationFn, ... |
| `src/hooks/api/project/use-project-contributor.ts` | input, SubmitTaskEvidenceInput, errorText, response, errorText, ... |
| `src/hooks/api/project/use-project-manager.ts` | response, errorText, mutationFn, queryFn, response, ... |
| `src/hooks/api/project/use-project-owner.ts` | response, mutationFn, mutationFn, mutationFn, response, ... |
| `src/hooks/api/use-image-upload.ts` | jwt, useImageUpload, isAuthenticated |
| `src/hooks/api/use-user.ts` | data, input, mutationFn, UpdateAccessTokenAliasInput, errorText, ... |
| `src/ui/components/editor/components/ContentEditor/index.tsx` | e, handleEscape, ContentEditor, isFocused, editorStyles, ... |
| `src/ui/components/studio/wizard/steps/step-lessons.tsx` | title, setHasInitializedFromLesson, content, hasInitializedFromLesson, LessonEditor, ... |
| `src/ui/components/tx/task-action.tsx` | handleAction, projectInfoValue |

## Entry Points

- `src/ui/components/editor/components/ContentEditor/index.tsx::ContentEditor`

## Connected Communities

- **components/ui +22 dirs** (5 cross-edges)
- **components/courses +28 dirs** (5 cross-edges)
- **components/tx +16 dirs** (3 cross-edges)
- **components/tx +8 dirs** (3 cross-edges)
- **components/learner +7 dirs** (2 cross-edges)
- **api/course +20 dirs** (2 cross-edges)
- **external-call::stdlib:@tiptap +3 dirs** (1 cross-edges)
- **wizard/steps +14 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-20")
explore(operation:"context", task:"understand api/project +9 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/editor/components/ContentEditor/index.tsx::ContentEditor"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
