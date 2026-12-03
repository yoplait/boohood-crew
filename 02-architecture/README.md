# Architecture

**English** · [Español](README.es.md)

![Architecture diagram](architecture.svg)

## Big picture

BooHood Event Crew is one Kiro Crew app directory. Nothing runs on a server of ours.

1. **Kiro Crew gateway** (on the user's machine, `localhost:5476`) reads `app.json`, registers six agents and three skills, and serves `ui/dist/index.mjs` as a dashboard page.
2. **The page** (React, built with Vite in library mode, `@kirocrew/app-sdk` from the host import map) validates the form with Zod and orchestrates the crew.
3. **Agents** run in their own Crew chat sessions through the public chat API: `POST /api/chat/slots` with the agent name, then `POST /api/chat`. These two routes are the only permissions the app asks for.
4. **Deterministic core** in TypeScript decides everything that affects safety or money: Magic Shield statuses, portions, shopping list and budget.

## Run sequence

```mermaid
sequenceDiagram
  participant O as Organiser
  participant P as App page
  participant W as Recipe Witch
  participant S as Magic Shield (rules)
  participant M as Magic Shield agent
  participant X as Event Ghost / Shopping Goblin / Seasonal Designer
  O->>P: Assemble my Crew
  P->>P: Zod validation (reject invalid input)
  P->>W: menu request (chat slot + message)
  W-->>P: Markdown + menu JSON
  P->>S: checkRecipe for each dish
  P->>M: review the verdicts
  M-->>P: suggested statuses
  P->>P: applyAiReview = max(rule, AI)
  par in parallel
    P->>X: timeline, shopping review, invitation
  end
  P->>P: portions, shopping list, budget (local)
  P-->>O: plan + Markdown / JSON export
```

## Key decisions

| Decision | Why | Trade-off |
| --- | --- | --- |
| Use the public chat API instead of a custom backend | Same surface as the built-in Design Critique app; no extra permissions, no server | Each agent turn is a chat session, so the page has to poll and parse replies |
| Rules decide, AI can only raise | A model can miss an allergen; a whole-word rule cannot be talked out of a match | Some false positives (POSSIBLE_CONFLICT or INFORMATION_MISSING) |
| Worker agents declare `tools: []` | A tool call waits for an owner approval that a page cannot give | Agents cannot browse; they answer from the prompt and skills |
| Synthetic price table | No network permission and no real store data | Budget is an estimate and the page says so |
| Commit `ui/dist/index.mjs` | Crew serves the bundle as is | CI rebuilds it and fails if it differs |

## Failure handling

| Case | Behaviour |
| --- | --- |
| Agent call throws | Card Failed with the error; the plan continues |
| Recipe Witch reply has no valid JSON | Card Requires review; synthetic catalog used and named on the page |
| Magic Shield agent fails | Rule verdicts stand; card marked "Local rules" |
| Session waits on a tool approval for more than 20 s | Card Requires review; plan continues |
| Cancel | Unfinished agents marked Cancelled |

## Code map

| Path | Responsibility |
| --- | --- |
| `app.json` | Manifest: agents, skills, page, permissions |
| `agents/*.json` | Agent prompts |
| `skills/*/SKILL.md` | Magic Shield rules, seasonal themes, event planning ratios |
| `ui/src/lib/schemas.ts` | Zod schemas |
| `ui/src/lib/allergens.ts`, `magicShield.ts` | Allergen dictionary, matcher, raise-only merge |
| `ui/src/lib/shopping.ts` | Portions, consolidation, prices, budget |
| `ui/src/lib/crew.ts`, `crewRunner.ts` | Orchestration and the Crew chat runner |
| `ui/src/App.tsx` | The page |

## Files in this folder

| File | Content |
| --- | --- |
| [architecture.svg](architecture.svg) / [architecture.png](architecture.png) | The diagram above (PNG rendered from the SVG) |
| [themes.example.json](themes.example.json) | The eight seasonal themes, exported from `ui/src/lib/themes.ts` |

More detail: [docs/architecture.md](../docs/architecture.md), [agent workflow](../docs/agent-workflow.md), and the Kiro design spec [.kiro/specs/event-crew/design.md](../.kiro/specs/event-crew/design.md).
