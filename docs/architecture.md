# Architecture

[Español](architecture.es.md)

BooHood Event Crew is one Kiro Crew app directory, managed by the gateway (`resources` and `lifecycle` default to `gateway`).

```mermaid
flowchart TB
  subgraph Repo[boohood-crew]
    M[app.json]
    A[agents/*.json x6]
    S[skills/*/SKILL.md x3]
    UI[ui/dist/index.mjs]
  end
  subgraph Crew[Kiro Crew gateway]
    REG[Agent and skill registry]
    DASH[Dashboard /apps/boohood-event-crew]
    CHAT[Chat sessions /api/chat/slots, /api/chat]
  end
  M --> REG
  A --> REG
  S --> REG
  UI --> DASH
  DASH -->|useAppApi, scoped to /api/chat*| CHAT
  CHAT -->|runs installed agents| REG
```

## Layers

| Layer | Files | Notes |
|---|---|---|
| Manifest | `app.json` | Six agents, three skills, one UI page, `/api/chat` and `/api/chat/slots` permissions |
| Agents | `agents/*.json` | `model: auto`; the coordinator uses `tools: ["@kirocrew-core"]`, the five workers `tools: []` |
| Skills | `skills/*/SKILL.md` | Frontmatter `name`, `description`, `triggers`, `always` |
| Domain logic | `ui/src/lib/` | Zod schemas, allergens, Magic Shield, shopping, themes, orchestration |
| Crew adapter | `ui/src/lib/crewRunner.ts` | One chat session per agent turn |
| Page | `ui/src/App.tsx` | `@kirocrew/app-sdk/ui` components, Markdown and JSON export |

React, `lucide-react` and `@kirocrew/app-sdk` are externals resolved by the host import map. Zod is bundled.

## Trust boundary

The page validates the request with Zod before any agent runs. Agent replies are untrusted text: the page extracts JSON, validates it with Zod, and ignores anything that does not match. Allergen verdicts, portions and costs are computed locally. An AI allergen review can only raise a status.
