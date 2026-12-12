---
name: gortex-src-lib-5-dirs
description: "Work in the src/lib +5 dirs area — 82 symbols across 7 files (83% cohesion)"
---

# src/lib +5 dirs

82 symbols | 7 files | 83% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/client-server/gateway.ts`
- `src/data/treasury-report-utils.ts`
- `src/lib/api-validation.ts`
- `src/lib/debug-logger.ts`
- `src/ui/components/andamio/andamio-image-url-field.tsx`
- `src/ui/components/tx/mint-access-token.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | createElement, click |
| `src/client-server/gateway.ts` | data, T, path, body, path, ... |
| `src/data/treasury-report-utils.ts` | content, url, mimeType, downloadAsFile, blob, ... |
| `src/lib/api-validation.ts` | result, validateResponse, T, schema, endpoint, ... |
| `src/lib/debug-logger.ts` | message, args, error |
| `src/ui/components/andamio/andamio-image-url-field.tsx` | AndamioImageUrlField, fileInputRef, handleDragOver, handleFileSelect, hasImage, ... |
| `src/ui/components/tx/mint-access-token.tsx` | dbError, txResult, onSuccess, aliasResult |

## Entry Points

- `src/ui/components/andamio/andamio-image-url-field.tsx::AndamioImageUrlField`

## Connected Communities

- **components/ui +22 dirs** (3 cross-edges)
- **client-server +8 dirs** (3 cross-edges)
- **components/tx +12 dirs** (1 cross-edges)
- **. +4 dirs** (1 cross-edges)
- **api/project +9 dirs** (1 cross-edges)
- **api/project +23 dirs** (1 cross-edges)
- **components/courses +28 dirs** (1 cross-edges)
- **api/course +20 dirs** (1 cross-edges)
- **src/lib +1 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-163")
explore(operation:"context", task:"understand src/lib +5 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/ui/components/andamio/andamio-image-url-field.tsx::AndamioImageUrlField"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
