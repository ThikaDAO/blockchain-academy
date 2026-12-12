---
name: gortex-wizard-steps-14-dirs
description: "Work in the wizard/steps +14 dirs area — 389 symbols across 32 files (80% cohesion)"
---

# wizard/steps +14 dirs

389 symbols | 32 files | 80% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx`
- `src/app/(studio)/studio/page.tsx`
- `src/data/import-parser.ts`
- `src/data/task-metadata.ts`
- `src/data/wizard-ui-store.ts`
- `src/hooks/api/course/use-course-module.ts`
- `src/hooks/api/course/use-import-module.ts`
- `src/hooks/api/course/use-module-wizard-data.ts`
- `src/ui/components/andamio/andamio-error-alert.tsx`
- `src/ui/components/auth/registration-flow.tsx`
- `src/ui/components/courses/create-course-dialog.tsx`
- `src/ui/components/editor/components/ContentEditor/EditorToolbar.tsx`
- `src/ui/components/feedback/feedback-dialog.tsx`
- `src/ui/components/studio/register-course.tsx`
- `src/ui/components/studio/register-project.tsx`
- `src/ui/components/studio/task-form.tsx`
- `src/ui/components/studio/wizard/module-wizard.tsx`
- `src/ui/components/studio/wizard/steps/step-assignment.tsx`
- `src/ui/components/studio/wizard/steps/step-credential.tsx`
- `src/ui/components/studio/wizard/steps/step-introduction.tsx`
- `src/ui/components/studio/wizard/steps/step-lessons.tsx`
- `src/ui/components/studio/wizard/steps/step-review.tsx`
- `src/ui/components/studio/wizard/steps/step-slts.tsx`
- `src/ui/components/studio/wizard/types.ts`
- `src/ui/components/studio/wizard/wizard-navigation.tsx`
- `src/ui/components/studio/wizard/wizard-step.tsx`
- `src/ui/components/tx/blacklist-manage.tsx`
- `src/ui/components/tx/create-course.tsx`
- `src/ui/components/tx/create-project.tsx`
- `src/ui/components/tx/mint-access-token.tsx`
- `src/ui/components/ui/resizable.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | trim |
| `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx` | effectiveIsNewModule, updateSlts, effectiveModuleCode, ModuleWizardContent, contextValue, ... |
| `src/app/(studio)/studio/page.tsx` | txResult, onSuccess, courseId, handleCreateCourse |
| `src/data/import-parser.ts` | line, bulletMatch, codeMatch, code, parseOutline, ... |
| `src/data/task-metadata.ts` | contentJson, alias, doc, trimmed, setPreAssignment |
| `src/data/wizard-ui-store.ts` | useWizardUIStore |
| `src/hooks/api/course/use-course-module.ts` | courseId, useTeacherCourseModules, authenticatedFetch, isAuthenticated |
| `src/hooks/api/course/use-import-module.ts` | courseId, usePrefetchModulesForImport |
| `src/hooks/api/course/use-module-wizard-data.ts` | courseLoading, completion, refetchData, modulesLoading, effectiveModuleCode, ... |
| `src/ui/components/andamio/andamio-error-alert.tsx` | parsed, AndamioErrorAlert |
| `src/ui/components/auth/registration-flow.tsx` | aliasError, wallet, txState, isAuthenticated, isValidAlias, ... |
| `src/ui/components/courses/create-course-dialog.tsx` | txResult, handleCreateCourse, courseId, onSuccess |
| `src/ui/components/editor/components/ContentEditor/EditorToolbar.tsx` | handleSubmit, e, handleSubmit, e |
| `src/ui/components/feedback/feedback-dialog.tsx` | data, e, handleSubmit, res |
| `src/ui/components/studio/register-course.tsx` | handleRegister, err |
| `src/ui/components/studio/register-project.tsx` | err, handleRegister |
| `src/ui/components/studio/task-form.tsx` | finalContentJson, handleSubmit, alias |
| `src/ui/components/studio/wizard/module-wizard.tsx` | context, onModuleCreated, useWizard |
| `src/ui/components/studio/wizard/steps/step-assignment.tsx` | lastError, canProceed, assignment, isSaving, updateDraft, ... |
| `src/ui/components/studio/wizard/steps/step-credential.tsx` | isDuplicating, StepCredential, handleCreateModule, moduleCodeExists, handleContinue, ... |
| `src/ui/components/studio/wizard/steps/step-introduction.tsx` | introductionExistsInDb, setTitle, canProceed, setIntroduction, setHasInitializedFromIntro, ... |
| `src/ui/components/studio/wizard/steps/step-lessons.tsx` | draftLessons, draftSlts, slts, sltIndex, isSaving, ... |
| `src/ui/components/studio/wizard/steps/step-review.tsx` | handleUnapprove, err, allRequiredComplete, draftAssignment, introductionTitle, ... |
| `src/ui/components/studio/wizard/steps/step-slts.tsx` | StepSLTs, lastError, data, cancelEditing, goPrevious, ... |
| `src/ui/components/studio/wizard/types.ts` | WizardContext |
| `src/ui/components/studio/wizard/wizard-navigation.tsx` | WizardNavigation |
| `src/ui/components/studio/wizard/wizard-step.tsx` | WizardStepHighlight, Icon, WizardStep |
| `src/ui/components/tx/blacklist-manage.tsx` | handleUpdateBlacklist, aliases_to_add, aliases_to_remove, aliases |
| `src/ui/components/tx/create-course.tsx` | handleCreateCourse |
| `src/ui/components/tx/create-project.tsx` | handleCreateProject |
| `src/ui/components/tx/mint-access-token.tsx` | mintingAlias, handleMint |
| `src/ui/components/ui/resizable.tsx` | ResizablePanel |

