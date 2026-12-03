# Arquitectura

[English](README.md) · **Español**

![Diagrama de arquitectura](architecture.svg)

## Visión general

BooHood Event Crew es un único directorio de app de Kiro Crew. No se ejecuta nada en servidores nuestros.

1. **El gateway de Kiro Crew** (en el ordenador del usuario, `localhost:5476`) lee `app.json`, registra seis agentes y tres skills, y sirve `ui/dist/index.mjs` como una página del dashboard.
2. **La página** (React, compilada con Vite en modo librería, con `@kirocrew/app-sdk` del import map del host) valida el formulario con Zod y orquesta la crew.
3. **Los agentes** se ejecutan cada uno en su propia sesión de chat de Crew a través de la API pública de chat: `POST /api/chat/slots` con el nombre del agente y después `POST /api/chat`. Estas dos rutas son los únicos permisos que pide la app.
4. **El núcleo determinista** en TypeScript decide todo lo que afecta a la seguridad o al dinero: los estados de Magic Shield, las raciones, la lista de la compra y el presupuesto.

## Secuencia de una ejecución

```mermaid
sequenceDiagram
  participant O as Organizador
  participant P as Página de la app
  participant W as Recipe Witch
  participant S as Magic Shield (reglas)
  participant M as Agente Magic Shield
  participant X as Event Ghost / Shopping Goblin / Seasonal Designer
  O->>P: Assemble my Crew
  P->>P: Validación Zod (rechaza datos no válidos)
  P->>W: petición de menú (slot de chat + mensaje)
  W-->>P: Markdown + JSON del menú
  P->>S: checkRecipe para cada plato
  P->>M: revisión de los veredictos
  M-->>P: estados sugeridos
  P->>P: applyAiReview = max(regla, IA)
  par en paralelo
    P->>X: horario, revisión de la compra, invitación
  end
  P->>P: raciones, lista de la compra, presupuesto (local)
  P-->>O: plan + exportación Markdown / JSON
```

## Decisiones clave

| Decisión | Por qué | Contrapartida |
| --- | --- | --- |
| Usar la API pública de chat en lugar de un backend propio | Es la misma vía que usa la app Design Critique incluida en Crew; sin permisos extra ni servidor | Cada turno de agente es una sesión de chat, así que la página tiene que consultar y analizar las respuestas |
| Las reglas deciden y la IA solo puede subir | Un modelo puede pasar por alto un alérgeno; una regla por palabra completa no se deja convencer | Algunos falsos positivos (POSSIBLE_CONFLICT o INFORMATION_MISSING) |
| Los agentes trabajadores declaran `tools: []` | Una llamada a herramienta espera una aprobación del propietario que la página no puede dar | Los agentes no navegan; responden con su prompt y las skills |
| Tabla de precios sintética | Sin permiso de red y sin datos reales de tiendas | El presupuesto es una estimación y la página lo dice |
| Commitear `ui/dist/index.mjs` | Crew sirve el bundle tal cual | CI lo recompila y falla si no coincide |

## Gestión de fallos

| Caso | Comportamiento |
| --- | --- |
| La llamada a un agente lanza un error | Tarjeta Failed con el error; el plan sigue |
| La respuesta de Recipe Witch no trae JSON válido | Tarjeta Requires review; se usa el catálogo sintético y la página lo indica |
| Falla el agente Magic Shield | Se mantienen los veredictos de las reglas; tarjeta marcada "Local rules" |
| Una sesión espera una aprobación de herramienta más de 20 s | Tarjeta Requires review; el plan sigue |
| Cancelar | Los agentes sin terminar se marcan Cancelled |

## Mapa del código

| Ruta | Responsabilidad |
| --- | --- |
| `app.json` | Manifiesto: agentes, skills, página, permisos |
| `agents/*.json` | Prompts de los agentes |
| `skills/*/SKILL.md` | Reglas de Magic Shield, temas de temporada, proporciones para eventos |
| `ui/src/lib/schemas.ts` | Esquemas Zod |
| `ui/src/lib/allergens.ts`, `magicShield.ts` | Diccionario de alérgenos, comparador, fusión que solo sube |
| `ui/src/lib/shopping.ts` | Raciones, agrupación, precios, presupuesto |
| `ui/src/lib/crew.ts`, `crewRunner.ts` | Orquestación y runner del chat de Crew |
| `ui/src/App.tsx` | La página |

## Archivos de esta carpeta

| Archivo | Contenido |
| --- | --- |
| [architecture.svg](architecture.svg) / [architecture.png](architecture.png) | El diagrama de arriba (PNG generado a partir del SVG) |
| [themes.example.json](themes.example.json) | Los ocho temas de temporada, exportados de `ui/src/lib/themes.ts` |

Más detalle: [docs/architecture.es.md](../docs/architecture.es.md), [flujo de agentes](../docs/agent-workflow.es.md) y la spec de diseño de Kiro [.kiro/specs/event-crew/design.md](../.kiro/specs/event-crew/design.md).
