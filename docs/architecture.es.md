# Arquitectura

[English](architecture.md)

BooHood Event Crew es un único directorio de app de Kiro Crew, gestionado por el gateway (`resources` y `lifecycle` valen `gateway` por defecto).

```mermaid
flowchart TB
  subgraph Repo[boohood-crew]
    M[app.json]
    A[agents/*.json x6]
    S[skills/*/SKILL.md x3]
    UI[ui/dist/index.mjs]
  end
  subgraph Crew[Gateway de Kiro Crew]
    REG[Registro de agentes y skills]
    DASH[Dashboard /apps/boohood-event-crew]
    CHAT[Sesiones de chat /api/chat/slots, /api/chat]
  end
  M --> REG
  A --> REG
  S --> REG
  UI --> DASH
  DASH -->|useAppApi, limitado a /api/chat*| CHAT
  CHAT -->|ejecuta los agentes instalados| REG
```

## Capas

| Capa | Ficheros | Notas |
|---|---|---|
| Manifiesto | `app.json` | Seis agentes, tres skills, una página de UI, permisos `/api/chat` y `/api/chat/slots` |
| Agentes | `agents/*.json` | `model: auto`; el coordinador usa `tools: ["@kirocrew-core"]`, los cinco trabajadores `tools: []` |
| Skills | `skills/*/SKILL.md` | Frontmatter `name`, `description`, `triggers`, `always` |
| Lógica de dominio | `ui/src/lib/` | Esquemas Zod, alérgenos, Magic Shield, compra, temas, orquestación |
| Adaptador de Crew | `ui/src/lib/crewRunner.ts` | Una sesión de chat por turno de agente |
| Página | `ui/src/App.tsx` | Componentes de `@kirocrew/app-sdk/ui`, exportación a Markdown y JSON |

React, `lucide-react` y `@kirocrew/app-sdk` son externos y los resuelve el import map del host. Zod va en el bundle.

## Frontera de confianza

La página valida la petición con Zod antes de ejecutar ningún agente. Las respuestas de los agentes son texto no fiable: la página extrae el JSON, lo valida con Zod e ignora lo que no encaja. Los veredictos de alérgenos, las raciones y los costes se calculan en local. Una revisión de alérgenos de la IA solo puede subir un estado.
