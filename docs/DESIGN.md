# Design

The academy teaches two genres on one surface: frontier tech and humanities. The layout holds both by separating the voice of content from the voice of chrome. This file is the rule set, so a review can cite a rule instead of an opinion.

## Three type voices

| Voice | Font | Where | Why |
|-------|------|-------|-----|
| Serif | Source Serif 4 (`--font-serif`) | course description, lesson prose, assignment briefs, credential copy | reading, argument, long measure |
| Sans | Inter (`--font-sans`) | nav, buttons, tables, forms, studio | tooling, scanning, state |
| Mono | Geist Mono (`--font-mono`) | hashes, tx IDs, credential IDs, addresses, amounts | chain facts must read as data, not prose |

Rules:

- Serif never appears in chrome. A serif button, label or table cell is a bug.
- Sans never appears in long-form body copy.
- Mono is used for the four chain-fact types above and nowhere else. A mono paragraph is a bug.
- Every face comes from `@theme` in `src/styles/globals.css`. Hard-coded `font-family` in a component is a bug.

## Measure and geometry

| Token | Value | Applies to |
|-------|-------|-----------|
| Reading measure | 66 to 72ch | lesson prose, course description |
| Reading column | 720px | max width of prose at desktop |
| Page grid | 1240px, 12col | all non-reading surfaces |
| Detail split | 8/4 | prose column / action rail |
| Control radius | 12px | buttons, inputs, chips |
| Card radius | 16px | cards, panels |
| Body phone | 18px / 1.65 | prose (`.prose-content`) |
| Body desktop | 20px / 1.7 | prose, above 768px |
| Studio density | 14px, tables | operator shell, deliberately denser |

`.prose-content` enforces the measure and the two body sizes. Wrap content-heavy sections in it rather than restating sizes per component.

## What the categories are for

- **Learner surfaces** are reading surfaces with a spine. Text carries the page; imagery is punctuation, and optional.
- **Operator surfaces** are tooling. Dense, tabular, no reading measure, no serif.
- **Chain facts** are always mono, always with a copy affordance, never truncated mid-hash.

## Colour

Semantic tokens only (`primary`, `secondary`, `muted`, `destructive`, `border`, `background`, `foreground`), per `AGENTS.md`. No hardcoded palette values in components. One accent carries state, not decoration.

## Open

Whether the credential surface stays in this language or looks deliberately more institutional (denser, print-derived, seal-like). A credential is verified by a third party, not read by a learner, and the two want different gravity. See issue #6.
