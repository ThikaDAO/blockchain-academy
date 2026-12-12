---
name: gortex-api-course-3-dirs-modulewizard
description: "Work in the api/course +3 dirs · ModuleWizard area — 65 symbols across 5 files (76% cohesion)"
---

# api/course +3 dirs · ModuleWizard

65 symbols | 5 files | 76% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/hooks/api/course/use-course-content.ts`
- `src/hooks/api/course/use-course-module.ts`
- `src/hooks/ui/use-wizard-navigation.ts`
- `src/ui/components/studio/wizard/module-wizard.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | indexOf |
| `src/hooks/api/course/use-course-content.ts` | value, response, asRecord, queryFn, dataRecord, ... |
| `src/hooks/api/course/use-course-module.ts` | content, raw, title, getStringField, getStringField, ... |
| `src/hooks/ui/use-wizard-navigation.ts` | searchParams, useWizardNavigation, urlStep, goPrevious, goNext, ... |
| `src/ui/components/studio/wizard/module-wizard.tsx` | isStepUnlocked, contextValue, currentIndex, goToStep, canGoPrevious, ... |

## Entry Points

- `src/ui/components/studio/wizard/module-wizard.tsx::ModuleWizard`

## Connected Communities

- **components/courses +28 dirs** (7 cross-edges)
- **components/tx +8 dirs** (4 cross-edges)
- **api/course · transformLesson** (2 cross-edges)
- **wizard/steps +14 dirs** (2 cross-edges)
- **components/tx +12 dirs** (2 cross-edges)
- **(studio)/studio +6 dirs** (2 cross-edges)
- **api/course +2 dirs · isArray** (1 cross-edges)
- **api/course +20 dirs** (1 cross-edges)
- **api/course +1 dirs · transformIntroduction** (1 cross-edges)
- **components/auth +9 dirs** (1 cross-edges)
- **api/course +1 dirs · transformCourseModule** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-160")
explore(operation:"context", task:"understand api/course +3 dirs · ModuleWizard", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/studio/wizard/module-wizard.tsx::ModuleWizard"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