## Entry Points

- `src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx::ModuleWizardContent`
- `src/ui/components/studio/wizard/steps/step-slts.tsx::StepSLTs`
- `src/ui/components/auth/registration-flow.tsx::RegistrationFlow`
- `src/ui/components/studio/wizard/steps/step-credential.tsx::StepCredential`
- `src/ui/components/feedback/feedback-dialog.tsx::handleSubmit`

## Connected Communities

- **components/courses +28 dirs** (26 cross-edges)
- **api/course +20 dirs** (6 cross-edges)
- **data +11 dirs** (5 cross-edges)
- **components/tx +16 dirs** (5 cross-edges)
- **components/tx +12 dirs** (4 cross-edges)
- **api/project +9 dirs** (3 cross-edges)
- **components/ui +22 dirs** (3 cross-edges)
- **components/learner +13 dirs** (3 cross-edges)
- **(studio)/studio +6 dirs** (2 cross-edges)
- **. +4 dirs** (2 cross-edges)
- **api/course · useImportModule** (2 cross-edges)
- **components/auth +9 dirs** (2 cross-edges)
- **api/project +23 dirs** (2 cross-edges)
- **. +6 dirs** (2 cross-edges)
- **. +2 dirs · LessonNavigation** (2 cross-edges)
- **client-server +2 dirs · recoverCourseAssignment** (1 cross-edges)
- **. +3 dirs · reorderSlts** (1 cross-edges)
- **components/tx +8 dirs** (1 cross-edges)
- **src/lib +2 dirs** (1 cross-edges)
- **client-server +8 dirs** (1 cross-edges)
- **api/course +3 dirs · ModuleWizard** (1 cross-edges)
- **client-server +3 dirs · getWalletAddressBech32** (1 cross-edges)
- **data/module-draft-store +1 dirs · useModuleDraft** (1 cross-edges)
- **api/course · courseModuleKeys.list** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-82")
explore(operation:"context", task:"understand wizard/steps +14 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"src/app/(studio)/studio/course/[coursenft]/[modulecode]/page.tsx::ModuleWizardContent"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
