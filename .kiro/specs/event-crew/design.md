# Design: BooHood Event Crew

## Overview

The app is one Crew app directory. Crew registers the agents and skills from `app.json` and mounts `ui/dist/index.mjs` as a dashboard page. The page orchestrates the crew through the public chat surface (`POST /api/chat/slots` with an `agent`, then `POST /api/chat`), the same surface the built-in Design Critique app declares. Everything that affects safety or money runs as deterministic TypeScript in the page.

```mermaid
flowchart LR
  U[Organiser] -->|Assemble my Crew| P[App page ui/dist/index.mjs]
  P -->|Zod EventRequest| V{valid?}
  V -- no --> E[Error message]
  V -- yes --> W[Recipe Witch agent]
  W -->|menu JSON| S[Deterministic Magic Shield]
  S --> M[Magic Shield agent review<br/>raise-only]
  M --> G[Event Ghost agent]
  M --> SG[Shopping Goblin agent]
  M --> D[Seasonal Designer agent]
  S --> L[Local shopping + budget]
  G & SG & D & L --> PLAN[EventPlan]
  PLAN --> X[Markdown / JSON export]
```

The Event Coordinator agent covers the chat path: a user can ask it in a normal Crew chat, and it delegates to the same agents with the `@kirocrew-core` spawn tool.

## Components

| Path | Responsibility |
|---|---|
| `app.json` | Manifest: six agents, three skills, one page, `/api/chat` permissions |
| `agents/*.json` | Agent prompts. Each returns Markdown plus a JSON block where the page needs structure |
| `skills/*/SKILL.md` | Magic Shield rules, seasonal themes, event planning ratios |
| `ui/src/lib/schemas.ts` | Zod schemas: `EventRequest`, `Recipe`, `AgentResult`, statuses |
| `ui/src/lib/allergens.ts` | 14 EU allergens, contains / may-contain / free-from keywords, whole-word matcher |
| `ui/src/lib/magicShield.ts` | `checkRecipe`, `applyAiReview` (raise-only), disclaimer |
| `ui/src/lib/shopping.ts` | Scaling, consolidation, synthetic prices, budget check |
| `ui/src/lib/crew.ts` | `runCrew` orchestration with an injected `AgentRunner` |
| `ui/src/lib/crewRunner.ts` | Runner backed by the Crew chat API |
| `ui/src/App.tsx` | Page built with `@kirocrew/app-sdk/ui` components |

## Magic Shield algorithm

For each declared allergen and each ingredient (normalised: lowercase, accents removed, whole words):

1. Source-stated allergen or a "contains" keyword, unless a free-from phrase for that allergen is present → finding `contains`.
2. Otherwise a "may contain" keyword → finding `may_contain`.
3. Unknown allergen info, no ingredients, or a brand-dependent product (store-bought, ready-made, sauce, mix...) → information missing.

Status = the most severe of DECLARED_CONFLICT > POSSIBLE_CONFLICT > INFORMATION_MISSING > NO_DECLARED_CONFLICT. `applyAiReview(v, ai)` returns `max(v.status, ai)`.

## Correctness properties (fast-check)

- P1 Determinism: `checkRecipe(r, a)` is equal for equal inputs.
- P2 Contains → DECLARED_CONFLICT for every keyword of every allergen.
- P3 No declared allergens → NO_DECLARED_CONFLICT.
- P4 Monotonic: declaring more allergens never lowers severity.
- P5 Raise-only: `severity(applyAiReview(v, x)) = max(severity(v), severity(x))`; DECLARED_CONFLICT survives.
- P6 Consolidation preserves total grams and millilitres and lists each item once.

## Failure handling

| Case | Behaviour |
|---|---|
| Agent call throws | Card Failed with the error; plan continues |
| Witch reply has no valid JSON | Card Requires review; synthetic catalog used |
| Shield agent fails | Deterministic verdicts stand; card marked as local rules |
| Cancel | Remaining agents Cancelled; coordinator Cancelled |
| Over budget | Shopping Goblin card Requires review |
| Session waits on a tool approval > 20 s | Card Requires review with the session name; plan continues with local rules. Workers declare `tools: []` to avoid this |
| Ingredient not in the price table | Whole-word match, else a generic per-g/ml/unit price, counted in the UI |
